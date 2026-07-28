import { AppShell } from "@/components/app-shell";
import { mockKnowledgeEntries } from "@/lib/mock-data";
import { Badge, Button } from "@instacloser/ui";
import { Plus } from "lucide-react";

export default function KnowledgePage() {
  return (
    <AppShell title="Base de conhecimento" subtitle="Informacao usada pelos agentes para responder sem inventar">
      <div className="flex justify-end">
        <Button type="button"><Plus className="h-4 w-4" />Nova entrada</Button>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {mockKnowledgeEntries.map((entry) => (
          <article key={entry.title} className="rounded-lg border bg-card p-5">
            <div className="flex items-start justify-between gap-3">
              <h2 className="font-semibold">{entry.title}</h2>
              <Badge variant="secondary">{entry.category}</Badge>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">{entry.content}</p>
          </article>
        ))}
      </div>
    </AppShell>
  );
}
