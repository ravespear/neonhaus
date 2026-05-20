import { CheckCircle2 } from "lucide-react";

import type { CompetitorSignal, MvpScopeItem } from "@/features/module-one/data/dashboard";

type MarketAndScopeSectionProps = {
  competitors: CompetitorSignal[];
  mvpItems: MvpScopeItem[];
};

export function MarketAndScopeSection({
  competitors,
  mvpItems,
}: MarketAndScopeSectionProps) {
  return (
    <section className="grid gap-5 px-5 pb-8 sm:px-8 xl:grid-cols-2">
      <div className="rounded-md border border-slate-200 bg-white p-5">
        <h2 className="text-base font-semibold">Market gap map</h2>
        <div className="mt-5 overflow-hidden rounded-md border border-slate-200">
          {competitors.map((competitor, index) => (
            <div
              key={competitor.name}
              className={`grid gap-3 p-4 text-sm xl:grid-cols-[120px_1fr_1.2fr_96px] ${
                index !== competitors.length - 1 ? "border-b border-slate-200" : ""
              }`}
            >
              <p className="font-medium text-slate-950">{competitor.name}</p>
              <p className="text-slate-600">{competitor.category}</p>
              <div>
                <p className="text-slate-600">{competitor.gap}</p>
                <p className="mt-1 text-xs leading-5 text-cyan-700">
                  {competitor.neonHausAdvantage}
                </p>
              </div>
              <span className="h-fit rounded-md bg-slate-100 px-2 py-1 text-center text-xs font-medium text-slate-700">
                {competitor.threatLevel}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-md border border-slate-200 bg-white p-5">
        <h2 className="text-base font-semibold">MVP scope lock</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {mvpItems
            .filter((item) => item.category === "Must Build" || item.category === "Should Build")
            .map((item) => (
            <div
              key={item.feature}
              className="flex items-center gap-3 rounded-md border border-slate-200 p-3"
            >
              <CheckCircle2 className="size-4 text-emerald-600" />
              <span className="text-sm font-medium text-slate-700">{item.feature}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
