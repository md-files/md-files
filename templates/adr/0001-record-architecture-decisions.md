# 1. Record architecture decisions

- **Status:** Accepted
- **Date:** 2026-12-01
- **Deciders:** Alex Doe, Sam Rivera

## Context

We make important technical decisions in chats and meetings, and the reasons get lost.
New contributors (and AI coding agents) can't tell why things are the way they are, so they
re-open settled questions or undo choices by accident.

## Decision

We will record every significant architecture decision as a short Markdown file in `docs/adr/`,
numbered in order (`0001-…`, `0002-…`), using the template in `docs/adr/template.md`.

A decision is "significant" if it is hard to reverse, affects several parts of the code, or
picks one technology over another.

## Consequences

- Anyone can read why a decision was made, years later.
- Decisions are reviewed in pull requests, like code.
- It takes a few minutes per decision.
- Old decisions are never edited: a new ADR supersedes them, and the old one's status says so.
