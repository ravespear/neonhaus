import { BadgeCheck } from "lucide-react";

type LaunchGatePanelProps = {
  targets: string[];
};

export function LaunchGatePanel({ targets }: LaunchGatePanelProps) {
  return (
    <section className="px-5 pb-10 sm:px-8">
      <div className="rounded-md border border-slate-200 bg-[#09111f] p-5 text-white">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex items-center gap-2 text-cyan-200">
              <BadgeCheck className="size-5" />
              <p className="text-sm font-medium">Launch decision gate</p>
            </div>
            <h2 className="mt-3 text-xl font-semibold">
              Recommendation: validate before Module 2
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-300">
              Proceed after 5 broker workflow interviews, PRC verification decisions, and final MVP
              scope approval. The dashboard should make those decisions visible and trackable.
            </p>
          </div>
          <div className="grid gap-2 text-sm sm:grid-cols-3">
            {targets.map((item) => (
              <div
                key={item}
                className="rounded-md border border-white/10 bg-white/5 px-4 py-3 text-center"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
