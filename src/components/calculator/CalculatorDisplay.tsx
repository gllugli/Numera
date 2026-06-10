interface CalculatorDisplayProps {
  expression: string;
  result: string;
}

function formatExpression(expression: string) {
  return expression
    .replaceAll("*", " × ")
    .replaceAll("/", " ÷ ")
    .replaceAll("+", " + ")
    .replaceAll("-", " - ")
    .replaceAll(/\s+/g, " ")
    .trim();
}

export function CalculatorDisplay({
  expression,
  result,
}: CalculatorDisplayProps) {
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-950 p-5 text-right shadow-soft">
      <div className="min-h-7 break-words text-base text-slate-300">
        {expression ? formatExpression(expression) : "0"}
      </div>
      <div className="mt-3 min-h-12 break-words text-4xl font-bold text-white">
        {result || "0"}
      </div>
    </div>
  );
}
