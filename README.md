<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/md-files/md-files/main/assets/logo-dark.svg">
  <img src="https://raw.githubusercontent.com/md-files/md-files/main/assets/logo.svg" alt="md-files logo" width="96" height="96">
</picture>

# md-files

### Every .md file your repo needs

What each file is for, where it goes, who reads it, and a ready-made template to download:<br>
README, CONTRIBUTING, SECURITY, CHANGELOG, and the new ones for AI coding tools like AGENTS.md and CLAUDE.md.

[![Templates](https://github.com/md-files/md-files/actions/workflows/check.yml/badge.svg)](https://github.com/md-files/md-files/actions/workflows/check.yml)
[![License: MIT-0](https://img.shields.io/badge/license-MIT--0-green.svg)](LICENSE)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-c026d3.svg)](CONTRIBUTING.md)

**30+ templates** · **every repo file** · **GitHub features** · **AI coding tools** · **copy and go**

[Which files?](#-which-files-does-my-repo-need) · [All files](#-every-file-at-a-glance) · [AI files](#-files-for-ai-coding-tools) · [Where files go](#-where-github-looks-for-files) · [FAQ](#-faq) · [Contribute](#-contributing)

⭐ **Star this repo** to keep it handy &nbsp;·&nbsp; 🧩 **[Add a template](CONTRIBUTING.md)** &nbsp;·&nbsp; 💖 **[Sponsor](#-sponsors)**

</div>

---

## 💡 What is md-files?

Every repository is expected to have a handful of standard files: a README, a license, contribution rules, a security policy, a changelog. Now AI coding tools add their own: `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, Copilot and Cursor rules.

Most people copy these from a random repo and hope for the best. **md-files** collects them in one place, with:

- ✅ **What each file is for** and who reads it: people, GitHub or AI tools
- 📍 **Where it goes**, and what GitHub does with it (tabs, buttons, checklists)
- ⬇️ **A clean, commented template** for each one, ready to download
- 💡 **Tips and common mistakes**

All templates use placeholders (`Project Name`, `your-org/your-repo`, `example.com`) and are free to copy without credit ([MIT-0](LICENSE)).

## 🧭 Which files does my repo need?

| Your project | Add these |
|---|---|
| **Any repository** | [README.md](#readmemd) · [LICENSE](#license) |
| **Open source, accepting contributions** | + [CONTRIBUTING.md](#contributingmd) · [CODE_OF_CONDUCT.md](#code_of_conductmd) · [SECURITY.md](#securitymd) · [issue and PR templates](#issue-forms-and-pull-request-template) |
| **Has users who need help** | + [SUPPORT.md](#supportmd) · [CHANGELOG.md](#changelogmd) |
| **Growing, several maintainers** | + [MAINTAINERS.md](#maintainersmd) · [GOVERNANCE.md](#governancemd) · [CODEOWNERS](#codeowners) · [ROADMAP.md](#roadmapmd) |
| **Complex codebase** | + [ARCHITECTURE.md](#architecturemd) · [decision records](#architecture-decision-records-adr) · [UPGRADING.md](#upgradingmd) |
| **Accepts donations** | + [FUNDING.yml](#fundingyml) |
| **Used in research** | + [CITATION.cff](#citationcff) |
| **Has a user interface** | + [ACCESSIBILITY.md](#accessibilitymd) |
| **Uses AI coding tools** | + [AGENTS.md](#what-to-put-in-agentsmd), plus a tool file only when you need tool-specific notes |

**Shortcut:** GitHub's **Insights → Community standards** page shows which of these files your repo has, and adds a checkmark for each.

## 📋 Every file at a glance

| File | What it's for | Where it goes | Template |
|---|---|---|---|
| `README.md` | The front page: what it is, how to use it | root, `.github/` or `docs/` | [Minimal](templates/readme/minimal/README.md) · [Library](templates/readme/library/README.md) · [App](templates/readme/app/README.md) |
| `LICENSE` | What others may do with your code | root | [Choose one ↓](#license) |
| `CONTRIBUTING.md` | How to contribute | root, `.github/` or `docs/` | [View](templates/contributing/CONTRIBUTING.md) · [⬇](https://raw.githubusercontent.com/md-files/md-files/main/templates/contributing/CONTRIBUTING.md) |
| `CODE_OF_CONDUCT.md` | Community rules | root, `.github/` or `docs/` | [View](templates/code-of-conduct/CODE_OF_CONDUCT.md) · [⬇](https://raw.githubusercontent.com/md-files/md-files/main/templates/code-of-conduct/CODE_OF_CONDUCT.md) |
| `SECURITY.md` | How to report vulnerabilities | root, `.github/` or `docs/` | [Small](templates/security/small/SECURITY.md) · [Company](templates/security/company/SECURITY.md) |
| `SUPPORT.md` | Where to get help | root, `.github/` or `docs/` | [View](templates/support/SUPPORT.md) · [⬇](https://raw.githubusercontent.com/md-files/md-files/main/templates/support/SUPPORT.md) |
| `ACCESSIBILITY.md` | Accessibility goals, known barriers, how to report one | root, `.github/` or `docs/` | [View](templates/accessibility/ACCESSIBILITY.md) · [⬇](https://raw.githubusercontent.com/md-files/md-files/main/templates/accessibility/ACCESSIBILITY.md) |
| `CHANGELOG.md` | What changed in each release | root | [View](templates/changelog/CHANGELOG.md) · [⬇](https://raw.githubusercontent.com/md-files/md-files/main/templates/changelog/CHANGELOG.md) |
| `ROADMAP.md` | What's planned | root | [View](templates/roadmap/ROADMAP.md) · [⬇](https://raw.githubusercontent.com/md-files/md-files/main/templates/roadmap/ROADMAP.md) |
| `GOVERNANCE.md` | Who decides, and how | root | [View](templates/governance/GOVERNANCE.md) · [⬇](https://raw.githubusercontent.com/md-files/md-files/main/templates/governance/GOVERNANCE.md) |
| `MAINTAINERS.md` | Who maintains the project | root | [View](templates/maintainers/MAINTAINERS.md) · [⬇](https://raw.githubusercontent.com/md-files/md-files/main/templates/maintainers/MAINTAINERS.md) |
| `ARCHITECTURE.md` | A map of the codebase | root or `docs/` | [View](templates/architecture/ARCHITECTURE.md) · [⬇](https://raw.githubusercontent.com/md-files/md-files/main/templates/architecture/ARCHITECTURE.md) |
| `UPGRADING.md` | How to move between major versions | root | [View](templates/upgrading/UPGRADING.md) · [⬇](https://raw.githubusercontent.com/md-files/md-files/main/templates/upgrading/UPGRADING.md) |
| `docs/adr/*.md` | Architecture decision records | `docs/adr/` | [Template](templates/adr/template.md) · [Example](templates/adr/0001-record-architecture-decisions.md) |
| Issue forms | Structured bug and feature reports | `.github/ISSUE_TEMPLATE/` | [Bug](templates/github/ISSUE_TEMPLATE/bug_report.yml) · [Feature](templates/github/ISSUE_TEMPLATE/feature_request.yml) · [Config](templates/github/ISSUE_TEMPLATE/config.yml) |
| `pull_request_template.md` | A checklist in every pull request | `.github/` | [View](templates/github/pull_request_template.md) · [⬇](https://raw.githubusercontent.com/md-files/md-files/main/templates/github/pull_request_template.md) |
| `VULNERABILITY_REPORT.yml` | The private vulnerability report form | `.github/` | [View](templates/github/VULNERABILITY_REPORT.yml) · [⬇](https://raw.githubusercontent.com/md-files/md-files/main/templates/github/VULNERABILITY_REPORT.yml) |
| `CODEOWNERS` | Who reviews which files | `.github/`, root or `docs/` | [View](templates/codeowners/CODEOWNERS) · [⬇](https://raw.githubusercontent.com/md-files/md-files/main/templates/codeowners/CODEOWNERS) |
| `FUNDING.yml` | The ❤️ Sponsor button | `.github/` | [View](templates/funding/FUNDING.yml) · [⬇](https://raw.githubusercontent.com/md-files/md-files/main/templates/funding/FUNDING.yml) |
| `CITATION.cff` | The "Cite this repository" button | root | [View](templates/citation/CITATION.cff) · [⬇](https://raw.githubusercontent.com/md-files/md-files/main/templates/citation/CITATION.cff) |
| `AGENTS.md` | Instructions for every AI coding agent | root (and subfolders) | [View](templates/ai/agents/AGENTS.md) · [⬇](https://raw.githubusercontent.com/md-files/md-files/main/templates/ai/agents/AGENTS.md) |
| `CLAUDE.md` | Claude Code | root | [View](templates/ai/claude/CLAUDE.md) · [⬇](https://raw.githubusercontent.com/md-files/md-files/main/templates/ai/claude/CLAUDE.md) |
| `GEMINI.md` | Gemini CLI | root | [View](templates/ai/gemini/GEMINI.md) · [⬇](https://raw.githubusercontent.com/md-files/md-files/main/templates/ai/gemini/GEMINI.md) |
| `copilot-instructions.md` | GitHub Copilot | `.github/` | [View](templates/ai/copilot/copilot-instructions.md) · [Per-path rules](templates/ai/copilot/typescript.instructions.md) |
| `*.mdc` rules | Cursor | `.cursor/rules/` | [View](templates/ai/cursor/project.mdc) · [⬇](https://raw.githubusercontent.com/md-files/md-files/main/templates/ai/cursor/project.mdc) |
| `CONVENTIONS.md` | Aider | root | [View](templates/ai/aider/CONVENTIONS.md) · [⬇](https://raw.githubusercontent.com/md-files/md-files/main/templates/ai/aider/CONVENTIONS.md) |
| `SKILL.md` | An Agent Skill: one repeatable task | `.claude/skills/<name>/` | [View](templates/ai/skill/release-notes/SKILL.md) · [⬇](https://raw.githubusercontent.com/md-files/md-files/main/templates/ai/skill/release-notes/SKILL.md) |

**Download from the command line**, straight into the right place:

```sh
curl -o CONTRIBUTING.md https://raw.githubusercontent.com/md-files/md-files/main/templates/contributing/CONTRIBUTING.md
mkdir -p .github/ISSUE_TEMPLATE
curl -o .github/ISSUE_TEMPLATE/bug_report.yml https://raw.githubusercontent.com/md-files/md-files/main/templates/github/ISSUE_TEMPLATE/bug_report.yml
```

---

## 📦 Files every repository needs

### `README.md`

The front page of your project and the first thing people read. It should answer, in this order: **what is it, why would I want it, how do I install it, how do I use it**, and where to get help.

| Template | For |
|---|---|
| [**Minimal**](templates/readme/minimal/README.md) | Small tools and scripts: install, usage, license |
| [**Library**](templates/readme/library/README.md) | Packages: badges, quick start, API table, FAQ |
| [**App**](templates/readme/app/README.md) | Apps and services: setup, configuration, common tasks, project structure |

💡 **Tips:** Put a working example in the first screen. Show, don't describe: one code block beats three paragraphs. Keep the full API in separate docs once it grows long.

### `LICENSE`

Without a license, nobody may legally use, copy or change your code, even if it's public. Pick one at [choosealicense.com](https://choosealicense.com) and add it with GitHub's **Add file → Create new file → `LICENSE` → Choose a license template**.

| If you want… | Choose |
|---|---|
| Anyone can do anything, just keep the notice | **MIT** |
| The same, plus an explicit patent grant | **Apache-2.0** |
| Changes to your code must stay open source | **GPL-3.0** (or **AGPL-3.0** for web services) |
| No conditions at all, not even credit | **MIT-0** or **Unlicense** |

💡 **Tips:** Use the exact license text, unchanged. Put it in a file called `LICENSE` in the root, so GitHub detects it and shows it in the sidebar.

### `CONTRIBUTING.md`

Tells people how to help: how to report bugs, set up the project, make a change and open a pull request. GitHub links to it when someone opens an issue or a pull request.

[**Template**](templates/contributing/CONTRIBUTING.md): ways to help, setup, the pull request workflow, coding style, the review process.

💡 **Tips:** Make the first contribution easy: point to `good first issue` labels. Say how long reviews usually take, so people don't think they're ignored.

### `CODE_OF_CONDUCT.md`

The rules for how people treat each other in your community, and how to report problems. Most projects adopt the [Contributor Covenant](https://www.contributor-covenant.org).

[**Template**](templates/code-of-conduct/CODE_OF_CONDUCT.md): adopts Contributor Covenant 2.1 by reference, with a short summary and a private reporting contact.

💡 **Tips:** The reporting contact must be **private** and actually read. A code of conduct nobody enforces is worse than none.

### `SECURITY.md`

How to report a vulnerability privately, instead of in a public issue. GitHub shows a **Security policy** link, and the **Report a vulnerability** button when you turn on private vulnerability reporting.

| Template | For |
|---|---|
| [**Small project**](templates/security/small/SECURITY.md) | How to report, what to include, what to expect |
| [**Company**](templates/security/company/SECURITY.md) | Supported versions, response times, safe harbor, scope |

💡 **Tips:** Turn on **private vulnerability reporting** in your repository's security settings, then link to it. For your website, also publish a [`security.txt`](https://github.com/security-txt/security.txt).

### `SUPPORT.md`

Where to go for help, so questions don't land in your bug tracker. GitHub links to it when people open issues.

[**Template**](templates/support/SUPPORT.md): a table of where to go for questions, bugs, ideas, security and paid support.

---

## 🌱 Files for growing projects

### `CHANGELOG.md`

What changed in each version, written for users, not a list of commits. The template follows [Keep a Changelog](https://keepachangelog.com) and [Semantic Versioning](https://semver.org).

[**Template**](templates/changelog/CHANGELOG.md): an `Unreleased` section, and the `Added`, `Changed`, `Deprecated`, `Removed`, `Fixed` and `Security` groups.

💡 **Tips:** Add the entry in the same pull request as the change. Put the newest version at the top, with a date.

### `ROADMAP.md`

Where the project is heading: Now, Next, Later, and what's not planned. It helps contributors pick meaningful work, and stops the same feature request being opened ten times.

[**Template**](templates/roadmap/ROADMAP.md)

### `GOVERNANCE.md`

Who makes decisions and how: roles, how disagreements are settled, how to become a maintainer. Important once more than one person has merge rights.

[**Template**](templates/governance/GOVERNANCE.md)

### `MAINTAINERS.md`

Who maintains the project, what they focus on, and how to reach them. Emeritus maintainers get thanked here too.

[**Template**](templates/maintainers/MAINTAINERS.md)

### `ARCHITECTURE.md`

A map of the codebase: the main parts, how they connect, the rules that must not be broken, and where to make common changes. **AI coding agents read it too**, which makes their changes fit your design.

[**Template**](templates/architecture/ARCHITECTURE.md)

💡 **Tips:** Describe things that rarely change. Leave details to the code, or the file goes stale.

### Architecture decision records (ADR)

One short file per important decision (`docs/adr/0001-…md`): the context, the options, the decision and its consequences. Years later, people can still see **why**.

[**Template**](templates/adr/template.md) · [**Example**](templates/adr/0001-record-architecture-decisions.md)

### `UPGRADING.md`

Step-by-step instructions for moving between major versions, with before and after code for each breaking change.

[**Template**](templates/upgrading/UPGRADING.md)

### `ACCESSIBILITY.md`

Your accessibility goals, the assistive technology you test with, known barriers with workarounds, and how to report a new barrier. GitHub shows an **Accessibility** tab when the file exists.

[**Template**](templates/accessibility/ACCESSIBILITY.md)

---

## 🐙 GitHub feature files

### Issue forms and pull request template

Issue forms turn "it doesn't work" into structured reports with versions, steps and logs. A pull request template adds a checklist to every pull request.

| Template | Save as |
|---|---|
| [Bug report](templates/github/ISSUE_TEMPLATE/bug_report.yml) | `.github/ISSUE_TEMPLATE/bug_report.yml` |
| [Feature request](templates/github/ISSUE_TEMPLATE/feature_request.yml) | `.github/ISSUE_TEMPLATE/feature_request.yml` |
| [Config](templates/github/ISSUE_TEMPLATE/config.yml): turns off blank issues and links to Discussions and security reporting | `.github/ISSUE_TEMPLATE/config.yml` |
| [Pull request template](templates/github/pull_request_template.md) | `.github/pull_request_template.md` |

### `VULNERABILITY_REPORT.yml`

Customizes the form for **private** vulnerability reports, for example to require a proof of concept and the affected version. It uses the same syntax as issue forms.

[**Template**](templates/github/VULNERABILITY_REPORT.yml) → `.github/VULNERABILITY_REPORT.yml`

### `CODEOWNERS`

Automatically requests reviews from the right people when matching files change. **The last matching pattern wins.**

[**Template**](templates/codeowners/CODEOWNERS) → `.github/CODEOWNERS`

### `FUNDING.yml`

Adds a **❤️ Sponsor** button to your repository, linking to GitHub Sponsors, Open Collective, Ko-fi, Buy Me a Coffee, Polar, Patreon, Liberapay or your own page.

[**Template**](templates/funding/FUNDING.yml) → `.github/FUNDING.yml`

### `CITATION.cff`

Adds a **Cite this repository** button with APA and BibTeX formats, for software used in research.

[**Template**](templates/citation/CITATION.cff) → `CITATION.cff` in the root

---

## 🤖 Files for AI coding tools

AI coding tools read instruction files from your repository: your commands, conventions and rules, so the AI writes code the way your team does.

### Which tool reads which file

| Tool | Reads | Template |
|---|---|---|
| **Most agents**: Codex, Jules, Cursor, Gemini CLI, Copilot's coding agent, Windsurf, Aider, Zed, Junie and [more](https://agents.md) | `AGENTS.md` | [AGENTS.md](templates/ai/agents/AGENTS.md) |
| **Claude Code** | `CLAUDE.md`; reads `AGENTS.md` when there's no `CLAUDE.md` | [CLAUDE.md](templates/ai/claude/CLAUDE.md) |
| **Gemini CLI** | `GEMINI.md`, or the files named in its `context.fileName` setting | [GEMINI.md](templates/ai/gemini/GEMINI.md) |
| **GitHub Copilot** | `.github/copilot-instructions.md`, `.github/instructions/*.instructions.md`, and `AGENTS.md` | [Repository-wide](templates/ai/copilot/copilot-instructions.md) · [Per path](templates/ai/copilot/typescript.instructions.md) |
| **Cursor** | `.cursor/rules/*.mdc`, and `AGENTS.md` | [project.mdc](templates/ai/cursor/project.mdc) |
| **Aider** | Any file you load with `--read`, usually `CONVENTIONS.md` | [CONVENTIONS.md](templates/ai/aider/CONVENTIONS.md) |
| **Agent Skills** (Claude Code and others) | `SKILL.md` in a skill folder, e.g. `.claude/skills/<name>/` | [SKILL.md](templates/ai/skill/release-notes/SKILL.md) |

All the templates describe the **same example project**, so you can compare how each tool's file is written.

### One file for every tool

Don't maintain five copies of the same rules. Write **`AGENTS.md`** once, and only add a tool's own file when you need tool-specific notes:

```
your-repo/
├── AGENTS.md          ← the real instructions, for every tool
├── CLAUDE.md          ← optional: "@AGENTS.md" plus Claude-only notes
└── .gemini/
    └── settings.json  ← optional: { "context": { "fileName": ["AGENTS.md"] } }
```

- **Claude Code** reads `AGENTS.md` by itself when you have no `CLAUDE.md`. If you need Claude-only notes, create a `CLAUDE.md` whose first line is `@AGENTS.md` (an import), then add your notes below.
- **Gemini CLI** can be pointed at `AGENTS.md` with the `context.fileName` setting.
- **Copilot** and **Cursor** read `AGENTS.md` alongside their own files.

### What to put in AGENTS.md

| Section | Example |
|---|---|
| Project overview | Stack, main parts, a link to ARCHITECTURE.md |
| Setup and commands | Install, dev server, test one file, type check, lint |
| Code style | Naming, patterns to use, components to reuse |
| Testing | Where tests go, what needs a test |
| Pull requests | Title format, changelog rule |
| Don't | Generated files, secrets, new dependencies |

💡 **Tips:**
- **Be specific and short.** "Run `npm run typecheck && npm test` before finishing" beats "make sure the code works".
- **Write commands the AI can run**, including how to test a single file.
- **Say what not to do:** generated files, secrets, new dependencies.
- **Put an `AGENTS.md` in subfolders** of a monorepo: the closest one wins.
- **Keep it updated** when your commands change, or the AI follows outdated instructions.

### `SKILL.md`: teach a repeatable task

An Agent Skill is a folder with a `SKILL.md`: front matter with a `name` and a `description` (what it does **and when to use it**), then the steps. The agent loads it only when the task comes up, so skills can be detailed without filling every conversation.

[**Example: a release notes skill**](templates/ai/skill/release-notes/SKILL.md) → `.claude/skills/release-notes/SKILL.md`

---

## 📍 Where GitHub looks for files

| File | GitHub looks in | What GitHub does with it |
|---|---|---|
| `README.md` | `.github/`, root, `docs/` | Shows it on the repository page |
| `LICENSE` | root | Shows the license in the sidebar |
| `CONTRIBUTING.md` | `.github/`, root, `docs/` | Links to it on new issues and pull requests |
| `CODE_OF_CONDUCT.md` | `.github/`, root, `docs/` | Shows a "Code of conduct" link |
| `SECURITY.md` | `.github/`, root, `docs/` | Adds a "Security policy" link in the Security tab |
| `SUPPORT.md` | `.github/`, root, `docs/` | Links to it on new issues |
| `ACCESSIBILITY.md` | `.github/`, root, `docs/` | Adds an "Accessibility" tab |
| `CODEOWNERS` | `.github/`, root, `docs/` | Requests reviews automatically |
| `FUNDING.yml` | `.github/` | Shows the Sponsor button |
| Issue forms, `config.yml` | `.github/ISSUE_TEMPLATE/` | Shows the "New issue" chooser |
| `pull_request_template.md` | `.github/`, root, `docs/` | Pre-fills new pull requests |
| `VULNERABILITY_REPORT.yml` | `.github/` | Customizes private vulnerability reports |
| `CITATION.cff` | root | Shows "Cite this repository" |

### Set defaults for every repository at once

Create a repository called **`.github`** in your organization (or personal account). GitHub uses its `CODE_OF_CONDUCT.md`, `CONTRIBUTING.md`, `SECURITY.md`, `SUPPORT.md`, `ACCESSIBILITY.md`, `FUNDING.yml`, issue and pull request templates and `VULNERABILITY_REPORT.yml` for **every repository that doesn't have its own**. A `profile/README.md` there becomes your organization's public profile page.

`LICENSE` is the exception: every repository needs its own.

---

## ❓ FAQ

<details>
<summary><b>Do I really need all of these?</b></summary>

No. Every repository needs a README and a license. Add the rest as your project grows: see [Which files does my repo need?](#-which-files-does-my-repo-need)
</details>

<details>
<summary><b>Root, .github/ or docs/?</b></summary>

GitHub finds most files in any of the three. Use the **root** for files people should notice (README, LICENSE, CHANGELOG, CONTRIBUTING) and **`.github/`** for GitHub machinery (templates, CODEOWNERS, FUNDING.yml) to keep the root tidy.
</details>

<details>
<summary><b>Why are the file names in CAPITALS?</b></summary>

It's a long-standing convention that makes important files stand out and sort to the top of directory listings. GitHub accepts any case, but CAPITALS are what everyone expects.
</details>

<details>
<summary><b>AGENTS.md or CLAUDE.md?</b></summary>

Start with `AGENTS.md`: most tools read it, including Claude Code when there's no `CLAUDE.md`. Add `CLAUDE.md` (with `@AGENTS.md` as its first line) only if you need Claude-specific notes. See [One file for every tool](#one-file-for-every-tool).
</details>

<details>
<summary><b>Will AI tools read my README too?</b></summary>

Often, yes, but a README is written for users. `AGENTS.md` is for the details an AI needs and a user doesn't: exact commands, conventions and things to avoid.
</details>

<details>
<summary><b>Can I use these templates in commercial and private projects?</b></summary>

Yes. Everything here is [MIT-0](LICENSE): copy, change and use it anywhere, with no credit needed.
</details>

## 📚 References

| Resource | What it covers |
|---|---|
| [GitHub: community health files](https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/creating-a-default-community-health-file) | Every file GitHub recognizes, and organization-wide defaults |
| [GitHub: about READMEs](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes) | Where READMEs go and how they're shown |
| [GitHub: issue forms syntax](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-issue-forms) | Every field type for issue forms |
| [GitHub: about code owners](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners) | CODEOWNERS syntax |
| [GitHub: citation files](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-citation-files) | CITATION.cff |
| [choosealicense.com](https://choosealicense.com) | Picking a license |
| [Contributor Covenant](https://www.contributor-covenant.org) | The most used code of conduct |
| [Keep a Changelog](https://keepachangelog.com) · [Semantic Versioning](https://semver.org) | Changelog format and version numbers |
| [agents.md](https://agents.md) | The AGENTS.md format and the tools that read it |
| [Claude Code: memory and CLAUDE.md](https://code.claude.com/docs/en/memory) | CLAUDE.md, imports and AGENTS.md support |
| [Claude Code: skills](https://code.claude.com/docs/en/skills) | SKILL.md |
| [GitHub Copilot: custom instructions](https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions) | copilot-instructions.md and .instructions.md |
| [Aider: conventions](https://aider.chat/docs/usage/conventions.html) | Loading CONVENTIONS.md |

## 🤝 Contributing

Missing a file, or know a better way to write one? Contributions are very welcome:

- **Add a template** for a file that isn't here yet, or a new variant (a README for a CLI, a SECURITY.md for a hardware project…).
- **Improve a template:** clearer wording, a better example, an outdated detail.
- **Add a tool** to the AI section when it starts reading a new file.
- **Translate** the README.

See [CONTRIBUTING.md](CONTRIBUTING.md). Every template is checked automatically, so you'll know right away if something's off.

### Contributors

<a href="https://github.com/md-files/md-files/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=md-files/md-files" alt="Contributors" />
</a>

## 💖 Sponsors

md-files is free and always will be. It's part of the [AI Bots DB](https://aibotsdb.com) family, and sponsorships support all of its projects.

| | Who | You get |
|---|---|---|
| ☕ **Individuals** | Any amount, monthly or one-time | Our thanks, a sponsor badge on your GitHub profile, and your name in this README |
| 🚀 **Companies** | Dev-tool and AI companies, teams that ship open source | Your logo in this README and on [aibotsdb.com](https://aibotsdb.com), with a link to your website |
| 🏛️ **Founding sponsors** | The first companies to back the project | A large logo at the top of this README and the website, and a say in the roadmap |

**[Become a sponsor →](https://aibotsdb.com/sponsors)**

## 🧩 The family

| Project | Job |
|---|---|
| **md-files** | Every `.md` file your **repository** needs |
| [humans.txt](https://github.com/humnstxt/humans.txt) | **Credit** the people who built your site |
| [security.txt](https://github.com/security-txt/security.txt) | Let researchers **report** vulnerabilities in your site |
| [robots-dot-txt](https://github.com/robots-dot-txt/robots.txt) | Tell crawlers what they may **visit** |
| [llms-dot-txt](https://github.com/llms-dot-txt/llms-txt) | Tell AI assistants what to **read** |
| [webmanifest](https://github.com/web-manifest/webmanifest) | Make your site **installable** as an app |
| [AI Bots DB](https://github.com/ai-bots-db/ai-bots-db) | Know **which** AI bots visit your site |

## License

[MIT No Attribution](LICENSE): copy the templates into any project, commercial or not, with no credit needed.
