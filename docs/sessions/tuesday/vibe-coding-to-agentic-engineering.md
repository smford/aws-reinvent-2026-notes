---
title: "From Vibe Coding to Agentic Engineering at Scale"
shortTitle: "Agentic Engineering at Scale"
day: Tuesday
dayOrder: 2
order: 3
date: "2026-12-01"
track: Developer Velocity & AI Engineering
tags:
  - AI Agents
  - Agentic Engineering
  - Testing
  - Formal Verification
  - Code Quality
  - AppSec
  - Kiro
summary: "How engineering teams scale AI-generated software safely using multi-model voting reviewers, formal verification, an 8-layer test pyramid, weighted code scoring, and continuous adversarial security bots."
rawSource: raw/tuesday.md
---

# From Vibe Coding to Agentic Engineering at Scale

## The Core Challenge: Velocity Outpaces Controls

Using AI agents lets teams build dramatically faster, which brings an operational consequence: **shipping more means fixing more**.

::: warning The Real Bottleneck
The problem isn't the sheer volume of AI-generated code or pull requests—it's that **tests, controls, and guardrails haven't kept pace**. Scaling safely requires investing heavily in automated tests, verification policies, and security guardrails rather than trying to read every diff manually.
:::

---

## Five Pillars of Automated Agentic Engineering

### 1. Multi-Agent Automated Reviews (Voting Council)
Instead of a single reviewer bottleneck, PR readiness is evaluated by a panel of specialized automated reviewers that each cast a vote:

- **Code reviewers** — run **two different models** for independent perspectives
- **Design reviewer** — checks architectural alignment
- **First-principles reviewer** — asks *"Is this change even needed at all?"*
- **UX reviewer** — inspects rendered **screenshots**
- **Security reviewer** — checks for security issues

```mermaid
flowchart LR
  PR["Pull Request Opened"] --> Council["Automated Review Council<br/>2x Code Models · Design · First Principles · UX · Security"]
  Council --> Vote{"All Votes Pass<br/>PR Readiness?"}
  Vote -->|"Yes"| Merge["Merge PR"]
  Vote -->|"No"| Fix["Fix → Reply → Push"]
  Fix --> Council
```

### 2. Test Everything
> *"We can't read every change—we can test all of them."*

### 3. Build to Maintain
- Run a dedicated **maintenance agent loop** that continuously reviews the codebase and **actively deletes old/dead code**.
- Keep the codebase aligned with **product vision** so customers don't get lost in accumulated noise.

### 4. Verify Continuously
- Have agents continuously **drive the real application** and exercise it like a user.

### 5. Always-On Security & Adversarial Verification
- **Hourly:** automated scans against security guidance.
- **Daily:** automated **AppSec** agent scans.
- **Continuous:** an **always-on pentest bot** and **adversarial agents**.

---

## Multi-Dimensional Reviews & Formal Verification

Reviews span five verification dimensions: **architecture**, **functional**, **security**, **semantic**, and **formal verification**.

::: info What Formal Verification Means in Practice
Testing every single permutation of inputs and states is impossible in real systems. **Formal verification** focuses on explicitly defining the **important, inflexible, non-negotiable invariants and test classes** that *must* always pass.
:::

---

## The 8-Layer Verification & Test Suite

| # | Test Type | What It Verifies |
| :---: | :--- | :--- |
| **1** | **Unit** | Individual functions and modules. |
| **2** | **Integration** | Interfaces and the agent protocol. |
| **3** | **End-to-End (E2E)** | The real application, driven like an actual user. |
| **4** | **Visual** | Screenshots compared against the last approved baseline. |
| **5** | **Scenarios** | Complete end-to-end user journeys. |
| **6** | **Live Mode** | Launching the system and chatting against a real model. |
| **7** | **Performance** | Startup latency, memory consumption, and render speed. |
| **8** | **Fuzzing** | Feeding random/malformed inputs to uncover unexpected behavior. |

### Release Candidate Smoke Tests & Evals
- **Daily release candidate smoke tests:** Run **Kiro in headless mode** against the day's release candidate, stepping through realistic user scenarios.
- **Terminal-task evals:** Execute real terminal tasks, score outcomes quantitatively, and check for regressions.

---

## Quantitative Code Quality Scoring Rubric

Agent-authored code is continuously scored across 9 structural health signals (total weight = **100**):

| Metric | Weight |
| :--- | :---: |
| **Function complexity** | **20** |
| **Rule-breaking dependencies** | **15** |
| **Untyped TypeScript** | **15** |
| **Code crossing architectural layers** | **10** |
| **Dependency cycles** | **10** |
| **Duplicated code** | **10** |
| **Lines over file size limit** | **10** |
| **Oversized files** | **5** |
| **Broken imports** | **5** |
| **Total** | **100** |

---

## Risk-Gated Issue-to-PR Automation

Not every issue requires human authoring—route work based on risk classification:

```mermaid
flowchart LR
  Issue["Incoming Issue"] --> Triage["Agent Ingests &<br/>Assesses Risk"]
  Triage -->|"Low Risk"| Auto["Agent Implements Fix<br/>& Raises PR"]
  Triage -->|"Medium / High Risk"| Human["Escalate to<br/>Human Engineers"]
```

---

## SRE & Engineering Takeaways

::: tip Actionable Patterns to Adopt
1. **Invest in verification before chasing more code generation:** Your throughput ceiling is set by your test pyramid, policy checks, and automated review gates—not by how fast an LLM writes code.
2. **Use multi-model, multi-lens PR gates:** Pairing two distinct models for code review with specialized design, first-principles, UX (screenshot), and security reviewers catches blind spots a single prompt misses.
3. **Automate entropy reduction:** Schedule an agentic pruning loop to delete dead code and score structural decay (complexity, layer violations, dependency cycles, untyped TypeScript) before technical debt compounds.
4. **Combine continuous security with headless smoke tests:** Pair hourly/daily AppSec scans and adversarial testing with daily headless smoke tests (e.g., headless Kiro) on every release candidate.
:::
