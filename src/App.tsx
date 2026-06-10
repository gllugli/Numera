import { useState } from "react";
import { AppLayout } from "./components/layout/AppLayout";
import type { ActivePage } from "./components/layout/NavigationTabs";
import { CalculatorPage } from "./pages/CalculatorPage";
import { StatisticsPage } from "./pages/StatisticsPage";

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>("calculator");

  return (
    <AppLayout activePage={activePage} onPageChange={setActivePage}>
      {activePage === "calculator" ? <CalculatorPage /> : <StatisticsPage />}
    </AppLayout>
  );
}
