import { z } from "zod";

export const webhookQuerySchema = z.object({
  "hub.mode": z.string().optional(),
  "hub.verify_token": z.string().optional(),
  "hub.challenge": z.string().optional()
});

export const socialWebhookPayloadSchema = z.object({
  object: z.string(),
  entry: z.array(z.unknown()).default([])
});
