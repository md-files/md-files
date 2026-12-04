# Coding conventions

<!--
  For Aider: load this file into every session with `aider --read CONVENTIONS.md`,
  or add `read: CONVENTIONS.md` to .aider.conf.yml.
  It's plain Markdown, so humans and other AI tools can use it too.
-->

## Stack

Next.js 15 (App Router), TypeScript strict, PostgreSQL with Drizzle ORM, Tailwind CSS, Vitest.

## Rules

- No `any`; use `unknown` and narrow it.
- Server-only code in `src/server/`; database access only through `src/server/db/queries/`.
- Reuse components from `src/components/ui/`.
- Small functions with clear names; return early instead of nesting.
- Every bug fix gets a test next to the code.
- Don't add dependencies without asking.

## Before you finish

```sh
npm run typecheck && npm test
```
