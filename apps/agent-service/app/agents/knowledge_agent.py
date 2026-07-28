from app.schemas import IntentResult, KnowledgeResult, SocialInput


class KnowledgeAgent:
    def search(self, event: SocialInput, intent: IntentResult) -> KnowledgeResult:
        product = intent.detected_entities.get("product")
        size = intent.detected_entities.get("size")
        location = intent.detected_entities.get("location")

        if product == "Vestido Azul" and intent.intent == "price_question":
            return KnowledgeResult(found=True, answer="Vestido Azul custa 59 EUR.", requires_human=False)

        if product == "Vestido Azul" and size == "M":
            return KnowledgeResult(found=True, answer="Vestido Azul em tamanho M tem 4 unidades em stock.", requires_human=False)

        if intent.intent == "delivery_question":
            suffix = f" para {location}" if location else ""
            return KnowledgeResult(
                found=True,
                answer=f"Fazemos entregas em Portugal Continental{suffix}. Prazo entre 1 e 3 dias uteis.",
                requires_human=False,
            )

        if intent.intent == "complaint":
            return KnowledgeResult(found=False, answer=None, requires_human=True)

        return KnowledgeResult(found=False, answer=None, requires_human=True)
