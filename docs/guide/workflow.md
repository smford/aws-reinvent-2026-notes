---
title: Raw-to-Polished Note Workflow
description: How simple conference markdown jottings become structured, published GitHub Pages notes.
---

# Raw-to-Polished Note Workflow

This repository uses a **two-stage publishing pipeline** so you can capture fast, messy notes live during talks without worrying about formatting—and publish clean, structured engineering docs afterward.

```mermaid
flowchart LR
  R["1. Capture Live<br/>raw/tuesday.md"] --> P["2. Polish & Structure<br/>docs/sessions/tuesday/*.md"]
  P --> B["3. Local Preview<br/>npm run docs:dev"]
  B --> D["4. Push to main<br/>GitHub Actions -> Pages"]
```

## Stage 1: Capture Fast Raw Notes (`raw/`)

Drop quick, unfiltered Markdown notes into `raw/` (for example, `raw/tuesday.md`, `raw/wednesday.md`).

- Use `## Session Title` to separate multiple talks within a day file.
- Don't worry about typos, shorthand, or formatting while listening live.
- Raw files are preserved verbatim as the source of truth and linked from each published session header.

## Stage 2: Polish into Published Pages (`docs/sessions/<day>/`)

Convert each session from `raw/<day>.md` into its own polished Markdown page under `docs/sessions/<day>/<slug>.md`.

### Quick Scaffolding CLI

Use the built-in helper script to scaffold a new session file with the right frontmatter:

```bash
npm run new:session -- --day tuesday --slug agentic-observability --title "Agentic Observability at Scale" --track "Observability"
```

### Standard Frontmatter Schema

Every published session file uses this YAML frontmatter:

```yaml
---
title: "Full Session Title"
shortTitle: "Sidebar Title"
day: Tuesday
dayOrder: 2
order: 1
date: "2026-12-01"
track: Observability
level: 300               # optional
sessionCode: COP301      # optional
tags:
  - CloudWatch
  - SRE
summary: "One-to-two sentence executive summary shown on cards and the session header."
rawSource: raw/tuesday.md
---
```

### Automatic Navigation & Discovery

You do **not** need to edit `docs/.vitepress/config.mts` when adding sessions:

- **Sidebar:** Automatically discovers `docs/sessions/<day>/*.md` in conference day order (`monday` → `friday`), sorted by `order`.
- **Home & Sessions Directory:** Automatically renders filterable cards from frontmatter (`day`, `track`, `tags`, `summary`).
- **Search:** VitePress automatically indexes all published notes for instant `Cmd/Ctrl + K` full-text search.

## Converting Notes with an AI Assistant

See [`AGENTS.md`](https://github.com/smford/aws-reinvent-2026-notes/blob/main/AGENTS.md) in the repository root. It defines the exact conversion rules:

- Preserve every technical fact and metric from `raw/<day>.md`.
- Fix typos, normalize AWS service names, and verify links without inventing unstated claims.
- Add structured sections, Mermaid diagrams where helpful, VitePress callouts (`::: tip`, `::: info`, `::: warning`), and an **SRE & Engineering Takeaways** section.
