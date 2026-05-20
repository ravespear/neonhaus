# Module One Structure

This feature contains the NeonHaus Discovery & AI Readiness Dashboard.

## Folder Map

- `components/module-one-dashboard.tsx`
  - Top-level composition for the Module 1 page.
- `components/layout/`
  - Shell components such as the sidebar and dashboard header.
- `components/overview/`
  - Static/read-only dashboard sections that summarize readiness, proposal data, risks, market scope, and launch gate status.
- `components/editable/`
  - Editable screens for Market Map, Broker Segments, Regulatory Checklist, AI Opportunity Map, MVP Scope Board, and Launch Gate.
- `data/dashboard.ts`
  - Seed data and shared TypeScript types derived from the NeonHaus proposal.
- `hooks/use-persistent-collection.ts`
  - Browser-local persistence for editable collections while Supabase credentials are not configured.

## Current Data Flow

The app currently uses proposal-seeded local data:

```text
data/dashboard.ts
  -> module-one-dashboard.tsx
  -> overview and editable components
```

Editable sections use browser-local persistence through `localStorage`. Changes survive refreshes on the same machine. Supabase tables are defined in `supabase/schema.sql` for production persistence.

## Next Architecture Step

When Supabase is introduced, keep this feature structure and add:

- `services/` for database queries and mutations
- `schemas/` for validation types
- `hooks/` for feature-specific client data behavior

Avoid moving Module 1 logic back into `src/app`; routes should stay thin and import feature entrypoints.

## Completion Status

Module 1 now includes:

- Proposal-seeded dashboard overview
- Editable Market Map
- Editable Broker Segments
- Editable Regulatory Checklist
- Editable AI Opportunity Map
- Editable MVP Scope Board
- Editable Launch Gate
- Local browser persistence
- Supabase schema
- Supabase Auth login scaffold

Live Supabase sync and route protection require real project credentials in `.env.local`.
