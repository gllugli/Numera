export type ActivePage = "calculator" | "statistics";

interface NavigationTabsProps {
  activePage: ActivePage;
  onPageChange: (page: ActivePage) => void;
}

const tabs: Array<{ id: ActivePage; label: string }> = [
  { id: "calculator", label: "Calculadora" },
  { id: "statistics", label: "Estatística" },
];

export function NavigationTabs({
  activePage,
  onPageChange,
}: NavigationTabsProps) {
  return (
    <nav
      aria-label="Navegação principal"
      className="relative grid grid-cols-2 overflow-hidden rounded-lg border border-slate-200 bg-white p-1 shadow-soft"
    >
      <span
        className={`absolute bottom-1 top-1 w-[calc(50%-0.25rem)] rounded-md bg-teal-600 transition-transform duration-300 ease-out ${
          activePage === "calculator"
            ? "translate-x-0"
            : "translate-x-[calc(100%+0.5rem)]"
        }`}
        aria-hidden="true"
      />
      {tabs.map((tab) => {
        const isActive = activePage === tab.id;

        return (
          <button
            key={tab.id}
            className={`relative z-10 rounded-md px-4 py-3 text-sm font-semibold transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 ${
              isActive
                ? "text-white"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
            }`}
            type="button"
            aria-current={isActive ? "page" : undefined}
            onClick={() => onPageChange(tab.id)}
          >
            {tab.label}
          </button>
        );
      })}
    </nav>
  );
}
