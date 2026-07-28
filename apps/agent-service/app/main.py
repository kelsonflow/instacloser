from fastapi import FastAPI

from app.agents import OrchestratorAgent
from app.schemas import OrchestratorResult, SocialInput

app = FastAPI(title="InstaCloser Agent Service", version="0.1.0")
orchestrator = OrchestratorAgent()


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/process", response_model=OrchestratorResult, response_model_by_alias=True)
def process_event(event: SocialInput) -> OrchestratorResult:
    return orchestrator.process(event)
