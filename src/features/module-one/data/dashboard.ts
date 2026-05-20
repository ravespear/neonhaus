import {
  Blocks,
  ClipboardCheck,
  LayoutDashboard,
  Map,
  ShieldCheck,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  label: string;
  icon: LucideIcon;
  active?: boolean;
};

export type ReadinessMetric = {
  label: string;
  value: string;
  tone: string;
};

export type BuildRisk = {
  title: string;
  detail: string;
  tag: string;
};

export type CompetitorSignal = {
  name: string;
  category: string;
  gap: string;
  neonHausAdvantage: string;
  threatLevel: "Low" | "Medium" | "High";
};

export type AiPriority = {
  status: "Build now" | "Phase 1.5" | "Later";
  label: string;
  reason: string;
  businessValue: "Low" | "Medium" | "High";
  complexity: "Low" | "Medium" | "High";
  humanReview: boolean;
  dataNeeded: string;
};

export type MarketMetric = {
  label: string;
  value: string;
  note: string;
};

export type BrokerSegment = {
  name: string;
  motivation: string;
  trustBarrier: string;
  fitScore: number;
};

export type RegulatoryItem = {
  area: string;
  status: "Needs Review" | "In Progress" | "Ready" | "Blocked";
  risk: "Low" | "Medium" | "High";
  decision: string;
};

export type LaunchGateItem = {
  item: string;
  owner: string;
  status: "Not Started" | "In Progress" | "Ready";
};

export type MvpScopeItem = {
  feature: string;
  category: "Must Build" | "Should Build" | "Later" | "Avoid";
  riskAddressed: "Adoption" | "Trust" | "Retention" | "Compliance" | "Revenue" | "Operations";
  complexity: "Low" | "Medium" | "High";
  rationale: string;
};

export const navItems: NavItem[] = [
  { label: "Overview", icon: LayoutDashboard, active: true },
  { label: "Market Map", icon: Map },
  { label: "Broker Segments", icon: Users },
  { label: "Regulatory", icon: ShieldCheck },
  { label: "AI Map", icon: Sparkles },
  { label: "MVP Scope", icon: Blocks },
  { label: "Launch Gate", icon: ClipboardCheck },
];

export const readinessMetrics: ReadinessMetric[] = [
  { label: "Product Clarity", value: "82%", tone: "text-emerald-700" },
  { label: "Compliance Readiness", value: "48%", tone: "text-amber-700" },
  { label: "AI Readiness", value: "63%", tone: "text-cyan-700" },
  { label: "Broker Acquisition", value: "56%", tone: "text-slate-700" },
];

export const buildRisks: BuildRisk[] = [
  {
    title: "Broker adoption signal is still thin",
    detail: "Validate the co-broking workflow with 5 founding brokers before build lock.",
    tag: "Adoption",
  },
  {
    title: "Compliance workflow needs owner review",
    detail: "PRC verification, referral handling, transaction records, and payment timing need decisions.",
    tag: "Compliance",
  },
  {
    title: "AI scope can expand too quickly",
    detail: "Keep launch AI limited to moderation assist and duplicate detection.",
    tag: "Scope",
  },
  {
    title: "The first deal is the proof point",
    detail: "The MVP should optimize for the first verified co-brokered deal, not broad consumer search.",
    tag: "Revenue",
  },
];

export const competitorSignals: CompetitorSignal[] = [
  {
    name: "Lamudi PH",
    category: "Consumer listing portal",
    gap: "No broker cooperation layer",
    neonHausAdvantage: "Broker-network first with verified co-broking terms.",
    threatLevel: "High",
  },
  {
    name: "Property24 PH",
    category: "Listing aggregator",
    gap: "No verified identity or commission infrastructure",
    neonHausAdvantage: "Structured, verified listings instead of classified ads.",
    threatLevel: "Medium",
  },
  {
    name: "RE/MAX / KW",
    category: "Franchise broker networks",
    gap: "Closed ecosystem and higher entry cost",
    neonHausAdvantage: "Open to all PRC-licensed professionals.",
    threatLevel: "Medium",
  },
  {
    name: "Facebook Groups",
    category: "Informal listing sharing",
    gap: "No verification, scam controls, or deal tracking",
    neonHausAdvantage: "Verified professional network with moderated listings.",
    threatLevel: "High",
  },
  {
    name: "PH MLS attempts",
    category: "Earlier MLS platforms",
    gap: "Limited adoption and weak mobile onboarding",
    neonHausAdvantage: "Mobile-first onboarding tied to co-broking ROI.",
    threatLevel: "Low",
  },
];

