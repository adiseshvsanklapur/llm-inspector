from fastapi import APIRouter, HTTPException
from typing import List
from pydantic import BaseModel
from uuid import uuid4
from datetime import datetime
from models import Evaluation, Prompt, EvaluationResult
from services.llm import llm_service
from services.evaluator import evaluator_service
from .evaluations import evaluations_db
from .prompts import prompts_db

router = APIRouter()

class BulkItem(BaseModel):
    prompt: str
    model: str = "llama3.2"

class BulkRequest(BaseModel):
    items: List[BulkItem]

@router.post("/bulk", response_model=List[Evaluation])
def run_bulk_evaluation(request: BulkRequest):
    results = []
    
    for item in request.items:
        # Create a temporary prompt object (or save it if we wanted to persist prompts)
        # For bulk, we'll treat them as ephemeral or save them. 
        # Let's save them to prompts_db to be consistent with the data model
        prompt_id = uuid4()
        prompt_obj = Prompt(
            id=prompt_id,
            title=f"Bulk Eval {datetime.now().strftime('%H:%M:%S')}",
            content=item.prompt,
            model=item.model,
            created_at=datetime.now()
        )
        prompts_db.append(prompt_obj)
        
        # Generate
        start_time = datetime.now()
        output = llm_service.generate(item.prompt, item.model)
        end_time = datetime.now()
        latency = (end_time - start_time).total_seconds()
        
        # Evaluate
        eval_result = evaluator_service.evaluate(item.prompt, output)
        eval_result.latency = round(latency, 2)
        
        # Save Evaluation
        evaluation = Evaluation(
            id=uuid4(),
            prompt_id=prompt_id,
            output=output,
            result=eval_result,
            created_at=datetime.now()
        )
        evaluations_db.append(evaluation)
        results.append(evaluation)
        
    return results
