# NEXORA AI Dashboard

A standalone React + TypeScript + Vite dashboard foundation. This is a separate app under `dashboard/`; it does not replace the existing Cloudflare Worker in `src/`.

## Run locally

```bash
cd dashboard
npm install
npm run dev
```

## Current status

- Responsive SaaS workspace shell and navigation
- Overview metrics and pipeline visualization (sample/demo data)
- Recent leads table with search
- Add-lead interaction (in-memory demo only)
- AI activity panel (sample/demo data)

## Not connected yet

Authentication, Supabase persistence, real AI calls, tenant isolation, support inbox, and production analytics are not implemented yet. Do not enter real customer data into this prototype.

## Next milestone

Connect Supabase Auth and a tenant-scoped database schema, then replace demo data with authenticated API calls.
