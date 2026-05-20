# Supabase Setup

Module 1 is ready for Supabase, but this local workspace does not include project credentials.

## 1. Create Environment File

Copy `.env.example` to `.env.local` and fill in:

```text
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Optional later:

```text
NEXT_PUBLIC_POSTHOG_KEY=
OPENAI_API_KEY=
```

## 2. Create Tables

Open the Supabase SQL editor and run:

```text
supabase/schema.sql
```

This creates:

- `module_one_competitors`
- `module_one_broker_segments`
- `module_one_regulatory_items`
- `module_one_ai_opportunities`
- `module_one_mvp_scope_items`
- `module_one_launch_gate_items`

Row-level security is enabled. Authenticated users can manage Module 1 records.

## 3. Auth

The login screen is available at:

```text
/login
```

Live sign-in works once Supabase credentials are configured and users are created in Supabase Auth.

## 4. Current Persistence Behavior

Until Supabase credentials are connected, editable dashboard screens persist to browser local storage.
This keeps Module 1 usable for review and iteration without backend setup.
