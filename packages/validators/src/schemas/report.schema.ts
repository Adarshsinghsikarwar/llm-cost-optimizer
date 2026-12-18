
import { z } from "zod";

import { workloadsSchema } from "./workload.schema";

export const createReportSchema = z.object({
  workloads: workloadsSchema,
}).strict();

export const reportIdSchema = z.string().uuid();

export type CreateReportInput = z.infer<
  typeof createReportSchema
>;
