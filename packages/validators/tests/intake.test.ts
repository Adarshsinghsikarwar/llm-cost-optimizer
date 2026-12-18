
import { describe, expect, it } from "vitest";

import {
  intakeRequestSchema,
  intakeResponseSchema,
  workloadSchema,
} from "../src";

describe("AI Intake validation", () => {
  it("accepts incomplete AI-generated drafts", () => {
    const result = intakeResponseSchema.safeParse({
      workloads: [
        {
          id: "workload-1",
          requestsPerMonth: 50_000,
          taskType: "chat",
          modelId: null,
        },
      ],
      inferredFields: [],
      warnings: [],
    });

    expect(result.success).toBe(true);
  });

  it("rejects malformed AI responses", () => {
    const result = intakeResponseSchema.safeParse({
      workloads: "invalid response",
    });

    expect(result.success).toBe(false);
  });

  it("rejects oversized descriptions", () => {
    const result = intakeRequestSchema.safeParse({
      description: "a".repeat(2001),
    });

    expect(result.success).toBe(false);
  });

  it("rejects incomplete drafts for calculation", () => {
    const result = workloadSchema.safeParse({
      id: "workload-1",
      requestsPerMonth: 50_000,
    });

    expect(result.success).toBe(false);
  });
});
