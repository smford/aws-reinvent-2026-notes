# AGENTS.md — Note Conversion & Publishing Rules

This repository captures live AWS re:Invent 2026 conference notes in `raw/` and publishes polished, structured engineering notes via VitePress under `docs/`.

## Directory Contract

- `raw/<day>.md` — **Source of truth.** Never overwrite or discard raw notes unless explicitly requested.
- `docs/sessions/<day>/index.md` — Day overview with cross-session themes and `<SessionDirectory day-filter="<Day>" :show-filters="false" />`.
- `docs/sessions/<day>/<slug>.md` — Individual polished session note.
- `docs/.vitepress/config.mts` — Auto-discovers sessions for the sidebar; no manual sidebar edits needed.

## Converting Raw Notes to Published Notes

When converting a raw file (e.g., `raw/tuesday.md`) into published session pages:

1. **Split one file per session** under `docs/sessions/<day>/<kebab-case-slug>.md`.
2. **Preserve every technical fact, metric, service name, and follow-up item** from the raw notes.
3. **Never fabricate claims or metrics.** Fix typos, normalize capitalization (e.g., `IAM`, `CloudFormation`, `AWS CDK`), and repair malformed URLs. Only add external context if verified and clearly framed.
4. **Required Frontmatter:**
   ```yaml
   ---
   title: "Full Session Title"
   shortTitle: "Concise Sidebar Title"
   day: Tuesday          # Monday | Tuesday | Wednesday | Thursday | Friday
   dayOrder: 2           # 1..5
   order: 1              # Order within the day
   date: "2026-12-01"    # YYYY-MM-DD
   track: "Topic Track"  # e.g., Infrastructure as Code, Security, Observability, AI/ML
   tags:
     - Tag One
     - Tag Two
   summary: "1–2 sentence summary for cards and session header."
   rawSource: raw/tuesday.md
   ---
   ```
5. **Recommended Page Structure:**
   - `# <Session Title>`
   - Context / Problem Statement
   - Structured Sections (`##`, `###`) with comparison tables, VitePress callouts (`::: tip`, `::: info`, `::: warning`), and Mermaid diagrams (`flowchart`, `sequenceDiagram`) where they genuinely clarify architecture or decision gates.
   - `## SRE & Engineering Takeaways` — actionable insights distilled for platform/SRE/dev teams.
   - `## References` — verified links mentioned in the talk.
6. **Verify Before Finishing:**
   - Run `npm run docs:build` and confirm zero broken links, zero Mermaid/Markdown build errors, and valid frontmatter.
