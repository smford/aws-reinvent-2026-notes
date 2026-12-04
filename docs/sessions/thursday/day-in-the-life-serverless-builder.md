---
title: "A Day in the Life of a Serverless Builder"
shortTitle: "Serverless Builder with Kiro"
day: Thursday
dayOrder: 4
order: 1
date: "2026-12-03"
track: Serverless & Developer Tools
tags:
  - Kiro
  - Serverless
  - Spec-Driven Development
  - Agent Toolkit for AWS
  - AI Agents
  - MCP
summary: "Hands-on workshop building a serverless expense approval system with Kiro (CLI, IDE, VS Code plugin), specialized agent personas, Spec-Driven Development, and the Agent Toolkit for AWS."
rawSource: raw/thursday.md
---

# A Day in the Life of a Serverless Builder

## Workshop Overview

A hands-on workshop demonstrating how to build an **expense approval system** end-to-end using prompts and serverless architecture principles across the **Kiro** tooling surface:

- **Kiro CLI**
- **Kiro IDE**
- **Kiro plugin for VS Code**

---

## Agent Toolkit for AWS

::: tip Follow-Up Tooling Highlight
Look into the **[Agent Toolkit for AWS](https://github.com/aws/agent-toolkit-for-aws)**—highlighted in the workshop as a major productivity unlock for AI-assisted AWS development.

```bash
aws configure agent-toolkit
```

*(External context verified from AWS docs: the Agent Toolkit bundles the AWS MCP server, curated AWS skills, and agent plugins/rules so coding assistants work with accurate AWS APIs and IAM-scoped workflows; see the [AWS CLI setup guide](https://docs.aws.amazon.com/agent-toolkit/latest/userguide/aws-cli.html).)*
:::

---

## Structuring Specialized Agents

Rather than relying on a single generic assistant prompt, organize work around composable, purpose-built agents:

```mermaid
flowchart LR
  Task["Developer Prompt / Spec"] --> Mode{"Invocation Mode"}
  Mode -->|"Direct Activation"| Direct["Specialized Agent Persona"]
  Mode -->|"Delegated"| Sub["Sub-Agent Delegation"]
  subgraph Bundle["Bundled Agent Configuration"]
    direction TB
    P["Behavior & Persona"]
    S["Multiple Skills"]
    M["MCP Servers"]
    H["Prompts & Hooks"]
    C["Scoped Tools, Permissions & Context"]
  end
  Direct --- Bundle
  Sub --- Bundle
```

- **Specialized personas:** Each agent has explicitly scoped **behavior, tools, permissions, and context**.
- **On-demand usage:** Activate a specific agent directly for targeted work, or delegate to it as a **sub-agent** inside a larger workflow.
- **Bundled configuration:** Combine multiple **skills**, **MCP servers**, **prompts**, and **hooks** into cohesive, reusable toolkits for specialized engineering jobs.

---

## Vibe Coding vs. Spec-Driven Development

| Dimension | Vibe Coding | Spec-Driven Development |
| :--- | :--- | :--- |
| **Agent behavior** | The AI coding assistant (AICA) passively **follows literal directions**. | The agent **thinks wider**, proactively surfacing edge cases, gaps, and architectural considerations you might not have thought about. |
| **Collaboration model** | Prompt → code → fix loop driven entirely by the developer's immediate instructions. | Specification-first collaboration where the agent challenges assumptions and **suggests missing requirements** before implementation. |

---

## SRE & Engineering Takeaways

::: info Actionable Takeaways
1. **Standardize on Spec-Driven Development for real services:** Use specs so the agent surfaces IAM, failure-mode, and operational edge cases upfront instead of literally coding the first prompt.
2. **Package platform standards into bundled agent personas:** Combine your team's approved **skills, MCP servers, prompts, and hooks** with tight tool/permission boundaries so builders get repeatable, on-demand specialists.
3. **Evaluate the Agent Toolkit for AWS:** Test the toolkit (`aws configure agent-toolkit`) across Kiro CLI/IDE or VS Code to connect local agent workflows to verified AWS skills and MCP tooling.
:::

## References

- [GitHub: aws/agent-toolkit-for-aws](https://github.com/aws/agent-toolkit-for-aws)
- [AWS What's New: Agent Toolkit for AWS](https://aws.amazon.com/about-aws/whats-new/2026/05/agent-toolkit/)
- [AWS Documentation: Configure the Agent Toolkit via AWS CLI](https://docs.aws.amazon.com/agent-toolkit/latest/userguide/aws-cli.html)
