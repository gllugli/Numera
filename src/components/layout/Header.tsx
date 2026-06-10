export function Header() {
  return (
    <header className="space-y-3">
      <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">
        Numera
      </p>
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-slate-950 sm:text-4xl">
          Calculadora web para contas rápidas e estatísticas.
        </h1>
        <p className="max-w-2xl text-base leading-7 text-slate-600">
          Faça cálculos comuns e analise sequências numéricas direto no
          navegador, com resultados claros e validação de entrada.
        </p>
      </div>
    </header>
  );
}
