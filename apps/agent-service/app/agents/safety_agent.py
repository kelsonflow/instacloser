from app.schemas import IntentResult, KnowledgeResult, ResponseResult, SafetyResult


class SafetyAgent:
    def evaluate(self, intent: IntentResult, knowledge: KnowledgeResult, response: ResponseResult) -> SafetyResult:
        if intent.intent == "complaint":
            return SafetyResult(safeToSend=False, reason="Reclamacao exige aprovacao humana.", requiresHumanApproval=True)

        if intent.confidence < 0.7:
            return SafetyResult(safeToSend=False, reason="Baixa confianca na classificacao.", requiresHumanApproval=True)

        if not knowledge.found and intent.intent in {"price_question", "stock_question", "delivery_question"}:
            return SafetyResult(safeToSend=False, reason="Informacao comercial nao confirmada.", requiresHumanApproval=True)

        if response.requires_approval:
            return SafetyResult(safeToSend=False, reason="Automacao por defeito requer aprovacao.", requiresHumanApproval=True)

        return SafetyResult(safeToSend=True, reason=None, requiresHumanApproval=False)
