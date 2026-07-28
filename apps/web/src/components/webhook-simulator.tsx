"use client";

import { Send } from "lucide-react";
import { Button } from "@instacloser/ui";

export function WebhookSimulator() {
  return (
    <section className="rounded-lg border bg-card p-5">
      <div>
        <h2 className="text-lg font-semibold">Simulador de webhooks</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Envia um evento de desenvolvimento para testar normalizacao e agentes.
        </p>
      </div>
      <div className="mt-5 grid gap-3">
        <textarea
          className="min-h-32 rounded-md border bg-background p-3 text-sm outline-none focus:ring-2 focus:ring-ring"
          defaultValue={'{"object":"instagram","entry":[{"message":"Quanto custa o vestido azul?"}]}'}
        />
        <Button type="button">
          <Send className="h-4 w-4" />
          Simular evento
        </Button>
      </div>
    </section>
  );
}
