from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="LLM Inspector", version="0.1.0")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # Vite default port
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

from api import prompts, evaluations, bulk

app.include_router(prompts.router, prefix="/api/v1", tags=["prompts"])
app.include_router(evaluations.router, prefix="/api/v1", tags=["evaluations"])
app.include_router(bulk.router, prefix="/api/v1", tags=["bulk"])

@app.get("/")
def read_root():
    return {"message": "LLM Inspector API is running"}

@app.get("/health")
def health_check():
    return {"status": "ok"}
