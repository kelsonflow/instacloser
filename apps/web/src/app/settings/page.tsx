import { AppShell } from "@/components/app-shell";

export default function SettingsPage() {
  return (
    <AppShell title="Definicoes" subtitle="Organizacao, idioma e tom da marca">
      <form className="grid max-w-2xl gap-4 rounded-lg border bg-card p-5">
        <label className="grid gap-2 text-sm font-medium">
          Nome da empresa
          <input className="rounded-md border bg-background px-3 py-2" defaultValue="Moda Lisboa" />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Setor
          <input className="rounded-md border bg-background px-3 py-2" defaultValue="Loja de roupa" />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Tom da marca
          <select className="rounded-md border bg-background px-3 py-2" defaultValue="friendly_sales">
            <option value="friendly_sales">Amigavel e comercial</option>
            <option value="professional">Profissional</option>
            <option value="elegant">Elegante</option>
          </select>
        </label>
      </form>
    </AppShell>
  );
}
