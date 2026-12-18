
import { z } from "zod";

export const providerSchema = z.enum([
  "openai",
  "anthropic",
  "google",
  "mistral",
  "deepseek",
  "groq",
]);

export const taskTypeSchema = z.enum([
  "chat",
  "classification_extraction",
  "summarization",
  "code_generation",
  "rag_qa",
  "agentic",
]);

export const qualityRequirementSchema = z.enum([
  "frontier",
  "good_enough",
  "cheapest_that_works",
]);

export const percentageSchema = z
  .number()
  .min(0, "Percentage cannot be negative")
  .max(100, "Percentage cannot exceed 100");

export const workloadSchema = z.object({
  id: z.string().trim().min(1).max(100),

  providerId: providerSchema,

  modelId: z.string().trim().min(1).max(150),

  requestsPerMonth: z
    .number()
    .int()
    .min(1, "Enter at least one monthly request")
    .max(1_000_000_000),

  averageInputTokens: z
    .number()
    .int()
    .min(1, "Input tokens must be greater than zero")
    .max(10_000_000),

  averageOutputTokens: z
    .number()
    .int()
    .min(0)
    .max(10_000_000),

  taskType: taskTypeSchema,

  qualityRequirement: qualityRequirementSchema,

  repeatedPrefixPercentage: percentageSchema,

  batchEligiblePercentage: percentageSchema,
}).strict();

export const workloadsSchema = z
  .array(workloadSchema)
  .min(1, "Add at least one workload")
  .max(20, "Maximum 20 workloads allowed")
  .refine(
    (workloads) =>
      new Set(workloads.map((w) => w.id)).size ===
      workloads.length,
    { message: "Workload IDs must be unique" }
  );

export type Provider = z.infer<typeof providerSchema>;

export type TaskType = z.infer<typeof taskTypeSchema>;

export type QualityRequirement = z.infer<
  typeof qualityRequirementSchema
>;

export type Workload = z.infer<typeof workloadSchema>;
