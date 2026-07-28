from app.schemas import IntentResult, LeadResult, SocialInput


class LeadAgent:
    def evaluate(self, event: SocialInput, intent: IntentResult) -> LeadResult:
        base_scores = {
            "purchase_intent": 86,
            "price_question": 78,
            "stock_question": 74,
            "delivery_question": 61,
            "booking_request": 72,
            "compliment": 34,
            "complaint": 28,
            "unknown": 15,
        }
        score = base_scores.get(intent.intent, 45)
        if intent.detected_entities.get("product"):
            score += 8

        score = max(0, min(100, score))
        status = "qualified" if score >= 70 else "new"

        return LeadResult(
            status=status,
            score=score,
            interestedProduct=intent.detected_entities.get("product"),
        )
