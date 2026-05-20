# NeonHaus Module 1

NeonHaus Discovery & AI Readiness Dashboard.

This is the internal Module 1 workspace for validating the NeonHaus MLS product direction before building the full broker marketplace.

## Current Deployment Mode

This project can be deployed online as a UI-only review app.

In this mode:

- The dashboard is public to whoever has the URL.
- Editable sections save to the browser's local storage.
- Edits are not shared across users or devices.
- Supabase login and database sync are scaffolded but not required.

## Local Development

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

Login scaffold:

```text
http://localhost:3000/login
```

## Production Check

Before deploying:

```bash
npm run lint
npm run build
```

## Deploy To Vercel

1. Push this project to GitHub.
2. Go to Vercel.
3. Choose **Add New Project**.
4. Import the GitHub repository.
5. Keep the default framework as **Next.js**.
6. Use the default build command:

```bash
npm run build
```

7. Deploy.

No environment variables are required for the UI-only version.

## Optional Supabase Setup

For database persistence and login, read:

```text
SUPABASE_SETUP.md
```

The schema is available at:

```text
supabase/schema.sql
```

## Project Structure

```text
src/app
  Next.js routes

src/features/module-one
  Module 1 dashboard feature

src/features/auth
  Login scaffold

src/components/ui
  Shared UI primitives

src/lib
  Shared utilities and Supabase client helpers

supabase
  Database schema
```

## Important Note

For a shareable client preview, deploy the UI-only version first. Connect Supabase later when the workflow and dashboard structure are approved.
