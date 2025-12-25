from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
from uuid import uuid4, UUID

class PromptBase(BaseModel):
    title: str
    content: str
    model: str = "gpt-3.5-turbo"

class PromptCreate(PromptBase):
    pass

class Prompt(PromptBase):
    id: UUID
    created_at: datetime
    version: int = 1

    class Config:
        from_attributes = True

class EvaluationResult(BaseModel):
    score: float
    feedback: str
    cost: Optional[float] = None
    latency: Optional[float] = None

class Evaluation(BaseModel):
    id: UUID
    prompt_id: UUID
    output: str
    result: EvaluationResult
    created_at: datetime
