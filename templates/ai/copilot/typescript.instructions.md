---
applyTo: "**/*.ts,**/*.tsx"
---

<!--
  Save as .github/instructions/typescript.instructions.md
  Copilot adds these rules only when it works on files matching "applyTo".
-->

- Export types with `export type`, not `export interface`, unless the type is extended elsewhere.
- Prefer `function` declarations for top-level functions and arrow functions for callbacks.
- Validate external input (request bodies, query strings, environment variables) with Zod schemas from `src/lib/schemas/`.
- Return early instead of nesting `if` blocks.
- Handle errors with the `Result` helpers in `src/lib/result.ts`; don't throw for expected failures.
