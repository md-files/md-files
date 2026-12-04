# AGENTS.md

Instructions for AI coding agents working in this repository (Codex, Copilot, Cursor, Gemini CLI, Jules and others).
Humans: see README.md and CONTRIBUTING.md.

## Project overview

Acme Widgets is a web app for ordering widgets. Next.js 15 (App Router), TypeScript, PostgreSQL with Drizzle ORM,
Tailwind CSS. The main parts are described in ARCHITECTURE.md.

## Setup

```sh
npm install
cp .env.example .env.local     # needs DATABASE_URL
npm run db:migrate
```

## Commands

| Task | Command |
|---|---|
| Dev server | `npm run dev` |
| All tests | `npm test` |
| One test file | `npx vitest run path/to/file.test.ts` |
| Type check | `npm run typecheck` |
| Lint and format | `npm run lint -- --fix` |

Run `npm run typecheck && npm test` before saying a task is done.

## Code style

- TypeScript strict mode. No `any`; use `unknown` and narrow it.
- Server code lives in `src/server/`; never import it from client components.
- Use the existing `Button`, `Input` and `Dialog` components in `src/components/ui/` instead of new ones.
- Database access only through functions in `src/server/db/queries/`.
- Names: `camelCase` for functions and variables, `PascalCase` for components and types.

## Testing

- Every bug fix gets a test that fails without the fix.
- Unit tests sit next to the code: `thing.ts` → `thing.test.ts`.
- Don't mock the database in integration tests; they use the test database from `npm run db:test`.

## Pull requests

- Title format: `feat: …`, `fix: …`, `docs: …`, `refactor: …`.
- Keep changes focused; don't reformat unrelated files.
- Add a line to CHANGELOG.md under "Unreleased" for user-facing changes.

## Don't

- Don't edit `src/server/db/migrations/` by hand; generate migrations with `npm run db:generate`.
- Don't commit `.env*` files or print secrets in logs.
- Don't add dependencies without asking.
