from app.agents.intent_agent import IntentAgent
from app.agents.knowledge_agent import KnowledgeAgent
from app.agents.lead_agent import LeadAgent
from app.agents.response_agent import ResponseAgent
from app.agents.safety_agent import SafetyAgent
from app.schemas import OrchestratorResult, SocialInput


class OrchestratorAgent:
    def __init__(self) -> None:
        self.intent_agent = IntentAgent()
        self.knowledge_agent = KnowledgeAgent()
        self.lead_agent = LeadAgent()
        self.response_agent = ResponseAgent()
        self.safety_agent = SafetyAgent()

    def process(self, event: SocialInput) -> OrchestratorResult:
        trace: list[str] = []

        intent = self.intent_agent.classify(event)
        trace.append("IntentAgent.classify")

        knowledge = self.knowledge_agent.search(event, intent)
        trace.append("KnowledgeAgent.search")

        lead = self.lead_agent.evaluate(event, intent)
        trace.append("LeadAgent.evaluate")

        response = self.response_agent.generate(event, intent, knowledge)
        trace.append("ResponseAgent.generate")

        safety = self.safety_agent.evaluate(intent, knowledge, response)
        trace.append("SafetyAgent.evaluate")

        return OrchestratorResult(
            intent=intent,
            knowledge=knowledge,
            lead=lead,
            response=response,
            safety=safety,
            agentTrace=trace,
        )
