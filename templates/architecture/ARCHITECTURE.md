# Architecture

A map of the codebase for new contributors and AI coding agents: what the main parts are, how they fit
together, and where to make common changes. It describes things that change rarely; details live in the code.

## Overview

Project Name turns input text into a validated result in three steps:

```
input ──► Lexer ──► Parser ──► Validator ──► result
          tokens    syntax tree   errors / value
```

## Code map

| Path | What lives here |
|---|---|
| `src/lexer/` | Splits input into tokens. No knowledge of grammar. |
| `src/parser/` | Builds a syntax tree from tokens. The only place grammar rules live. |
| `src/validator/` | Checks the tree and produces user-facing error messages. |
| `src/cli/` | The command-line interface. Thin: it only calls the public API. |
| `src/index.ts` | The public API. Everything exported here is a stable contract. |
| `test/` | Tests mirror `src/`. Fixtures live in `test/fixtures/`. |

## Key rules (invariants)

- **The lexer never throws:** bad input becomes an error token.
- **Only `src/index.ts` is public.** Anything else can change without a major version.
- **No I/O outside `src/cli/`,** so the library runs in browsers and edge runtimes.

## Where to make common changes

| To… | Change |
|---|---|
| Add a syntax rule | `src/parser/rules.ts`, plus a fixture in `test/fixtures/` |
| Improve an error message | `src/validator/messages.ts` |
| Add a CLI flag | `src/cli/args.ts` |

## Decisions

Important design decisions are recorded in [`docs/adr/`](docs/adr/), one file per decision.
