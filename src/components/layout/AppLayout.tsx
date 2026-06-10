import type { ReactNode } from "react";
import { NavigationTabs, type ActivePage } from "./NavigationTabs";

interface AppLayoutProps {
  activePage: ActivePage;
  children: ReactNode;
  onPageChange: (page: ActivePage) => void;
}

export function AppLayout({
  activePage,
  children,
  onPageChange,
}: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        <NavigationTabs activePage={activePage} onPageChange={onPageChange} />
        {children}
      </main>
    </div>
  );
}
