import { AppShell } from "@/components/app-shell";
import { mockConversations } from "@/lib/mock-data";
import { Badge, Button } from "@instacloser/ui";
import { Check, Send, X } from "lucide-react";

export default function InboxPage() {
  return (
    <AppShell title="Inbox" subtitle="Comentarios e mensagens de Instagram e Facebook">
      <div className="rounded-lg border bg-card">
        <div className="grid gap-3 border-b p-4 md:grid-cols-[1fr_160px_160px_160px]">
          <input className="rounded-md border bg-background px-3 py-2 text-sm" placeholder="Pesquisar conversas" />
          <select className="rounded-md border bg-background px-3 py-2 text-sm" defaultValue="all">
            <option value="all">Todas plataformas</option>
            <option value="instagram">Instagram</option>
            <option value="facebook">Facebook</option>
          </select>
          <select className="rounded-md border bg-background px-3 py-2 text-sm" defaultValue="all">
            <option value="all">Todas intencoes</option>
            <option value="price_question">Preco</option>
            <option value="complaint">Reclamacao</option>
          </select>
          <select className="rounded-md border bg-background px-3 py-2 text-sm" defaultValue="all">
            <option value="all">Todos estados</option>
            <option value="pending_approval">Aprovacao pendente</option>
            <option value="resolved">Resolvido</option>
          </select>
        </div>
        <div className="divide-y">
          {mockConversations.map((conversation) => (
            <article key={conversation.id} className="grid gap-4 p-5 xl:grid-cols-[1fr_340px]">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-semibold">{conversation.name}</h2>
                  <span className="text-sm text-muted-foreground">@{conversation.username}</span>
                  <Badge>{conversation.platform}</Badge>
                  <Badge variant={conversation.sentiment === "negative" ? "danger" : "secondary"}>
                    {conversation.intent}
                  </Badge>
                </div>
                <p className="mt-3 text-sm">{conversation.message}</p>
                <p className="mt-2 text-sm text-muted-foreground">Lead score: {conversation.leadScore}/100</p>
              </div>
              <div className="rounded-md border bg-background p-3">
                <p className="text-xs font-medium uppercase text-muted-foreground">Resposta sugerida</p>
                <p className="mt-2 text-sm">{conversation.suggestedReply}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button type="button" variant="secondary"><Check className="h-4 w-4" />Aprovar</Button>
                  <Button type="button" variant="outline"><Send className="h-4 w-4" />Enviar</Button>
                  <Button type="button" variant="ghost"><X className="h-4 w-4" />Rejeitar</Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
