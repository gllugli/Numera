import type {
  StandardDeviationType,
  StatisticsResult,
} from "../types/statistics";

const NUMBER_PATTERN = /^[-+]?(?:\d+(?:\.\d+)?|\.\d+)$/;

export function parseNumberList(input: string): number[] {
  const trimmedInput = input.trim();

  if (!trimmedInput) {
    throw new Error("Informe pelo menos um valor numérico.");
  }

  const tokens = trimmedInput.split(/[\s,;]+/).filter(Boolean);

  const values = tokens.map((token) => {
    const normalizedToken = token.trim();

    if (!NUMBER_PATTERN.test(normalizedToken)) {
      throw new Error(
        "Foram encontrados valores inválidos. Verifique os dados digitados.",
      );
    }

    const value = Number(normalizedToken);

    if (!Number.isFinite(value)) {
      throw new Error(
        "Foram encontrados valores inválidos. Verifique os dados digitados.",
      );
    }

    return value;
  });

  if (values.length === 0) {
    throw new Error("Informe pelo menos um valor numérico.");
  }

  return values;
}

export function calculateSum(values: number[]): number {
  return values.reduce((total, value) => total + value, 0);
}

export function calculateMean(values: number[]): number {
  return calculateSum(values) / values.length;
}

export function calculatePopulationStandardDeviation(values: number[]): number {
  const mean = calculateMean(values);
  const variance =
    values.reduce((total, value) => total + (value - mean) ** 2, 0) /
    values.length;

  return Math.sqrt(variance);
}

export function calculateSampleStandardDeviation(values: number[]): number {
  if (values.length < 2) {
    throw new Error(
      "Para calcular o desvio padrão amostral, informe pelo menos dois valores.",
    );
  }

  const mean = calculateMean(values);
  const variance =
    values.reduce((total, value) => total + (value - mean) ** 2, 0) /
    (values.length - 1);

  return Math.sqrt(variance);
}

export function calculateCoefficientOfVariation(
  standardDeviation: number,
  mean: number,
): number {
  if (mean === 0) {
    throw new Error(
      "Não é possível calcular o coeficiente de variação quando a média é zero.",
    );
  }

  return (standardDeviation / Math.abs(mean)) * 100;
}

export function calculateStatistics(
  values: number[],
  coefficientType: StandardDeviationType,
): StatisticsResult {
  if (coefficientType === "sample" && values.length < 2) {
    throw new Error(
      "Para calcular o desvio padrão amostral, informe pelo menos dois valores.",
    );
  }

  const count = values.length;
  const sum = calculateSum(values);
  const mean = sum / count;
  const populationStandardDeviation =
    calculatePopulationStandardDeviation(values);
  const sampleStandardDeviation =
    count > 1 ? calculateSampleStandardDeviation(values) : null;
  const selectedStandardDeviation =
    coefficientType === "population"
      ? populationStandardDeviation
      : sampleStandardDeviation;

  const coefficientOfVariation =
    selectedStandardDeviation === null
      ? null
      : calculateCoefficientOfVariation(selectedStandardDeviation, mean);

  return {
    count,
    sum,
    mean,
    min: Math.min(...values),
    max: Math.max(...values),
    populationStandardDeviation,
    sampleStandardDeviation,
    coefficientOfVariation,
  };
}
