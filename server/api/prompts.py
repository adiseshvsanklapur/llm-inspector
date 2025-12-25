from fastapi import APIRouter, HTTPException
from typing import List
from uuid import uuid4, UUID
from datetime import datetime
from models import Prompt, PromptCreate

router = APIRouter()

# In-memory storage for now
prompts_db: List[Prompt] = []

@router.post("/prompts", response_model=Prompt)
def create_prompt(prompt: PromptCreate):
    new_prompt = Prompt(
        id=uuid4(),
        created_at=datetime.now(),
        **prompt.model_dump()
    )
    prompts_db.append(new_prompt)
    return new_prompt

@router.get("/prompts", response_model=List[Prompt])
def list_prompts():
    return prompts_db

@router.get("/prompts/{prompt_id}", response_model=Prompt)
def get_prompt(prompt_id: UUID):
    for p in prompts_db:
        if p.id == prompt_id:
            return p
    raise HTTPException(status_code=404, detail="Prompt not found")
