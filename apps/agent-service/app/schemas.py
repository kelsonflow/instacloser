from typing import Any, Literal

from pydantic import BaseModel, Field


Intent = Literal[
    "purchase_intent",
    "price_question",
    "stock_question",
    "booking_request",
    "delivery_question",
    "location_question",
    "complaint",
    "compliment",
    "support_request",
    "spam",
    "general_question",
    "unknown",
]


class SocialInput(BaseModel):
    organization_id: str = Field(..., alias="organizationId")
    conversation_id: str | None = Field(default=None, alias="conversationId")
    social_profile_id: str | None = Field(default=None, alias="socialProfileId")
    name: str | None = None
    username: str
    platform: Literal["instagram", "facebook"]
    source_type: Literal["comment", "message"] = Field(..., alias="sourceType")
    source_id: str | None = Field(default=None, alias="sourceId")
    text: str
    history: list[str] = Field(default_factory=list)


class IntentResult(BaseModel):
    intent: Intent
    confidence: float
    urgency: Literal["low", "medium", "high"]
    sentiment: Literal["negative", "neutral", "positive"]
    requires_human: bool
    detected_entities: dict[str, Any]


class KnowledgeResult(BaseModel):
    found: bool
    answer: str | None
    requires_human: bool


class LeadResult(BaseModel):
    status: Literal["new", "qualified", "contacted", "waiting_customer", "converted", "lost"]
    score: int
    interested_product: str | None = Field(default=None, alias="interestedProduct")


class ResponseResult(BaseModel):
    public_reply: str | None = Field(default=None, alias="publicReply")
    private_reply: str | None = Field(default=None, alias="privateReply")
    recommended_action: str = Field(..., alias="recommendedAction")
    requires_approval: bool = Field(..., alias="requiresApproval")


class SafetyResult(BaseModel):
    safe_to_send: bool = Field(..., alias="safeToSend")
    reason: str | None = None
    requires_human_approval: bool = Field(..., alias="requiresHumanApproval")


class OrchestratorResult(BaseModel):
    intent: IntentResult
    knowledge: KnowledgeResult
    lead: LeadResult
    response: ResponseResult
    safety: SafetyResult
    agent_trace: list[str] = Field(..., alias="agentTrace")
