"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@instacloser/database";
import { getCurrentTenant } from "@/lib/tenant";

const onboardingSchema = z.object({
  name: z.string().min(2),
  sector: z.string().min(2),
  country: z.string().min(2),
  language: z.string().min(2),
  website: z.string().optional(),
  description: z.string().optional(),
  brandTone: z.string().min(2),
  hours: z.string().optional(),
  location: z.string().optional(),
  services: z.string().optional(),
  prices: z.string().optional(),
  deliveries: z.string().optional(),
  faqs: z.string().optional(),
  suggestOnly: z.coerce.boolean().default(false),
  autoSimple: z.coerce.boolean().default(false),
  requirePriceApproval: z.coerce.boolean().default(false),
  requireComplaintApproval: z.coerce.boolean().default(false),
  autoCreateLeads: z.coerce.boolean().default(false)
});

export async function completeOnboarding(formData: FormData) {
  const tenant = await getCurrentTenant({ allowIncompleteOnboarding: true });
  const parsed = onboardingSchema.parse(Object.fromEntries(formData));

  await prisma.organization.update({
    where: { id: tenant.organization.id },
    data: {
      name: parsed.name,
      sector: parsed.sector,
      country: parsed.country,
      language: parsed.language,
      website: parsed.website || null,
      description: parsed.description || null,
      brandTone: parsed.brandTone,
      onboardingCompleted: true,
      onboardedAt: new Date()
    }
  });

  const knowledgeEntries = [
    ["Horarios", "hours", parsed.hours],
    ["Localizacao", "location", parsed.location],
    ["Servicos", "services", parsed.services],
    ["Precos", "pricing", parsed.prices],
    ["Entregas", "delivery", parsed.deliveries],
    ["Perguntas frequentes", "faq", parsed.faqs]
  ] as const;

  for (const [title, category, content] of knowledgeEntries) {
    if (!content) {
      continue;
    }

    await prisma.knowledgeBaseEntry.upsert({
      where: {
        organizationId_title_category: {
          organizationId: tenant.organization.id,
          title,
          category
        }
      },
      update: {
        content,
        active: true,
        source: "onboarding"
      },
      create: {
        organizationId: tenant.organization.id,
        title,
        category,
        content,
        source: "onboarding",
        active: true
      }
    });
  }

  await prisma.automationRule.upsert({
    where: {
      organizationId_name: {
        organizationId: tenant.organization.id,
        name: "Modo de resposta inicial"
      }
    },
    update: {
      enabled: true,
      conditions: parsed
    },
    create: {
      organizationId: tenant.organization.id,
      name: "Modo de resposta inicial",
      trigger: "response.generated",
      action: parsed.autoSimple ? "auto_reply_simple_questions" : "require_approval",
      enabled: true,
      conditions: parsed
    }
  });

  await prisma.auditLog.create({
    data: {
      organizationId: tenant.organization.id,
      userId: tenant.user.id,
      actorType: "user",
      action: "onboarding.completed",
      entityType: "Organization",
      entityId: tenant.organization.id
    }
  });

  redirect("/");
}
