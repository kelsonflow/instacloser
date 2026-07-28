from app.agents import IntentAgent, OrchestratorAgent, SafetyAgent
from app.schemas import KnowledgeResult, ResponseResult, SocialInput


def make_event(text: str) -> SocialInput:
    return SocialInput(
        organizationId="org_1",
        conversationId="conv_1",
        username="sofia.m",
        name="Sofia Martins",
        platform="instagram",
        sourceType="comment",
        sourceId="comment_1",
        text=text,
    )


def test_intent_agent_classifies_price_question() -> None:
    result = IntentAgent().classify(make_event("Quanto custa o vestido azul?"))

    assert result.intent == "price_question"
    assert result.detected_entities["product"] == "Vestido Azul"


def test_safety_blocks_complaints() -> None:
    intent = IntentAgent().classify(make_event("A minha encomenda chegou danificada."))
    safety = SafetyAgent().evaluate(
        intent,
        KnowledgeResult(found=False, answer=None, requires_human=True),
        ResponseResult(publicReply="Ola", privateReply=None, recommendedAction="handoff_to_human", requiresApproval=True),
    )

    assert safety.safe_to_send is False
    assert safety.requires_human_approval is True


def test_orchestrator_scores_commercial_lead() -> None:
    result = OrchestratorAgent().process(make_event("Ainda tem tamanho M do vestido azul?"))

    assert result.lead.score >= 70
    assert result.response.requires_approval is True
