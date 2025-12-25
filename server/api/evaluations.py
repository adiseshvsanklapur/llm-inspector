from fastapi import APIRouter, HTTPException
from typing import List
from uuid import uuid4, UUID
from datetime import datetime
from models import Evaluation, Prompt
from services.llm import llm_service
from services.evaluator import evaluator_service
from .prompts import prompts_db

router = APIRouter()

# In-memory storage
evaluations_db: List[Evaluation] = []

@router.post("/evaluations/{prompt_id}", response_model=Evaluation)
def run_evaluation(prompt_id: UUID):
    # Find prompt
    prompt = next((p for p in prompts_db if p.id == prompt_id), None)
    if not prompt:
        raise HTTPException(status_code=404, detail="Prompt not found")
    
    # Generate output and measure latency
    start_time = datetime.now()
    output = llm_service.generate(prompt.content, prompt.model)
    end_time = datetime.now()
    latency = (end_time - start_time).total_seconds()
    
    # Evaluate
    result = evaluator_service.evaluate(prompt.content, output)
    result.latency = round(latency, 2) # Update latency with real value
    
    # Save evaluation
    evaluation = Evaluation(
        id=uuid4(),
        prompt_id=prompt_id,
        output=output,
        result=result,
        created_at=datetime.now()
    )
    evaluations_db.append(evaluation)
    
    return evaluation

@router.get("/evaluations", response_model=List[Evaluation])
def list_evaluations():
    return evaluations_db

@router.delete("/evaluations")
def clear_evaluations():
    evaluations_db.clear()
    return {"message": "History cleared"}
