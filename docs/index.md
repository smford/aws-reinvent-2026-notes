---
layout: home
title: Home
titleTemplate: AWS re:Invent 2026 Engineering Notes

hero:
  name: AWS re:Invent 2026
  text: Field Notes & Takeaways
  tagline: Raw conference jottings distilled into structured SRE, Infrastructure as Code, and Cloud Architecture playbooks.
  image:
    src: /logo.svg
    alt: AWS re:Invent 2026 Notes
  actions:
    - theme: brand
      text: Browse All Sessions
      link: /sessions/
    - theme: alt
      text: Monday Notes
      link: /sessions/monday/
    - theme: alt
      text: Note Workflow
      link: /guide/workflow

features:
  - icon: 🧭
    title: Two-Stage Knowledge Pipeline
    details: Fast, unfiltered raw notes stay preserved in raw/, while published notes add structure, diagrams, verified references, and SRE takeaways.
  - icon: ⚡
    title: Instant Search & Tag Filtering
    details: Full-text local search and automatic day/topic filters let you jump straight to an architecture pattern, service launch, or lesson learned.
  - icon: 🧱
    title: Diagrams & Actionable Callouts
    details: Complex stacks, decision gates, and trade-offs are rendered as crisp Mermaid diagrams, comparison tables, and highlighted callouts.
  - icon: 🚀
    title: Zero-Friction Publishing
    details: Add a polished Markdown note under docs/sessions/<day>/, push to main, and GitHub Actions automatically rebuilds and deploys to GitHub Pages.
---

<section class="home-sessions-section">
  <h2>Published Session Notes</h2>
  <p class="home-sessions-subtitle">
    Filter by conference day or engineering topic. New sessions appear here automatically as they are added.
  </p>
  <SessionDirectory />
</section>
