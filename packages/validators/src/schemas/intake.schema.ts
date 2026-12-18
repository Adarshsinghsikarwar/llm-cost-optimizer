
import { z } from "zod";

import { workloadSchema } from "./workload.schema";

export const intakeRequestSchema = z.object({
  description: z
    .string()
    .trim()
    .min(1, "Please describe your AI workload")
    .max(2000, "Maximum 2000 characters allowed"),
}).strict();

export const draftWorkloadSchema = workloadSchema
  .partial()
  .extend({
    id: workloadSchema.shape.id,

    providerId:
      workloadSchema.shape.providerId.nullish(),

    modelId:
      workloadSchema.shape.modelId.nullish(),
  })
  .strict();

export const inferredFieldSchema = z.object({
  workloadId: z.string().min(1),

  field: workloadSchema
    .omit({ id: true })
    .keyof(),

  reason: z.string().min(1).max(300),
}).strict();

export const intakeResponseSchema = z.object({
  workloads: z
    .array(draftWorkloadSchema)
    .min(1)
    .max(20),

  inferredFields: z
    .array(inferredFieldSchema)
    .max(200),

  warnings: z
    .array(z.string().max(300))
    .max(20),
}).strict().superRefine((data, ctx) => {
  const ids = new Set(
    data.workloads.map((workload) => workload.id)
  );

  if (ids.size !== data.workloads.length) {
    ctx.addIssue({
      code: "custom",
      path: ["workloads"],
      message: "Duplicate workload IDs",
    });
  }

  data.inferredFields.forEach((item, index) => {
    const workload = data.workloads.find(
      (w) => w.id === item.workloadId
    );

    if (!workload || workload[item.field] == null) {
      ctx.addIssue({
        code: "custom",
        path: ["inferredFields", index],
        message: "Invalid inferred field reference",
      });
    }
  });
});

export type IntakeRequest = z.infer<
  typeof intakeRequestSchema
>;

export type DraftWorkload = z.infer<
  typeof draftWorkloadSchema
>;

export type IntakeResult = z.infer<
  typeof intakeResponseSchema
>;
