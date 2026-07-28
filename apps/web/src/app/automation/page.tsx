import { AppShell } from "@/components/app-shell";

export default function AutomationPage() {
  return (
    <AppShell title="Automacao" subtitle="Regras iniciais de aprovacao e criacao de leads">
      <div className="rounded-lg border bg-card p-5">
        {["Apenas sugerir respostas", "Exigir aprovacao para precos", "Exigir aprovacao para reclamacoes", "Criar leads automaticamente"].map((rule) => (
          <label key={rule} className="flex items-center justify-between border-b py-3 last:border-b-0">
            <span className="text-sm font-medium">{rule}</span>
            <input type="checkbox" className="h-4 w-4" defaultChecked />
          </label>
        ))}
      </div>
    </AppShell>
  );
}
