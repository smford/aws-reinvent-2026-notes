---
title: "Trust in Depth: Giving Agents More Freedom Without Losing Control"
shortTitle: "Trust in Depth: AWS Greenlight"
day: Tuesday
dayOrder: 2
order: 2
date: "2026-12-01"
track: AI & Agent Security
level: 200
sessionCode: AIM2216-SC2
tags:
  - AWS Greenlight
  - Automated Reasoning
  - AgentCore
  - Strands Box
  - Bedrock Guardrails
  - AI Agents
  - Governance
summary: "How AWS Greenlight uses automated reasoning and out-of-band runtime enforcement in AgentCore Gateway and Strands Box to define a non-negotiable safety envelope for autonomous AI agents."
rawSource: raw/tuesday.md
---

# Trust in Depth: Giving Agents More Freedom Without Losing Control

**Session Code:** `AIM2216-SC2`

## Announcement: AWS Greenlight (Preview)

AWS announced **[AWS Greenlight (Preview)](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-greenlight-preview/)**, a new **automated reasoning** service acting as a **trust and transparency layer** that keeps autonomous AI agents operating strictly within defined bounds.

- **Proactive path analysis:** When building an agent, it connects to multiple tools and systems—creating potential unintended paths or connections. Automated reasoning maps those connections, highlights gaps, and lets teams deploy formal rules alongside the agent for runtime enforcement.
- **Truth statements & formal verification:** Automated reasoning relies on explicit truth statements to mathematically check compliance in complex domains. AWS cited its own internal use of automated reasoning over **2 million tax rule lines** spanning every item, country, and jurisdiction to verify tax compliance.
- **LLMs + Automated Reasoning together:** Teams provide Greenlight with the agent's context and scope (*what is the agent's job, and what does it need to do its job properly?*). LLMs simplify the human workflow of authoring rules, while automated reasoning enforces deterministic mathematical guarantees.

---

## Runtime Architecture: Out-of-Band Enforcement

A core architectural principle of AWS Greenlight is that **policy enforcement happens outside the agent's execution path**, so an agent cannot alter, prompt-inject around, or bypass its own guardrails.

```mermaid
flowchart LR
  User["Task / Trigger"] --> Runtime["AgentCore Runtime<br/>(Strands Box · Deny-by-Default)"]
  Runtime -->|"Proposed Tool Call"| Gateway["AgentCore Gateway<br/>(Out-of-Band Enforcement)"]
  GL["AWS Greenlight<br/>(Automated Reasoning Rules)"] -.->|"Deploys Deterministic Policy"| Gateway
  Gateway -->|"Allowed"| Tools["External Tools & APIs"]
  Gateway -->|"Blocked"| Deny["Policy Violation Logged"]
  Tools --> Traces["Execution Traces & Evals"]
  Traces -.->|"Re-ingest Traces to Tighten Determinism"| Runtime
```

- **Deny-by-default isolation:** Agents run inside **Strands Box** with a **deny-by-default** posture on **Amazon Bedrock AgentCore Runtime**.
- **External enforcement boundary:** Policies are enforced in **AgentCore Gateway**, outside the agent's control plane—meaning the agent cannot make changes that weaken its own guardrails.

---

## When Is an Agent the Right Tool?

Before building an autonomous agent, walk through a simple two-step decision gate:

```mermaid
flowchart TD
  Q1{"Are the steps known<br/>in advance?"}
  Q1 -->|"Yes"| SW["Use Ordinary Software<br/>(Deterministic Code / Workflows)"]
  Q1 -->|"No"| Q2{"Can you clearly name its<br/>job, tools, and limits?"}
  Q2 -->|"Yes"| Scoped["Build a Scoped Agent<br/>(Governed by Greenlight)"]
  Q2 -->|"No"| Stop["Not Ready to Run Alone<br/>(Keep Human-in-the-Loop)"]
```

---

## The "A-B-C's" of Agent Control: Greenlight vs. Bedrock Guardrails

A common point of confusion is how **AWS Greenlight** differs from **Amazon Bedrock Guardrails**. They operate at different layers of the **Access · Behaviour · Content (A-B-C)** model:

| Layer | Control Mechanism | What It Governs | Example |
| :--- | :--- | :--- | :--- |
| **A — Access** | IAM & Tool Permissions | What resources and tools the agent is permitted to reach. | Read-only access to billing APIs; no write permissions to production DBs. |
| **B — Behaviour** | **AWS Greenlight** | Rules governing the **actions, sequences, and boundaries** of agent behavior across tool calls. | Preventing unauthorized multi-step tool combinations or out-of-policy operations. |
| **C — Content** | **Amazon Bedrock Guardrails** | Model-level input and output filtering. | Filtering profanity, PII, or prohibited topics in chatbot responses. |

---

## Safety Envelope vs. Evals & Trace Feedback Loops

::: info Two Complementary Mechanisms
Agent behaviors naturally **drift over time** as prompts, models, and environments evolve:
- **AWS Greenlight = Safety Envelope:** Defines the **non-negotiable** hard boundaries the agent may never cross.
- **Evals = Observability & Improvement:** Measures quality and guides iterative improvement *inside* the safety envelope.
:::

::: tip Trace Feedback Loop
**Re-ingest ("re-eat") execution traces** after every agent run. Feeding real runtime traces back into your workflow helps refine rules and makes agent behavior progressively more deterministic over time.
:::

---

## Four Questions to Ask Your Teams About Any Agent

Use this checklist during design reviews and production readiness checks for every AI agent:

1. **Tool minimalism:** Are we giving agents *only* the tools their job actually needs?
2. **Permission justification:** What permissions does each agent have, and *why*?
3. **Runtime bounds:** What keeps the agent's actions in bounds *while it runs*?
4. **Observability & auditability:** What can we see about what it did?

---

## SRE & Engineering Takeaways

::: warning Architectural Takeaways
1. **Default to ordinary software first:** If the steps are deterministic and known upfront, skip the agent—reserve agents for genuinely open-ended tasks where you can explicitly bound job, tools, and limits.
2. **Never put enforcement inside the agent prompt:** Prompts are advisory; enforce hard invariants **out-of-band** in a gateway/policy layer (e.g., **AgentCore Gateway** + **Strands Box** deny-by-default) so the agent cannot tamper with its own safety controls.
3. **Separate hard safety from quality optimization:** Use **Greenlight** (behaviour layer) + **IAM** (access layer) + **Bedrock Guardrails** (content layer) for defense in depth, and pair them with continuous **evals** and trace replay.
:::

## References

- [AWS What's New: Announcing AWS Greenlight (Preview)](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-greenlight-preview/)
- [AWS Documentation: What is AWS Greenlight?](https://docs.aws.amazon.com/greenlight/latest/userguide/what-is-greenlight.html)
