# GEMINI.md

<!--
  Gemini CLI loads GEMINI.md as context for every session in this repository.
  To share one file with your other AI tools instead, skip this file and add to .gemini/settings.json:
    { "context": { "fileName": ["AGENTS.md", "GEMINI.md"] } }
-->

## Project

Acme Widgets: a Next.js 15 + TypeScript web app for ordering widgets, with PostgreSQL (Drizzle ORM).
See ARCHITECTURE.md for the main parts.

## Commands

- Install: `npm install`
- Test: `npm test` (one file: `npx vitest run path/to/file.test.ts`)
- Type check: `npm run typecheck`
- Lint: `npm run lint -- --fix`

Run the type check and tests before finishing a task.

## Conventions

- TypeScript strict mode; no `any`.
- Server code only in `src/server/`; database access only through `src/server/db/queries/`.
- Reuse components from `src/components/ui/`.
- Every bug fix needs a test.

## Don't

- Don't edit generated migrations or commit `.env*` files.
- Don't add dependencies without asking.
