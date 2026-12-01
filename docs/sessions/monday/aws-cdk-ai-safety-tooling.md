---
title: "AWS CDK: Contributing AI Safety Tooling to the IaC Ecosystem"
shortTitle: "AWS CDK: AI Safety Tooling"
day: Monday
dayOrder: 1
order: 1
date: "2026-11-30"
track: Infrastructure as Code
tags:
  - AWS CDK
  - AI Agents
  - IaC
  - DevSecOps
  - PR Review
summary: "Four hard-won lessons from the AWS CDK team on benchmarking, governing, and safely scaling AI-assisted infrastructure pull requests."
rawSource: raw/monday.md
---

# AWS CDK: Contributing AI Safety Tooling to the IaC Ecosystem

## The Problem: High PR Volume, Low Merge Rate

As AI-assisted contributions surged against the AWS CDK repository, the maintainers observed a sharp signal-to-noise gap:

| Metric / Observation | Impact on Maintainers |
| :--- | :--- |
| **1/3 merged vs. 2/3 discarded** | Two-thirds of AI-augmented PRs failed to meet the bar for merging. |
| **Oversized pull requests** | Large, sprawling diffs increased cognitive load and slowed human review. |
| **Style & quality drift** | Generated code frequently diverged from repository conventions and design standards. |

::: warning Two Things Remained Expensive
Even as code generation became cheap, two engineering costs did **not** go away:
1. **Good judgment** — *"Would I actually have built it this way?"*
2. **Security and footguns** — subtle misconfigurations, privilege escalation, or unsafe defaults buried in plausible-looking IaC.
:::

---

## Four Lessons from the AWS CDK Team

### Lesson 1: Build Your Benchmark

Treat agent quality as a measurable engineering discipline rather than guesswork.

- **Open-source evaluation suite:** [`github.com/aws-bench/aws-bench`](https://github.com/aws-bench/aws-bench) evaluates agents against realistic AWS/CDK tasks.
- **Broad coverage:** Benchmarking across modules and constructs systematically raises baseline quality.
- **CDK Blocks as an agent-friendly layer:** Adding an application-level API layer on top of infrastructure simplifies agent interactions and helps address the **ephemeral / local development environment** problem.

#### Four Dimensions to Benchmark

| # | Dimension | What It Measures |
| :-: | :--- | :--- |
| 1 | **Capability** | Can the agent solve the task end-to-end? |
| 2 | **Token efficiency** | How much context/token budget is consumed per successful task? |
| 3 | **Quality** | Does the output meet architectural, security, and maintainability standards? |
| 4 | **Cycles** | How many iterations are required from a developer-velocity perspective? |

---

### Lesson 2: Define Your Rules for Agents

Encode institutional engineering standards into explicit, machine-readable artifacts rather than expecting agents to infer them from tribal knowledge.

Composable skills and instructions feed directly into a repository-level **`AGENTS.md`**:

```mermaid
flowchart LR
  S1["CDK Review Skills"] --> A["AGENTS.md"]
  S2["L2 Construct Generator"] --> A
  S3["Contribution Skills"] --> A
  S4["PR Review Skill"] --> A

  A --> R1["Principles & Security Rules"]
  A --> R2["Commands & Testing Practices"]
  A --> R3["Feature Flags for Sensitive Changes"]
  A --> R4["PR Conventions"]
```

Key sections to maintain in `AGENTS.md`:
- **Principles** — architectural design tenets and trade-offs.
- **Commands** — exact build, lint, synth, and test invocations.
- **Feature flags** — require sensitive or behavior-changing updates to sit behind feature flags.
- **Security rules** — non-negotiable guardrails and prohibited patterns.
- **Testing practices** — required unit, snapshot, and integration test expectations.
- **PR conventions** — scoping, commit/title format, and documentation rules.

---

### Lesson 3: Protect Human Time

Optimize the review pipeline so human reviewers spend their energy on high-leverage architectural decisions rather than mechanical checks.

- **Compute a PR Readiness Score** to summarize whether a PR is worth human attention yet.
- **Use AI as a pre-review filter** across six structured checks:
  1. **Regression checks** — catch behavioral breaks early.
  2. **Code design & best practices** — verify idiomatic structure and construct patterns.
  3. **Security violations** — surface IAM over-permissioning, public exposure, or footguns.
  4. **Testing coverage** — confirm new logic and edge cases are exercised.
  5. **Documentation accuracy & completeness** — keep READMEs, docstrings, and migration notes in sync.
  6. **Human audit signal** — explicitly flag when deep human security/design audit is required.

---

### Lesson 4: Gate the One-Way Doors

Borrowing from Amazon's decision-making model, separate **reversible (two-way)** actions from **irreversible or high-blast-radius (one-way)** actions.

```mermaid
flowchart TD
  C["Proposed Agent Action"] --> D{"Reversible / Low Blast Radius?"}
  D -- "Yes · Two-Way Door" --> A["Agent Proceeds Autonomously"]
  D -- "No · One-Way Door" --> H["Human Approval Gate"]

  A --> A1["Edit code & run cdk synth"]
  A --> A2["Run local checks & fix findings"]
  A --> A3["Deploy to isolated dev / non-prod"]

  H --> H1["Replace or destroy stateful resources"]
  H --> H2["Accept a security finding risk"]
  H --> H3["Ship breaking changes"]
```

| Door Type | Decision Maker | Typical Examples |
| :--- | :--- | :--- |
| **Two-Way Door** *(easy to undo)* | **AI Agent** moves autonomously | Editing code; running `cdk synth` and local checks; fixing static/test findings and re-running; deploying to an isolated dev or non-production account. |
| **One-Way Door** *(costly or impossible to undo)* | **Human Engineer** decides | Replacing or destroying a resource; accepting risk on a security finding; shipping a breaking API/infrastructure change. |

---

## SRE & Engineering Takeaways

::: tip Actionable Patterns to Adopt
1. **Treat `AGENTS.md` like production config** — version it, review changes to it, and encode your feature-flag and security boundaries explicitly.
2. **Automate PR triage before requesting human review** — surface a readiness summary covering tests, regressions, docs, and security findings so senior engineers focus on judgment calls.
3. **Enforce blast-radius boundaries in IAM & CI** — let agents iterate freely in isolated sandboxes, while strictly gating destructive diffs (`REPLACE`/`DELETE`), security exceptions, and breaking releases behind human approval.
:::

## References

- [aws-bench/aws-bench on GitHub](https://github.com/aws-bench/aws-bench) — Open-source benchmark framework for evaluating AI agents on real AWS/CDK scenarios.
