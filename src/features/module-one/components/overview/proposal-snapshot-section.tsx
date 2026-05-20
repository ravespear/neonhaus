import type {
  BrokerSegment,
  LaunchGateItem,
  MarketMetric,
  RegulatoryItem,
} from "@/features/module-one/data/dashboard";

type ProposalSnapshotSectionProps = {
  brokerSegments: BrokerSegment[];
  launchGateItems: LaunchGateItem[];
  marketMetrics: MarketMetric[];
  regulatoryItems: RegulatoryItem[];
};

function statusTone(status: string) {
  if (status === "Ready") {
    return "bg-emerald-100 text-emerald-700";
  }

  if (status === "Blocked") {
    return "bg-red-100 text-red-700";
  }

  if (status === "In Progress") {
    return "bg-cyan-100 text-cyan-700";
  }

  return "bg-amber-100 text-amber-800";
}

function riskTone(risk: string) {
  if (risk === "High") {
    return "text-red-700";
  }

  if (risk === "Medium") {
    return "text-amber-700";
  }

  return "text-emerald-700";
}

export function ProposalSnapshotSection({
  brokerSegments,
  launchGateItems,
  marketMetrics,
  regulatoryItems,
}: ProposalSnapshotSectionProps) {
  return (
    <section className="grid gap-5 px-5 pb-8 sm:px-8 xl:grid-cols-2">
      <div className="rounded-md border border-slate-200 bg-white p-5">
        <h2 className="text-base font-semibold">Proposal signals</h2>
        <p className="mt-1 text-sm text-slate-600">
          Seed data pulled from the NeonHaus proposal for Module 1 validation.
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {marketMetrics.map((metric) => (
            <div key={metric.label} className="rounded-md border border-slate-200 p-4">
              <p className="text-xs font-medium uppercase text-slate-500">{metric.label}</p>
              <p className="mt-2 text-2xl font-semibold text-slate-950">{metric.value}</p>
              <p className="mt-2 text-sm leading-5 text-slate-600">{metric.note}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-md border border-slate-200 bg-white p-5">
        <h2 className="text-base font-semibold">Founding broker fit</h2>
        <p className="mt-1 text-sm text-slate-600">
          First segments to validate before the broker marketplace build.
        </p>
        <div className="mt-5 space-y-3">
          {brokerSegments.map((segment) => (
            <div key={segment.name} className="rounded-md border border-slate-200 p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-medium text-slate-950">{segment.name}</p>
                  <p className="mt-1 text-sm leading-5 text-slate-600">{segment.motivation}</p>
                </div>
                <span className="rounded-md bg-slate-950 px-2 py-1 text-xs font-medium text-white">
                  {segment.fitScore}/100
                </span>
              </div>
              <p className="mt-3 text-xs leading-5 text-slate-500">
                Trust barrier: {segment.trustBarrier}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-md border border-slate-200 bg-white p-5">
        <h2 className="text-base font-semibold">Regulatory readiness seed</h2>
        <div className="mt-5 overflow-hidden rounded-md border border-slate-200">
          {regulatoryItems.map((item, index) => (
            <div
              key={item.area}
              className={`grid gap-3 p-4 text-sm ${
                index !== regulatoryItems.length - 1 ? "border-b border-slate-200" : ""
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-medium text-slate-950">{item.area}</p>
                <div className="flex items-center gap-2">
                  <span className={`rounded-md px-2 py-1 text-xs font-medium ${statusTone(item.status)}`}>
                    {item.status}
                  </span>
                  <span className={`text-xs font-semibold ${riskTone(item.risk)}`}>
                    {item.risk} risk
                  </span>
                </div>
              </div>
              <p className="leading-5 text-slate-600">{item.decision}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-md border border-slate-200 bg-white p-5">
        <h2 className="text-base font-semibold">Launch gate seed</h2>
        <div className="mt-5 space-y-3">
          {launchGateItems.map((item) => (
            <div
              key={item.item}
              className="grid gap-3 rounded-md border border-slate-200 p-4 sm:grid-cols-[1fr_120px_110px]"
            >
              <p className="text-sm font-medium text-slate-950">{item.item}</p>
              <p className="text-sm text-slate-600">{item.owner}</p>
              <span className={`h-fit rounded-md px-2 py-1 text-center text-xs font-medium ${statusTone(item.status)}`}>
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
