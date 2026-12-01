---
title: "Monday · Nov 30, 2026"
description: Overview and session notes from Day 1 of AWS re:Invent 2026.
---

# Monday · November 30, 2026

Day 1 centered heavily on **the intersection of AI coding agents and Infrastructure as Code (IaC)**—specifically how AWS is redesigning CDK, CloudFormation, and developer workflows so teams get the velocity benefits of AI without sacrificing reliability or security.

::: info Recurring Day 1 Theme
AI agents dramatically accelerate producing *what* to build, but introduce higher error rates and review pressure. The solution isn't slowing agents down indiscriminately—it's **faster feedback loops, safe defaults, local-first testing (CDK Blocks), automated guardrails, and clear human gates on irreversible ("one-way door") changes**.
:::

## Sessions Captured

<SessionDirectory day-filter="Monday" :show-filters="false" />

## Cross-Session Highlights

- **Benchmark before trusting:** Measure AI-generated IaC across *capability, token efficiency, quality, and iteration cycles* (e.g., via [`aws-bench`](https://github.com/aws-bench/aws-bench)).
- **Codify rules for agents:** Consolidate review checklists, security boundaries, feature-flag requirements, and repo conventions into `AGENTS.md` and reusable skills.
- **Shift-left with CDK Blocks & Express Mode:** Local implementations in **CDK Blocks** plus faster iteration via **CloudFormation Express Mode** tighten the build–test–fix loop where AI agents thrive.
- **Defense in depth at deploy time:** Combine **L2 safe defaults**, **Mixins (`.with()`)**, **Drift-Aware Change Sets**, **CloudFormation Guard/Hooks**, and **AWS Managed Safety Controls**.
