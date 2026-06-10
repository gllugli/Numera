import { useState } from "react";
import { StatisticsForm } from "../components/statistics/StatisticsForm";
import { StatisticsResults } from "../components/statistics/StatisticsResults";
import type { StatisticsResult } from "../types/statistics";

export function StatisticsPage() {
  const [result, setResult] = useState<StatisticsResult | null>(null);

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.25fr)]">
      <StatisticsForm onResult={setResult} />
      <StatisticsResults result={result} />
    </div>
  );
}
