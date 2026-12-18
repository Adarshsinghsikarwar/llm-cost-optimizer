
import { z } from "zod";

import { reportIdSchema } from "./report.schema";

export const leadIntentSchema = z.enum([
  "SAVE_REPORT",
  "BOOK_CALL",
  "PRICE_ALERT",
]);

export const monthlySpendBandSchema = z.enum([
  "under_100",
  "100_1000",
  "1000_5000",
  "5000_10000",
  "above_10000",
]);

export const createLeadSchema = z.object({
  reportId: reportIdSchema,

  email: z
    .string()
    .trim()
    .max(254)
    .email("Please enter a valid email address")
    .toLowerCase(),

  companyName: z
    .string()
    .trim()
    .max(150)
    .optional(),

  role: z
    .string()
    .trim()
    .max(100)
    .optional(),

  monthlySpendBand: monthlySpendBandSchema.optional(),

  intent: leadIntentSchema.default("SAVE_REPORT"),
}).strict();

export type CreateLeadInput = z.infer<
  typeof createLeadSchema
>;

export type LeadIntent = z.infer<
  typeof leadIntentSchema
>;
