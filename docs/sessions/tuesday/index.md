---
title: "Tuesday · Dec 1, 2026"
description: Overview and session notes from Day 2 of AWS re:Invent 2026.
---

# Tuesday · December 1, 2026

Day 2 expanded from infrastructure automation into **operating, governing, and engineering AI-driven systems in production**—covering managed open-source observability (`COP410-R`), formal agent safety boundaries with **AWS Greenlight** (`AIM2216-SC2`), and scaling agentic software engineering with automated verification.

::: info Recurring Day 2 Theme
Moving from demos to production AI requires **deterministic boundaries and automated verification**: unify agent + app telemetry in an open-source stack (`OpenTelemetry` + `OpenSearch` + `PPL/MCP`), enforce non-negotiable rules **outside** the agent path (`AWS Greenlight` + `AgentCore Gateway`), and invest in multi-layer tests, scoring rubrics, and always-on security checks so controls keep pace with AI coding velocity.
:::

## Sessions Captured

<SessionDirectory day-filter="Tuesday" :show-filters="false" />

## Cross-Session Highlights

- **Composable, agent-ready observability (`COP410-R`):** Stand up **OpenSearch Serverless** (Observability distribution), **OpenTelemetry**, **CloudWatch**, and **AMP** in **8–10 minutes** via one CloudFormation stack—with built-in AI traceability, **PPL** queries, and **MCP Apps** for CLI/IDE querying (Goose, Kiro).
- **Out-of-band agent governance (`AIM2216-SC2`):** **AWS Greenlight** uses automated reasoning to enforce behaviour-level safety envelopes outside the agent path (**AgentCore Gateway** / **Strands Box**), complementing IAM (**Access**) and Bedrock Guardrails (**Content**).
- **Verification scales agentic engineering:** Multi-model voting PR councils, an 8-layer test suite (unit through live-mode and fuzzing), weighted code-health scoring (100-point rubric), headless Kiro release smoke tests, and hourly/daily security & adversarial agents keep rapid shipping reliable.
