import { AppShell } from "@/components/app-shell";
import { MetricCard } from "@/components/metric-card";
import { WebhookSimulator } from "@/components/webhook-simulator";
import { getCurrentTenant } from "@/lib/tenant";
import { prisma } from "@instacloser/database";
import { Badge } from "@instacloser/ui";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const { organization, user } = await getCurrentTenant();
  const dashboard = await getDashboardData(organization.id);

  return (
    <AppShell
      title="Dashboard"
      subtitle={`Visao geral da ${organization.name}`}
      organizationName={organization.name}
      userName={user.name}
    >
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {dashboard.metrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <div className="rounded-lg border bg-card">
          <div className="border-b p-5">
            <h2 className="text-lg font-semibold">Conversas recentes</h2>
          </div>
          <div className="divide-y">
            {dashboard.conversations.map((conversation) => (
              <div key={conversation.id} className="grid gap-3 p-5 md:grid-cols-[1fr_160px_120px] md:items-center">
                <div>
                  <p className="font-medium">{conversation.name}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{conversation.message}</p>
                </div>
                <Badge variant={conversation.platform === "instagram" ? "default" : "secondary"}>
                  {conversation.platform}
                </Badge>
                <span className="text-sm font-medium">{conversation.leadScore}/100</span>
              </div>
            ))}
          </div>
        </div>
        <WebhookSimulator />
      </section>
    </AppShell>
  );
}

async function getDashboardData(organizationId: string) {
  const [
    commentsCount,
    messagesCount,
    leadsCount,
    pendingResponses,
    sentResponses,
    convertedLeads,
    conversations
  ] = await Promise.all([
    prisma.comment.count({ where: { organizationId } }),
    prisma.message.count({ where: { organizationId } }),
    prisma.lead.count({ where: { organizationId } }),
    prisma.suggestedResponse.count({ where: { organizationId, status: "pending_approval" } }),
    prisma.suggestedResponse.count({ where: { organizationId, status: "sent" } }),
    prisma.lead.count({ where: { organizationId, status: "converted" } }),
    prisma.conversation.findMany({
      where: { organizationId },
      orderBy: [{ lastMessageAt: "desc" }, { createdAt: "desc" }],
      take: 5,
      include: {
        socialProfile: true,
        comments: {
          orderBy: { createdAt: "desc" },
          take: 1
        },
        messages: {
          orderBy: { createdAt: "desc" },
          take: 1
        },
        analyses: {
          orderBy: { createdAt: "desc" },
          take: 1
        },
        leads: {
          orderBy: { updatedAt: "desc" },
          take: 1
        }
      }
    })
  ]);

  const totalInbound = commentsCount + messagesCount;
  const responseRate = totalInbound > 0 ? Math.round(((sentResponses + pendingResponses) / totalInbound) * 100) : 0;

  return {
    metrics: [
      { label: "Comentarios recebidos", value: String(commentsCount), trend: "DB" },
      { label: "Mensagens recebidas", value: String(messagesCount), trend: "DB" },
      { label: "Leads identificados", value: String(leadsCount), trend: "DB" },
      { label: "Respostas pendentes", value: String(pendingResponses), trend: "DB" },
      { label: "Automaticas enviadas", value: String(sentResponses), trend: "DB" },
      { label: "Taxa de resposta", value: `${responseRate}%`, trend: "DB" },
      { label: "Tempo medio", value: "n/d", trend: "DB" },
      { label: "Leads convertidos", value: String(convertedLeads), trend: "DB" }
    ],
    conversations: conversations.map((conversation) => {
      const latestComment = conversation.comments[0]?.body;
      const latestMessage = conversation.messages[0]?.body;
      const lead = conversation.leads[0];

      return {
        id: conversation.id,
        name: conversation.socialProfile?.name ?? conversation.socialProfile?.username ?? "Perfil social",
        message: latestComment ?? latestMessage ?? "Sem mensagens ainda",
        platform: conversation.platform,
        leadScore: lead?.score ?? 0
      };
    })
  };
}
