<!--
  Save as .github/copilot-instructions.md
  GitHub Copilot adds this to every chat and coding-agent request in this repository.
  Keep it short: it is sent with every request.
-->

This repository is Acme Widgets, a Next.js 15 (App Router) + TypeScript web app with PostgreSQL and Drizzle ORM.

- Use TypeScript strict mode. Never use `any`; use `unknown` and narrow it.
- Put server-only code in `src/server/`. Never import it from client components.
- Access the database only through functions in `src/server/db/queries/`.
- Reuse UI components from `src/components/ui/` instead of creating new ones.
- Style with Tailwind CSS classes; don't add CSS files.
- Write tests with Vitest, next to the code (`thing.test.ts`). Every bug fix needs a test.
- Before finishing, run `npm run typecheck` and `npm test`.
- Don't add new dependencies without asking.
