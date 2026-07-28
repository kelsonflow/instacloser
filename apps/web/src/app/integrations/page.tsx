import { AppShell } from "@/components/app-shell";
import { Button } from "@instacloser/ui";
import { Facebook, Instagram } from "lucide-react";

export default function IntegrationsPage() {
  return (
    <AppShell title="Integracoes" subtitle="Providers mockados nesta fase">
      <div className="grid gap-4 md:grid-cols-2">
        {[
          { name: "Instagram Business", icon: Instagram },
          { name: "Facebook Pages", icon: Facebook }
        ].map((provider) => (
          <article key={provider.name} className="rounded-lg border bg-card p-5">
            <provider.icon className="h-6 w-6 text-primary" />
            <h2 className="mt-4 font-semibold">{provider.name}</h2>
            <p className="mt-2 text-sm text-muted-foreground">Arquitetura preparada com provider abstrato e implementacao mock.</p>
            <Button type="button" className="mt-4" variant="secondary">Ligar conta mock</Button>
          </article>
        ))}
      </div>
    </AppShell>
  );
}
