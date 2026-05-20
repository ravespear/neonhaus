import { ArrowUpRight } from "lucide-react";

export function DashboardHeader() {
  return (
    <header className="border-b border-slate-200 bg-white px-5 py-4 sm:px-8">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-slate-900 px-2.5 py-1 text-xs font-medium text-white">
              Module 1
            </span>
            <span className="rounded-md border border-cyan-200 bg-cyan-50 px-2.5 py-1 text-xs font-medium text-cyan-800">
              Internal dashboard preview
            </span>
          </div>
          <h1 className="mt-3 text-2xl font-semibold tracking-normal text-slate-950 sm:text-3xl">
            Discovery & AI Readiness Dashboard
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
            A founder-grade control room for deciding what NeonHaus should build first,
            which broker segments to validate, and which AI features belong in the MVP.
          </p>
        </div>
        <button className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-slate-950 px-4 text-sm font-medium text-white">
          Review Launch Gate
          <ArrowUpRight className="size-4" />
        </button>
      </div>
    </header>
  );
}
