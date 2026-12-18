
import { describe, expect, it } from "vitest";

import {
  workloadSchema,
  workloadsSchema,
} from "../src";

const validWorkload = {
  id: "workload-1",
  providerId: "openai",
  modelId: "example-model",
  requestsPerMonth: 100_000,
  averageInputTokens: 1000,
  averageOutputTokens: 500,
  taskType: "chat",
  qualityRequirement: "good_enough",
  repeatedPrefixPercentage: 40,
  batchEligiblePercentage: 60,
};

describe("Workload validation", () => {
  it("accepts a valid workload", () => {
    const result =
      workloadSchema.safeParse(validWorkload);

    expect(result.success).toBe(true);
  });

  it("rejects negative monthly requests", () => {
    const result = workloadSchema.safeParse({
      ...validWorkload,
      requestsPerMonth: -100,
    });

    expect(result.success).toBe(false);
  });

  it("rejects invalid cache percentage", () => {
    const result = workloadSchema.safeParse({
      ...validWorkload,
      repeatedPrefixPercentage: 150,
    });

    expect(result.success).toBe(false);
  });

  it("rejects unsupported providers", () => {
    const result = workloadSchema.safeParse({
      ...validWorkload,
      providerId: "unknown",
    });

    expect(result.success).toBe(false);
  });

  it("rejects an empty workload array", () => {
    expect(
      workloadsSchema.safeParse([]).success
    ).toBe(false);
  });

  it("rejects duplicate workload IDs", () => {
    expect(
      workloadsSchema.safeParse([
        validWorkload,
        validWorkload,
      ]).success
    ).toBe(false);
  });
});
