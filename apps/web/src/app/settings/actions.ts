"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@instacloser/database";
import { getCurrentTenant } from "@/lib/tenant";

const settingsSchema = z.object({
  name: z.string().min(2),
  sector: z.string().min(2),
  country: z.string().min(2),
  language: z.string().min(2),
  website: z.string().optional(),
  brandTone: z.string().min(2),
  description: z.string().optional()
});

export async function updateOrganizationSettings(formData: FormData) {
  const { organization, user } = await getCurrentTenant();
  const parsed = settingsSchema.parse(Object.fromEntries(formData));

  await prisma.organization.update({
    where: { id: organization.id },
    data: {
      name: parsed.name,
      sector: parsed.sector,
      country: parsed.country,
      language: parsed.language,
      website: parsed.website || null,
      brandTone: parsed.brandTone,
      description: parsed.description || null
    }
  });

  await prisma.auditLog.create({
    data: {
      organizationId: organization.id,
      userId: user.id,
      actorType: "user",
      action: "organization.updated",
      entityType: "Organization",
      entityId: organization.id
    }
  });

  redirect("/settings");
}
