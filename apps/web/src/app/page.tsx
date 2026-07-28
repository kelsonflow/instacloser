import { AppShell } from "@/components/app-shell";
import { MetricCard } from "@/components/metric-card";
import { WebhookSimulator } from "@/components/webhook-simulator";
import { mockConversations, mockMetrics } from "@/lib/mock-data";
import { Badge } from "@instacloser/ui";

export default function DashboardPage() {
  return (
    <AppShell title="Dashboard" subtitle="Visao geral da Moda Lisboa">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {mockMetrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <div className="rounded-lg border bg-card">
          <div className="border-b p-5">
            <h2 className="text-lg font-semibold">Conversas recentes</h2>
          </div>
          <div className="divide-y">
            {mockConversations.slice(0, 5).map((conversation) => (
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
