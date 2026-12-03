---
title: "AI-Driven Development Lifecycle (AI-DLC): Keynote, Customer Panel, Lab & Networking"
shortTitle: "AI-Driven Development Lifecycle"
day: Wednesday
dayOrder: 3
order: 1
date: "2026-12-02"
track: Engineering Leadership & AI-DLC
tags:
  - AI-DLC
  - SDLC
  - AI Agents
  - Org Design
  - Software Factory
  - Evals
  - Engineering Culture
summary: "Executive keynote, customer panel, and workshop on the 5-level AI maturity model, organizational shifts when engineering stops being the bottleneck, and a 5-stage blueprint for building a software factory."
rawSource: raw/wednesday.md
---

# AI-Driven Development Lifecycle (AI-DLC): Keynote, Customer Panel, Lab & Networking

## AI Maturity Model (L1 → L5)

Organizations progress through five distinct maturity stages when adopting AI across the software development lifecycle:

```mermaid
flowchart LR
  L1["L1: Curious"] -->|"Approved tools · Training · First pilot"| L2["L2: Enabled"]
  L2 -->|"Team context · Specs before code · AI review"| L3["L3: Integrated"]
  L3 -->|"Background agents · Automated checks"| L4["L4: Optimized"]
  L4 --> L5["L5: AI-Native"]
```

| Level | Stage Name | Transition Enablers to Reach Next Stage |
| :---: | :--- | :--- |
| **L1** | **Curious** | **L1 → L2:** Approved tools, training, and a first pilot. |
| **L2** | **Enabled** | **L2 → L3:** Shared team context, **specs before code**, and AI code review. |
| **L3** | **Integrated** | **L3 → L4:** Background agents and automated checks. |
| **L4** | **Optimized** | **L4 → L5:** *(Transition notes not captured live during the session.)* |
| **L5** | **AI-Native** | Full AI-driven software factory operating model. |

---

## The Common Adoption Journey

Across customer stories, successful rollouts follow a consistent five-stage arc from individual experimentation to factory-scale delivery:

```mermaid
flowchart LR
  S1["1. Tools<br/>Adopt · Humans Accountable"] --> S2["2. Measure<br/>Baseline · Outcome > Output"]
  S2 --> S3["3. Involve Business<br/>Decision Makers · Mob Elaboration"]
  S3 --> S4["4. Scale<br/>Champions · Harness Tiger Team"]
  S4 --> S5["5. Factory<br/>Self-Checking Agents"]
```

| Stage | Core Practices & Guardrails |
| :--- | :--- |
| **1. Tools** | Engineers adopt AI tools first, followed by adjacent roles—while **humans stay accountable** for what ships. |
| **2. Measure** | Establish a clear baseline upfront. Remember that **more output ≠ outcome**, and actively watch for **gamed metrics**. |
| **3. Involve the Business** | Bring in other business functions early—insist on actual **decision makers, not proxies**—and use **mob elaboration** to align specs before building. |
| **4. Scale** | Place **champions in every team**, form a dedicated **tiger team for the harness**, track progress on **one shared dashboard**, and back the shift with a clear **CEO/CTO mandate**. |
| **5. Factory** | Reach the point where **engineering is no longer the bottleneck**—operating **software factories** where **agents check their own work**. |

::: warning Output vs. Outcome
A recurring trap during Stage 2 is celebrating raw velocity metrics (lines of code, PR count) instead of business outcomes. Set baselines before scaling and watch closely for **gamed metrics**.
:::

---

## When Engineering Is No Longer the Bottleneck

Once AI removes raw implementation speed as the primary constraint, four deeper organizational shifts come to the foreground:

### 1. What to Build
- Shift discovery upstream with **AI-DLC discovery**.
- Re-evaluate **cost to build and ROI**, explicitly comparing **token cost vs. human cost**.
- Use lower implementation cost to **test more hypotheses** rather than over-committing to a single bet.

### 2. Org Design
- Existing **roles merge** and **new roles emerge**, shifting traditional **role ratios**.
- Operate with **smaller teams**.
- Organize around **builders and definers** (those defining specifications/outcomes and those orchestrating systems to build and verify them).

### 3. People & Career Paths
- Build intentional **re-skilling paths**:
  - **Manual QA → Verification Engineers**
  - **Product Owner → Product Manager**
- Rethink **how engineers are measured and promoted** in an AI-assisted environment.
- Deliberately **pair senior and junior engineers** so foundational engineering judgment continues to develop.
- Cultivate **psychological safety** so teams can experiment, surface failures, and adapt without fear.

### 4. Evolving Learnings
- Watch for **developer fatigue** caused by constant reviewing and context switching—actively **protect flow state**.
- Put a **safety net around code review** rather than relying solely on human endurance.
- Grapple with emerging operating questions:
  - *"Is English the new code?"*
  - *"Which decisions move to AI, and which stay with humans?"*

---

## Building the Software Factory

The workshop laid out a practical five-step progression for standing up an internal software factory:

```mermaid
flowchart LR
  F1["1. Start<br/>Bug Fixes · codeKB"] --> F2["2. Context<br/>Owner · Baseline · Compounding Learnings"]
  F2 --> F3["3. Evaluations<br/>Reuse Wins · Frozen Tests · Self-Check"]
  F3 --> F4["4. Humans<br/>Explicit Human-in-the-Loop Role"]
  F4 --> F5["5. Scale<br/>Remote Team Collaboration"]
```

1. **Start:** Begin with scoped **bug fixes** backed by **`codeKB`** (full codebase context).
2. **Context:** Combine rich **context and `codeKB`** with a clear **owner and baseline** so **learnings compound** over time.
3. **Evaluations:** Design evals where **reuse wins and duplicates fail**, enforce that **frozen tests must pass**, and require **agents to check their own work**.
4. **Humans:** Keep **humans in the loop**—and **explicitly define the human's role** rather than leaving oversight ambiguous.
5. **Scale:** Expand the factory so **remote teams collaborate** seamlessly on shared harnesses, context, and verification pipelines.

---

## SRE & Engineering Takeaways

::: tip Actionable Patterns to Adopt
1. **Stand up a dedicated harness tiger team:** Don't ask every product squad to invent their own agent harness, evals, and context pipelines—centralize the harness, embed champions in each team, and track adoption on one progress dashboard.
2. **Protect frozen tests and reward reuse:** When building agentic evals, lock down **frozen tests** as immutable regression gates and penalize duplicated code so agent output stays maintainable.
3. **Design against developer review fatigue:** As PR velocity jumps, protect flow state by pairing **specs before code** (mob elaboration with real decision makers) with automated review safety nets.
4. **Invest in re-skilling and senior/junior pairing:** Transitioning manual QA into **verification engineers** and pairing seniors with juniors ensures institutional reliability knowledge doesn't erode as agents take over routine coding.
:::

## References

- [AWS Experience: AI-Driven Development Lifecycle (AI-DLC) — Executive Panel, Networking & Hands-On Workshop](https://aws-experience.com/amer/smb/e/127c5/agentic-ai-in-sdlc-executive-panel-networking--hands-on-workshop)
