# DevLog — Agent Instructions

## Conventions
- Next.js App Router (app/ directory)
- Server Components by default, 'use client' only when needed
- Tailwind CSS for styling (no CSS modules)
- Drizzle ORM for database queries
- Zod for validation

## Architecture
- app/page.tsx — Dashboard with recent entries
- app/entries/[id] — Individual entry view
- app/new — Create new entry
- lib/db.ts — Database connection and queries
- lib/ai.ts — AI-powered features (summaries, suggestions)
