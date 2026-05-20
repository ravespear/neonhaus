import { Gauge, Network } from "lucide-react";

import type { ReadinessMetric } from "@/features/module-one/data/dashboard";

type ReadinessOverviewProps = {
  metrics: ReadinessMetric[];
};

export function ReadinessOverview({ metrics }: ReadinessOverviewProps) {
  return (
    <section className="grid gap-5 px-5 py-6 sm:px-8 xl:grid-cols-[1.4fr_0.8fr]">
      <div className="rounded-md border border-slate-200 bg-white p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-slate-500">Overall readiness</p>
            <div className="mt-2 flex items-end gap-3">
              <span className="text-5xl font-semibold tracking-normal text-slate-950">
                62%
              </span>
              <span className="mb-2 rounded-md bg-amber-100 px-2 py-1 text-xs font-medium text-amber-800">
                Needs validation
              </span>
            </div>
          </div>
          <Gauge className="size-8 text-cyan-600" />
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map((item) => (
            <div key={item.label} className="rounded-md border border-slate-200 p-4">
              <p className="text-xs font-medium text-slate-500">{item.label}</p>
              <p className={`mt-3 text-2xl font-semibold ${item.tone}`}>
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-md border border-slate-200 bg-white p-5">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-md bg-emerald-100 text-emerald-700">
            <Network className="size-5" />
          </div>
          <div>
            <p className="font-semibold">First milestone</p>
            <p className="text-sm text-slate-600">20 founding brokers, 100 listings</p>
          </div>
        </div>
        <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
          <div className="h-full w-[35%] rounded-full bg-cyan-400" />
        </div>
        <p className="mt-4 text-sm leading-6 text-slate-600">
          The product should stay focused until broker recruitment, listing submission,
          and co-broking terms are validated with real users.
        </p>
      </div>
    </section>
  );
}
