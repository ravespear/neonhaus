create extension if not exists pgcrypto;

create table if not exists module_one_competitors (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null default '',
  gap text not null default '',
  neonhaus_advantage text not null default '',
  threat_level text not null check (threat_level in ('Low', 'Medium', 'High')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists module_one_broker_segments (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  motivation text not null default '',
  trust_barrier text not null default '',
  fit_score integer not null check (fit_score >= 0 and fit_score <= 100),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists module_one_regulatory_items (
  id uuid primary key default gen_random_uuid(),
  area text not null,
  status text not null check (status in ('Needs Review', 'In Progress', 'Ready', 'Blocked')),
  risk text not null check (risk in ('Low', 'Medium', 'High')),
  decision text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists module_one_ai_opportunities (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  status text not null check (status in ('Build now', 'Phase 1.5', 'Later')),
  reason text not null default '',
  business_value text not null check (business_value in ('Low', 'Medium', 'High')),
  complexity text not null check (complexity in ('Low', 'Medium', 'High')),
  human_review boolean not null default true,
  data_needed text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists module_one_mvp_scope_items (
  id uuid primary key default gen_random_uuid(),
  feature text not null,
  category text not null check (category in ('Must Build', 'Should Build', 'Later', 'Avoid')),
  risk_addressed text not null check (
    risk_addressed in ('Adoption', 'Trust', 'Retention', 'Compliance', 'Revenue', 'Operations')
  ),
  complexity text not null check (complexity in ('Low', 'Medium', 'High')),
  rationale text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists module_one_launch_gate_items (
  id uuid primary key default gen_random_uuid(),
  item text not null,
  owner text not null default '',
  status text not null check (status in ('Not Started', 'In Progress', 'Ready')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger set_module_one_competitors_updated_at
before update on module_one_competitors
for each row execute function set_updated_at();

create trigger set_module_one_broker_segments_updated_at
before update on module_one_broker_segments
for each row execute function set_updated_at();

create trigger set_module_one_regulatory_items_updated_at
before update on module_one_regulatory_items
for each row execute function set_updated_at();

create trigger set_module_one_ai_opportunities_updated_at
before update on module_one_ai_opportunities
for each row execute function set_updated_at();

create trigger set_module_one_mvp_scope_items_updated_at
before update on module_one_mvp_scope_items
for each row execute function set_updated_at();

create trigger set_module_one_launch_gate_items_updated_at
before update on module_one_launch_gate_items
for each row execute function set_updated_at();

alter table module_one_competitors enable row level security;
alter table module_one_broker_segments enable row level security;
alter table module_one_regulatory_items enable row level security;
alter table module_one_ai_opportunities enable row level security;
alter table module_one_mvp_scope_items enable row level security;
alter table module_one_launch_gate_items enable row level security;

create policy "Authenticated users can manage competitors"
on module_one_competitors for all to authenticated using (true) with check (true);

create policy "Authenticated users can manage broker segments"
on module_one_broker_segments for all to authenticated using (true) with check (true);

create policy "Authenticated users can manage regulatory items"
on module_one_regulatory_items for all to authenticated using (true) with check (true);

create policy "Authenticated users can manage ai opportunities"
on module_one_ai_opportunities for all to authenticated using (true) with check (true);

create policy "Authenticated users can manage mvp scope items"
on module_one_mvp_scope_items for all to authenticated using (true) with check (true);

create policy "Authenticated users can manage launch gate items"
on module_one_launch_gate_items for all to authenticated using (true) with check (true);
