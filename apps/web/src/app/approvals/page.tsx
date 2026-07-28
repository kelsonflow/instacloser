import { AppShell } from "@/components/app-shell";
import { mockConversations } from "@/lib/mock-data";
import { Badge, Button } from "@instacloser/ui";

export default function ApprovalsPage() {
  const approvals = mockConversations.filter((conversation) => conversation.status !== "resolved");

  return (
    <AppShell title="Aprovacoes" subtitle="Respostas que precisam de revisao humana">
      <div className="grid gap-4">
        {approvals.map((item) => (
          <article key={item.id} className="rounded-lg border bg-card p-5">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-semibold">{item.name}</h2>
              <Badge variant={item.intent === "complaint" ? "danger" : "secondary"}>{item.intent}</Badge>
              <span className="text-sm text-muted-foreground">Confianca estimada: {Math.min(item.leadScore + 10, 95)}%</span>
            </div>
            <p className="mt-3 text-sm">{item.message}</p>
            <div className="mt-4 rounded-md border bg-background p-3 text-sm">{item.suggestedReply}</div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button type="button">Aprovar e enviar</Button>
              <Button type="button" variant="outline">Editar</Button>
              <Button type="button" variant="ghost">Encaminhar</Button>
            </div>
          </article>
        ))}
      </div>
    </AppShell>
  );
}
