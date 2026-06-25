"use client";
import { useState } from "react";
import AnalyticsTracker from "./components/AnalyticsTracker";
import Calculator from "./components/Calculator";
import { BarChart2, Calculator as CalcIcon } from "lucide-react";

type Tab = "analytics" | "calculator";

export default function Home() {
  const [tab, setTab] = useState<Tab>("analytics");

  return (
    <div className="min-h-dvh flex flex-col w-full max-w-screen-2xl mx-auto px-4 sm:px-6">
      <header className="sticky top-0 z-10 bg-[var(--bg)] border-b border-[var(--border)] px-4 pt-4 pb-0 sm:px-0">
        <div className="flex items-baseline gap-2 mb-4">
          <h1 className="text-xl font-bold ig-text">InstaAnalytics</h1>
          <span className="text-xs text-[var(--muted)]">by Sanju</span>
        </div>
        <div className="flex gap-1">
          {([
            { id: "analytics" as Tab, label: "Analytics", Icon: BarChart2 },
            { id: "calculator" as Tab, label: "Calculator", Icon: CalcIcon },
          ]).map(({ id, label, Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-semibold border-b-2 transition-all
                ${tab === id
                  ? "border-[var(--ig-pink)] ig-text"
                  : "border-transparent text-[var(--muted)] hover:text-white"}`}
            >
              <Icon size={16} />
              {label}
            </button>
          ))}
        </div>
      </header>
      <main className="flex-1 px-4 py-5">
        {tab === "analytics" ? <AnalyticsTracker /> : <Calculator />}
      </main>
      <footer className="text-center py-4 text-xs text-[var(--muted)] border-t border-[var(--border)]">
        Built for tracking Instagram celebrity stats
      </footer>
    </div>
  );
}