export const aiPriorities: AiPriority[] = [
  {
    status: "Build now",
    label: "AI-assisted PRC verification",
    reason: "Helps operators review license submissions faster while keeping human approval.",
    businessValue: "High",
    complexity: "Medium",
    humanReview: true,
    dataNeeded: "Broker profile, PRC license number, uploaded license evidence.",
  },
  {
    status: "Build now",
    label: "AI moderation queue",
    reason: "Protects trust by flagging incomplete, suspicious, or inconsistent listings.",
    businessValue: "High",
    complexity: "Medium",
    humanReview: true,
    dataNeeded: "Listing fields, uploaded documents, broker identity, property metadata.",
  },
  {
    status: "Build now",
    label: "Duplicate listing detection",
    reason: "Supports one-property, one-canonical-listing discipline.",
    businessValue: "High",
    complexity: "Medium",
    humanReview: true,
    dataNeeded: "Property address, title details, coordinates, seller/listing metadata.",
  },
  {
    status: "Phase 1.5",
    label: "Scam risk score",
    reason: "High trust value, but needs enough listing and document data to be reliable.",
    businessValue: "High",
    complexity: "High",
    humanReview: true,
    dataNeeded: "Historical moderation decisions, listing documents, anomaly signals.",
  },
  {
    status: "Later",
    label: "Fair value estimate",
    reason: "Strategic data product, but not required for the first co-brokered deal.",
    businessValue: "High",
    complexity: "High",
    humanReview: true,
    dataNeeded: "Verified comparables, listing prices, location history, transaction data.",
  },
  {
    status: "Later",
    label: "Agreement generator",
    reason: "Useful after co-broking terms and legal templates are validated.",
    businessValue: "Medium",
    complexity: "Medium",
    humanReview: true,
    dataNeeded: "Validated agreement template, parties, commission split, deal terms.",
  },
];

export const mvpScopeItems: MvpScopeItem[] = [
  {
    feature: "Broker signup",
    category: "Must Build",
    riskAddressed: "Adoption",
    complexity: "Low",
    rationale: "Founding brokers need a direct way to join the internal pilot.",
  },
  {
    feature: "PRC verification workflow",
    category: "Must Build",
    riskAddressed: "Trust",
    complexity: "Medium",
    rationale: "Verified professional identity is the core NeonHaus trust signal.",
  },
  {
    feature: "Verified listing submission",
    category: "Must Build",
    riskAddressed: "Trust",
    complexity: "Medium",
    rationale: "The first value loop requires clean listings from verified brokers.",
  },
  {
    feature: "Admin approval queue",
    category: "Must Build",
    riskAddressed: "Operations",
    complexity: "Medium",
    rationale: "Operators need a human review layer before AI decisions are trusted.",
  },
  {
    feature: "Co-broking terms",
    category: "Must Build",
    riskAddressed: "Revenue",
    complexity: "Medium",
    rationale: "Commission clarity makes cooperation economically rational.",
  },
  {
    feature: "Basic deal tracker",
    category: "Should Build",
    riskAddressed: "Retention",
    complexity: "Medium",
    rationale: "Deal progress tracking keeps brokers returning after listing discovery.",
  },
  {
    feature: "GCash / PayMaya reservation payments",
    category: "Later",
    riskAddressed: "Compliance",
    complexity: "High",
    rationale: "Payments add regulatory and operational weight; validate deal flow first.",
  },
  {
    feature: "Consumer property search",
    category: "Avoid",
    riskAddressed: "Adoption",
    complexity: "High",
    rationale: "NeonHaus must prove broker cooperation before becoming buyer-facing.",
  },
];

export const launchGateTargets = ["5 interviews", "20 brokers", "100 listings"];

export const marketMetrics: MarketMetric[] = [
  {
    label: "Licensed brokers",
    value: "27,000+",
    note: "PRC-licensed real estate brokers in the Philippines.",
  },
  {
    label: "Initial target",
    value: "20",
    note: "Founding brokers needed to seed trust and listings.",
  },
  {
    label: "Launch inventory",
    value: "100+",
    note: "Verified listings target before public broker activation.",
  },
  {
    label: "Build cost signal",
    value: "PHP 200K",
    note: "Proposal benchmark for validating break-even assumptions.",
  },
];

export const brokerSegments: BrokerSegment[] = [
  {
    name: "Established independent broker",
    motivation: "More co-brokered deal flow without joining a franchise.",
    trustBarrier: "Needs assurance that listings and counterparties are verified.",
    fitScore: 88,
  },
  {
    name: "REBAP chapter broker",
    motivation: "Professional network growth and chapter-level credibility.",
    trustBarrier: "Needs industry alignment and clear compliance posture.",
    fitScore: 82,
  },
  {
    name: "Developer-connected broker",
    motivation: "Better distribution for pre-selling units and partner inventory.",
    trustBarrier: "Needs clean listing ownership and lead handoff rules.",
    fitScore: 76,
  },
  {
    name: "Provincial broker",
    motivation: "Access to a wider trusted broker network beyond local circles.",
    trustBarrier: "Needs mobile-first, low-bandwidth workflows.",
    fitScore: 72,
  },
];

export const regulatoryChecklist: RegulatoryItem[] = [
  {
    area: "PRC license verification",
    status: "Needs Review",
    risk: "High",
    decision: "Confirm acceptable verification evidence and renewal handling.",
  },
  {
    area: "Referral fee handling",
    status: "Needs Review",
    risk: "Medium",
    decision: "Map referral tracking against existing PRC practice.",
  },
  {
    area: "Data privacy",
    status: "Needs Review",
    risk: "High",
    decision: "Define consent, retention, and access rules for broker and listing data.",
  },
  {
    area: "Subscription billing",
    status: "In Progress",
    risk: "Medium",
    decision: "Separate subscription flow from transaction/payment features at launch.",
  },
];

export const launchGateItems: LaunchGateItem[] = [
  {
    item: "5 founding broker workflow interviews completed",
    owner: "Founder",
    status: "Not Started",
  },
  {
    item: "PRC verification workflow approved",
    owner: "Compliance Reviewer",
    status: "Not Started",
  },
  {
    item: "MVP scope locked around first co-brokered deal",
    owner: "Product Lead",
    status: "In Progress",
  },
  {
    item: "Admin moderation workflow mapped",
    owner: "Operations",
    status: "In Progress",
  },
];
