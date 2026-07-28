import { AppShell } from "@/components/app-shell";
import { completeOnboarding } from "./actions";
import { getCurrentTenant } from "@/lib/tenant";
import { Button } from "@instacloser/ui";

const tones = [
  ["professional", "Profissional"],
  ["friendly", "Amigavel"],
  ["informal", "Informal"],
  ["sales", "Comercial"],
  ["elegant", "Elegante"]
];

export default async function OnboardingPage() {
  const { organization, user } = await getCurrentTenant({ allowIncompleteOnboarding: true });

  return (
    <AppShell title="Onboarding" subtitle="Configura a primeira organizacao" organizationName={organization.name} userName={user.name}>
      <form action={completeOnboarding} className="grid gap-6">
        <section className="rounded-lg border bg-card p-5">
          <h2 className="font-semibold">1. Empresa</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <Field name="name" label="Nome" defaultValue={organization.name} required />
            <Field name="sector" label="Setor" defaultValue={organization.sector ?? "Loja de roupa"} required />
            <Field name="country" label="Pais" defaultValue={organization.country ?? "Portugal"} required />
            <Field name="language" label="Idioma" defaultValue={organization.language} required />
            <Field name="website" label="Website" defaultValue={organization.website ?? ""} />
            <Field name="description" label="Descricao" defaultValue={organization.description ?? ""} />
          </div>
        </section>

        <section className="rounded-lg border bg-card p-5">
          <h2 className="font-semibold">2. Tom da marca</h2>
          <select name="brandTone" defaultValue={organization.brandTone} className="mt-4 w-full rounded-md border bg-background px-3 py-2 text-sm">
            {tones.map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </section>

        <section className="rounded-lg border bg-card p-5">
          <h2 className="font-semibold">3. Base de conhecimento</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <TextArea name="hours" label="Horarios" defaultValue="Segunda a sexta, 10h as 19h." />
            <TextArea name="location" label="Localizacao" defaultValue="Lisboa, Portugal." />
            <TextArea name="services" label="Servicos" defaultValue="Venda online de roupa feminina." />
            <TextArea name="prices" label="Precos" defaultValue="Vestido Azul: 59 EUR. Casaco Bege: 89 EUR." />
            <TextArea name="deliveries" label="Entregas" defaultValue="Portugal Continental em 1 a 3 dias uteis." />
            <TextArea name="faqs" label="Perguntas frequentes" defaultValue="Aceitamos devolucoes ate 14 dias apos a entrega." />
          </div>
        </section>

        <section className="rounded-lg border bg-card p-5">
          <h2 className="font-semibold">4. Regras de automacao</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <Check name="suggestOnly" label="Apenas sugerir respostas" defaultChecked />
            <Check name="autoSimple" label="Responder automaticamente a perguntas simples" />
            <Check name="requirePriceApproval" label="Exigir aprovacao para precos" defaultChecked />
            <Check name="requireComplaintApproval" label="Exigir aprovacao para reclamacoes" defaultChecked />
            <Check name="autoCreateLeads" label="Criar leads automaticamente" defaultChecked />
          </div>
        </section>

        <div className="flex justify-end">
          <Button type="submit">Concluir onboarding</Button>
        </div>
      </form>
    </AppShell>
  );
}

function Field({ name, label, defaultValue, required }: { name: string; label: string; defaultValue: string; required?: boolean }) {
  return (
    <label className="grid gap-2 text-sm font-medium">
      {label}
      <input name={name} required={required} defaultValue={defaultValue} className="rounded-md border bg-background px-3 py-2" />
    </label>
  );
}

function TextArea({ name, label, defaultValue }: { name: string; label: string; defaultValue: string }) {
  return (
    <label className="grid gap-2 text-sm font-medium">
      {label}
      <textarea name={name} defaultValue={defaultValue} className="min-h-24 rounded-md border bg-background px-3 py-2" />
    </label>
  );
}

function Check({ name, label, defaultChecked }: { name: string; label: string; defaultChecked?: boolean }) {
  return (
    <label className="flex items-center justify-between gap-4 rounded-md border bg-background px-3 py-2 text-sm font-medium">
      {label}
      <input type="checkbox" name={name} value="true" defaultChecked={defaultChecked} className="h-4 w-4" />
    </label>
  );
}
