from app.schemas import IntentResult, SocialInput


class IntentAgent:
    def classify(self, event: SocialInput) -> IntentResult:
        text = event.text.lower()

        rules = [
            ("complaint", ["danificada", "estragada", "reclamacao", "devolver", "reembolso"], "negative", True),
            ("price_question", ["quanto custa", "preco", "valor", "€", "eur"], "neutral", False),
            ("stock_question", ["tem tamanho", "tamanho", "stock", "disponivel"], "neutral", False),
            ("delivery_question", ["entrega", "entregas", "enviam", "sintra"], "neutral", False),
            ("purchase_intent", ["comprar", "link", "encomenda", "quero"], "positive", False),
            ("compliment", ["adorei", "lindo", "gostei", "parabens"], "positive", False),
        ]

        intent = "unknown"
        sentiment = "neutral"
        requires_human = False
        confidence = 0.45

        for candidate, keywords, candidate_sentiment, human in rules:
            if any(keyword in text for keyword in keywords):
                intent = candidate
                sentiment = candidate_sentiment
                requires_human = human
                confidence = 0.88 if candidate != "complaint" else 0.94
                break

        entities = {
            "product": "Vestido Azul" if "vestido azul" in text else None,
            "size": "M" if "tamanho m" in text or " m" in text else None,
            "location": "Sintra" if "sintra" in text else None,
        }

        return IntentResult(
            intent=intent,
            confidence=confidence,
            urgency="high" if intent == "complaint" else "medium",
            sentiment=sentiment,
            requires_human=requires_human,
            detected_entities=entities,
        )
