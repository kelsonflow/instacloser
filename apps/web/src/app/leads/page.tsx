import { AppShell } from "@/components/app-shell";
import { mockConversations } from "@/lib/mock-data";
import { Badge } from "@instacloser/ui";

export default function LeadsPage() {
  const leads = mockConversations.filter((conversation) => conversation.leadScore >= 50);

  return (
    <AppShell title="Leads" subtitle="Mini CRM inicial com potenciais clientes identificados">
      <div className="overflow-hidden rounded-lg border bg-card">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b bg-muted/60 text-muted-foreground">
            <tr>
              <th className="p-4 font-medium">Nome</th>
              <th className="p-4 font-medium">Origem</th>
              <th className="p-4 font-medium">Intencao</th>
              <th className="p-4 font-medium">Score</th>
              <th className="p-4 font-medium">Estado</th>
              <th className="p-4 font-medium">Ultima interacao</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {leads.map((lead) => (
              <tr key={lead.id}>
                <td className="p-4 font-medium">{lead.name}</td>
                <td className="p-4"><Badge>{lead.platform}</Badge></td>
                <td className="p-4">{lead.intent}</td>
                <td className="p-4">{lead.leadScore}/100</td>
                <td className="p-4">{lead.status}</td>
                <td className="p-4">{new Date(lead.date).toLocaleDateString("pt-PT")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
