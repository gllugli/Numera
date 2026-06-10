export type StandardDeviationType = "population" | "sample";

export interface StatisticsResult {
  count: number;
  sum: number;
  mean: number;
  min: number;
  max: number;
  populationStandardDeviation: number;
  sampleStandardDeviation: number | null;
  coefficientOfVariation: number | null;
}
