import { useState } from "react";
import type { StandardDeviationType } from "../../types/statistics";
import type { StatisticsResult } from "../../types/statistics";
import { calculateStatistics, parseNumberList } from "../../utils/statistics";
import { Button } from "../ui/Button";
import { ErrorMessage } from "../ui/ErrorMessage";
import { Select } from "../ui/Select";
import { TextArea } from "../ui/TextArea";

interface StatisticsFormProps {
  onResult: (result: StatisticsResult | null) => void;
}

export function StatisticsForm({ onResult }: StatisticsFormProps) {
  const [input, setInput] = useState("");
  const [coefficientType, setCoefficientType] =
    useState<StandardDeviationType>("population");
  const [error, setError] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      const values = parseNumberList(input);
      const nextResult = calculateStatistics(values, coefficientType);

      setError("");
      onResult(nextResult);
    } catch (statisticsError) {
      setError(
        statisticsError instanceof Error
          ? statisticsError.message
          : "Foram encontrados valores inválidos. Verifique os dados digitados.",
      );
      onResult(null);
    }
  }

  return (
    <form
      className="grid gap-4 rounded-lg border border-slate-200 bg-white p-4 shadow-soft sm:p-6"
      onSubmit={handleSubmit}
    >
      <TextArea
        id="statistics-values"
        label="Valores numéricos"
        value={input}
        placeholder="Ex.: 10, 12, 15, 18, 20"
        onChange={(event) => setInput(event.target.value)}
      />

      <Select
        id="coefficient-type"
        label="Base do coeficiente de variação"
        value={coefficientType}
        onChange={(event) =>
          setCoefficientType(event.target.value as StandardDeviationType)
        }
      >
        <option value="population">Desvio padrão populacional</option>
        <option value="sample">Desvio padrão amostral</option>
      </Select>

      {error ? <ErrorMessage message={error} /> : null}

      <Button type="submit" variant="primary">
        Calcular estatísticas
      </Button>
    </form>
  );
}
