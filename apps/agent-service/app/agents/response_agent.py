from app.schemas import IntentResult, KnowledgeResult, ResponseResult, SocialInput


class ResponseAgent:
    def generate(self, event: SocialInput, intent: IntentResult, knowledge: KnowledgeResult) -> ResponseResult:
        first_name = (event.name or event.username).split(" ")[0]

        if knowledge.found and knowledge.answer:
            public = f"Ola, {first_name}! Sim, consigo ajudar. Vou enviar-te os detalhes por mensagem."
            private = f"Ola, {first_name}! {knowledge.answer} Queres que te envie o link para encomenda?"
            action = "send_product_link" if intent.intent in {"price_question", "purchase_intent"} else "reply_with_information"
        elif intent.intent == "complaint":
            public = f"Ola, {first_name}. Lamentamos o sucedido e vamos encaminhar para a nossa equipa."
            private = "Lamentamos muito. Podes enviar-nos o numero da encomenda para analisarmos com prioridade?"
            action = "handoff_to_human"
        else:
            public = f"Ola, {first_name}! Obrigado pela mensagem. A nossa equipa confirma e responde em breve."
            private = None
            action = "request_human_review"

        return ResponseResult(
            publicReply=public,
            privateReply=private,
            recommendedAction=action,
            requiresApproval=True,
        )
