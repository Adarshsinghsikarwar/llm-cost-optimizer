
import { z } from "zod";

import {
  providerSchema,
  taskTypeSchema,
} from "./workload.schema";

export const modelTierSchema = z.enum([
  "frontier",
  "mid",
  "small",
]);

export const moneySchema = z
  .string()
  .regex(/^\d+(\.\d+)?$/, "Invalid monetary value");

export const cachePricingSchema = z.object({
  readPerMillion: moneySchema,

  writePerMillion: moneySchema.optional(),

  minPrefixTokens: z.number().int().min(1),

  ttlSeconds: z.number().int().positive().optional(),

  storagePerMillionTokenHour: moneySchema.optional(),
}).strict();

export const batchPricingSchema = z.object({
  inputPerMillion: moneySchema,

  outputPerMillion: moneySchema,

  supportsCaching: z.boolean().default(false),
}).strict();

export const modelPricingSchema = z.object({
  inputPerMillion: moneySchema,

  outputPerMillion: moneySchema,

  caching: cachePricingSchema.optional(),

  batch: batchPricingSchema.optional(),
}).strict();

export const modelSchema = z.object({
  id: z.string().min(1),

  providerId: providerSchema,

  name: z.string().min(1),

  tier: modelTierSchema,

  contextWindow: z.number().int().positive(),

  maxOutputTokens: z.number().int().positive(),

  pricing: modelPricingSchema,

  taskCapabilities: z.partialRecord(
    taskTypeSchema,
    modelTierSchema
  ),

  sourceUrl: z.string().url(),

  lastVerifiedAt: z.iso.date(),
}).strict();

export type ModelTier = z.infer<typeof modelTierSchema>;

export type ModelPricing = z.infer<
  typeof modelPricingSchema
>;

export type AIModel = z.infer<typeof modelSchema>;
