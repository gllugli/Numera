import type { ButtonHTMLAttributes, ReactNode } from "react";

interface CalculatorButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  tone?: "number" | "operator" | "danger" | "action";
}

const toneClasses = {
  number: "bg-white text-slate-950 hover:bg-slate-100",
  operator: "bg-teal-600 text-white hover:bg-teal-700",
  danger: "bg-red-100 text-red-800 hover:bg-red-200",
  action: "bg-slate-200 text-slate-950 hover:bg-slate-300",
};

export function CalculatorButton({
  children,
  className = "",
  tone = "number",
  ...props
}: CalculatorButtonProps) {
  return (
    <button
      className={`flex h-14 items-center justify-center rounded-lg text-xl font-bold shadow-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 sm:h-16 ${toneClasses[tone]} ${className}`}
      type="button"
      {...props}
    >
      {children}
    </button>
  );
}
