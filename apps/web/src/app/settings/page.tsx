import { AppShell } from "@/components/app-shell";
import { getCurrentTenant } from "@/lib/tenant";
import { Button } from "@instacloser/ui";
import { updateOrganizationSettings } from "./actions";

export default async function SettingsPage() {
  const { organization, user } = await getCurrentTenant();

  return (
    <AppShell
      title="Definicoes"
      subtitle="Organizacao, idioma e tom da marca"
      organizationName={organization.name}
      userName={user.name}
    >
      <form action={updateOrganizationSettings} className="grid max-w-2xl gap-4 rounded-lg border bg-card p-5">
        <label className="grid gap-2 text-sm font-medium">
          Nome da empresa
          <input name="name" className="rounded-md border bg-background px-3 py-2" defaultValue={organization.name} />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Setor
          <input name="sector" className="rounded-md border bg-background px-3 py-2" defaultValue={organization.sector ?? ""} />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Pais
          <input name="country" className="rounded-md border bg-background px-3 py-2" defaultValue={organization.country ?? ""} />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Idioma
          <input name="language" className="rounded-md border bg-background px-3 py-2" defaultValue={organization.language} />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Website
          <input name="website" className="rounded-md border bg-background px-3 py-2" defaultValue={organization.website ?? ""} />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Tom da marca
          <select name="brandTone" className="rounded-md border bg-background px-3 py-2" defaultValue={organization.brandTone}>
            <option value="friendly_sales">Amigavel e comercial</option>
            <option value="professional">Profissional</option>
            <option value="elegant">Elegante</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Descricao
          <textarea name="description" className="min-h-24 rounded-md border bg-background px-3 py-2" defaultValue={organization.description ?? ""} />
        </label>
        <div className="flex justify-end">
          <Button type="submit">Guardar</Button>
        </div>
      </form>
    </AppShell>
  );
}
