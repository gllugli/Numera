import { useState } from "react";
import {
  calculateExpression,
  formatCalculatorResult,
} from "../../utils/calculator";
import { ErrorMessage } from "../ui/ErrorMessage";
import { CalculatorButton } from "./CalculatorButton";
import { CalculatorDisplay } from "./CalculatorDisplay";

const buttons = [
  ["C", "⌫", "%", "/"],
  ["7", "8", "9", "*"],
  ["4", "5", "6", "-"],
  ["1", "2", "3", "+"],
  ["0", ".", "(", ")"],
];

export function Calculator() {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  function appendValue(value: string) {
    setError("");
    setResult("");
    setExpression((currentExpression) => `${currentExpression}${value}`);
  }

  function clearExpression() {
    setError("");
    setExpression("");
    setResult("");
  }

  function removeLastCharacter() {
    setError("");
    setExpression((currentExpression) => currentExpression.slice(0, -1));
  }

  function resolveExpression() {
    try {
      const nextResult = calculateExpression(expression);
      const formattedResult = formatCalculatorResult(nextResult);

      setResult(formattedResult);
      setExpression(formattedResult);
      setError("");
    } catch (calculationError) {
      setError(
        calculationError instanceof Error
          ? calculationError.message
          : "Expressão inválida. Verifique o cálculo digitado.",
      );
    }
  }

  function handleButtonClick(value: string) {
    if (value === "C") {
      clearExpression();
      return;
    }

    if (value === "⌫") {
      removeLastCharacter();
      return;
    }

    appendValue(value);
  }

  function getButtonTone(value: string) {
    if (value === "C") {
      return "danger";
    }

    if (value === "⌫" || value === "%") {
      return "action";
    }

    if (["/", "*", "-", "+"].includes(value)) {
      return "operator";
    }

    return "number";
  }

  return (
    <section className="grid gap-4 rounded-lg border border-slate-200 bg-white p-4 shadow-soft sm:p-6">
      <CalculatorDisplay expression={expression} result={result} />

      {error ? <ErrorMessage message={error} /> : null}

      <div className="grid grid-cols-4 gap-3">
        {buttons.flat().map((value) => (
          <CalculatorButton
            key={value}
            tone={getButtonTone(value)}
            onClick={() => handleButtonClick(value)}
          >
            {value}
          </CalculatorButton>
        ))}

        <CalculatorButton
          className="col-span-4"
          tone="operator"
          onClick={resolveExpression}
        >
          =
        </CalculatorButton>
      </div>
    </section>
  );
}
