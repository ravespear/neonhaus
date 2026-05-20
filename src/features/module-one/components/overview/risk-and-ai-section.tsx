import { AlertTriangle, Sparkles } from "lucide-react";

import type { AiPriority, BuildRisk } from "@/features/module-one/data/dashboard";

type RiskAndAiSectionProps = {
  aiPriorities: AiPriority[];
  risks: BuildRisk[];
};

export function RiskAndAiSection({ aiPriorities, risks }: RiskAndAiSectionProps) {
  return (
    <section className="grid gap-5 px-5 pb-6 sm:px-8 xl:grid-cols-3">
      <div className="rounded-md border border-slate-200 bg-white p-5 xl:col-span-2">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold">Top build risks</h2>
            <p className="mt-1 text-sm text-slate-600">Risks that must shape the MVP scope.</p>
          </div>
          <AlertTriangle className="size-5 text-amber-600" />
        </div>
        <div className="mt-5 grid gap-3">
          {risks.map((risk) => (
            <div
              key={risk.title}
              className="grid gap-3 rounded-md border border-slate-200 p-4 sm:grid-cols-[120px_1fr]"
            >
              <span className="h-fit rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                {risk.tag}
              </span>
              <div>
                <p className="font-medium text-slate-950">{risk.title}</p>
                <p className="mt-1 text-sm leading-6 text-slate-600">{risk.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-md border border-slate-200 bg-white p-5">
        <div className="flex items-center gap-3">
          <Sparkles className="size-5 text-cyan-600" />
          <h2 className="text-base font-semibold">AI priority</h2>
        </div>
        <div className="mt-5 space-y-3">
          {aiPriorities.map((item) => (
            <div key={item.label} className="flex items-center justify-between gap-3">
              <p className="text-sm text-slate-700">{item.label}</p>
              <span
                className={`rounded-md px-2 py-1 text-xs font-medium ${
                  item.status === "Build now"
                    ? "bg-emerald-100 text-emerald-700"
                    : item.status === "Phase 1.5"
                      ? "bg-cyan-100 text-cyan-700"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {item.status}
              </span>
              <p className="col-span-full text-xs leading-5 text-slate-500">{item.reason}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
