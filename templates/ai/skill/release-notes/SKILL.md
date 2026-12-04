---
name: release-notes
description: Writes release notes for a new version from merged pull requests and CHANGELOG.md. Use when the user asks to prepare, draft or write release notes or a release announcement.
---

<!--
  An Agent Skill: a folder with a SKILL.md that teaches an AI agent one repeatable task.
  For Claude Code, save as .claude/skills/release-notes/SKILL.md (the folder name matches "name").
  The agent reads "description" to decide when to use the skill, so say what it does AND when to use it.
  Scripts, templates or reference files can sit next to SKILL.md in the same folder.
-->

# Release notes

## Steps

1. Find the previous release tag: `git describe --tags --abbrev=0`.
2. List merged pull requests since that tag: `git log <tag>..HEAD --merges --oneline`.
3. Read the "Unreleased" section of `CHANGELOG.md`.
4. Write the notes in the format below. Use plain language for users, not commit messages.
5. Show the draft to the user before publishing anything.

## Format

```md
## What's new in vX.Y.Z

One or two sentences about the most important change.

### ✨ New
- …

### 🐛 Fixed
- …

### ⚠️ Breaking changes
- What changed, and exactly what users must do. Link to UPGRADING.md.

Thanks to everyone who contributed: @names
```

## Rules

- Lead with what users get, not how it was built.
- Every breaking change says what to do about it.
- Credit contributors by their GitHub username.
- Never publish a release or push a tag without the user's confirmation.
