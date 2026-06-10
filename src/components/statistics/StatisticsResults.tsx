import type { StatisticsResult } from "../../types/statistics";
import { formatNumber, formatPercent } from "../../utils/format";
import { ResultCard } from "../ui/ResultCard";

interface StatisticsResultsProps {
  result: StatisticsResult | null;
}

export function StatisticsResults({ result }: StatisticsResultsProps) {
  if (!result) {
    return (
      <section className="flex min-h-96 items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white p-6 text-center text-slate-600">
        Os resultados aparecerão aqui após o cálculo.
      </section>
    );
  }

  const cards = [
    { label: "Quantidade", value: String(result.count) },
    { label: "Soma", value: formatNumber(result.sum) },
    { label: "Média", value: formatNumber(result.mean) },
    { label: "Mínimo", value: formatNumber(result.min) },
    { label: "Máximo", value: formatNumber(result.max) },
    {
      label: "Desvio padrão populacional",
      value: formatNumber(result.populationStandardDeviation),
    },
    {
      label: "Desvio padrão amostral",
      value:
        result.sampleStandardDeviation === null
          ? "Indisponível"
          : formatNumber(result.sampleStandardDeviation),
    },
    {
      label: "Coeficiente de variação",
      value:
        result.coefficientOfVariation === null
          ? "Indisponível"
          : formatPercent(result.coefficientOfVariation),
    },
  ];

  return (
    <section>
      <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => (
          <ResultCard key={card.label} label={card.label} value={card.value} />
        ))}
      </dl>
    </section>
  );
}
