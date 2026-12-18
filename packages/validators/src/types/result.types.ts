
import type {
  ModelTier,
} from "../schemas/model.schema";

import type {
  Provider,
} from "../schemas/workload.schema";

export type OptimizationStrategy =
  | "keep"
  | "downgrade"
  | "routing";

export interface SavingsBreakdown {
  downgrade: string;
  caching: string;
  batch: string;
  routing: string;
}

export interface ModelRecommendation {
  modelId: string;
  providerId: Provider;
  modelName: string;

  tier: ModelTier;

  estimatedMonthlyCost: string;
  estimatedMonthlySavings: string;

  reason: string;
  tradeOff: string;
}

export interface TrafficAllocation {
  modelId: string;
  providerId: Provider;
  percentage: number;
}

export interface WorkloadResult {
  workloadId: string;

  currentModelId: string;

  currentMonthlyCost: string;
  optimizedMonthlyCost: string;
  monthlySavings: string;

  selectedStrategy: OptimizationStrategy;

  trafficAllocation: TrafficAllocation[];

  savingsBreakdown: SavingsBreakdown;

  recommendations: ModelRecommendation[];

  reasons: string[];
  assumptions: string[];
}

export interface CommittedCapacityResult {
  discountPercentage: number;

  listPriceMonthlyCost: string;
  estimatedMonthlyCost: string;
  estimatedSavings: string;

  assumptions: string[];
}

export interface ReportResult {
  currentMonthlyCost: string;
  optimizedMonthlyCost: string;

  monthlySavings: string;
  annualSavings: string;
  savingsPercentage: number;

  savingsBreakdown: SavingsBreakdown;

  workloadResults: WorkloadResult[];

  committedCapacity: CommittedCapacityResult;

  catalogVersion: string;
  engineVersion: string;
}
