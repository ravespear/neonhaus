import {
  aiPriorities,
  brokerSegments,
  buildRisks,
  competitorSignals,
  launchGateItems,
  launchGateTargets,
  marketMetrics,
  mvpScopeItems,
  navItems,
  readinessMetrics,
  regulatoryChecklist,
} from "@/features/module-one/data/dashboard";

import { EditableBrokerSegmentsSection } from "./editable/editable-broker-segments-section";
import { EditableAiOpportunityMapSection } from "./editable/editable-ai-opportunity-map-section";
import { EditableLaunchGateSection } from "./editable/editable-launch-gate-section";
import { EditableMarketMapSection } from "./editable/editable-market-map-section";
import { EditableMvpScopeBoardSection } from "./editable/editable-mvp-scope-board-section";
import { EditableRegulatoryChecklistSection } from "./editable/editable-regulatory-checklist-section";
import { AppSidebar } from "./layout/app-sidebar";
import { DashboardHeader } from "./layout/dashboard-header";
import { LaunchGatePanel } from "./overview/launch-gate-panel";
import { MarketAndScopeSection } from "./overview/market-and-scope-section";
import { ProposalSnapshotSection } from "./overview/proposal-snapshot-section";
import { ReadinessOverview } from "./overview/readiness-overview";
import { RiskAndAiSection } from "./overview/risk-and-ai-section";

export function ModuleOneDashboard() {
  return (
    <div className="min-h-screen bg-[#f6f8fb] text-slate-950">
      <AppSidebar navItems={navItems} />
      <main className="lg:pl-72">
        <DashboardHeader />
        <ReadinessOverview metrics={readinessMetrics} />
        <ProposalSnapshotSection
          brokerSegments={brokerSegments}
          launchGateItems={launchGateItems}
          marketMetrics={marketMetrics}
          regulatoryItems={regulatoryChecklist}
        />
        <RiskAndAiSection aiPriorities={aiPriorities} risks={buildRisks} />
        <EditableMarketMapSection competitors={competitorSignals} />
        <EditableBrokerSegmentsSection segments={brokerSegments} />
        <EditableRegulatoryChecklistSection items={regulatoryChecklist} />
        <EditableAiOpportunityMapSection opportunities={aiPriorities} />
        <EditableMvpScopeBoardSection items={mvpScopeItems} />
        <EditableLaunchGateSection items={launchGateItems} />
        <MarketAndScopeSection competitors={competitorSignals} mvpItems={mvpScopeItems} />
        <LaunchGatePanel targets={launchGateTargets} />
      </main>
    </div>
  );
}
