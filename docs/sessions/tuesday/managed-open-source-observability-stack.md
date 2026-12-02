---
title: "Build a Fully Managed Open Source Observability Stack on AWS"
shortTitle: "Open Source Observability Stack"
day: Tuesday
dayOrder: 2
order: 1
date: "2026-12-01"
track: Observability
level: 400
sessionCode: COP410-R
tags:
  - Observability
  - OpenSearch
  - OpenTelemetry
  - CloudWatch
  - Prometheus
  - MCP
  - AI Agents
  - SLOs
summary: "Deep dive into deploying a composable, AWS-managed open-source observability stack with OpenSearch Serverless, OpenTelemetry, CloudWatch, Prometheus, PPL queries, and MCP-powered agentic observability."
rawSource: raw/tuesday.md
---

# Build a Fully Managed Open Source Observability Stack on AWS

**Session Code:** `COP410-R`

## Stack Architecture

The session walked through assembling a **composable**, fully managed open-source observability stack on AWS deployed as a single **AWS CloudFormation** stack:

```mermaid
flowchart LR
  Apps["Applications & AI Agents<br/>(OpenTelemetry: Traces · Metrics · Logs)"] --> EP["Provisioned Stack Endpoints"]
  EP --> OS["Amazon OpenSearch Serverless<br/>(Observability Distribution + Security Analytics)"]
  EP --> CW["Amazon CloudWatch"]
  EP --> AMP["Amazon Managed Service<br/>for Prometheus"]
  OS --> Alerts["Anomaly · Forecast · Token Spend Alerts"]
  OS --> Dash["Dashboards · AI Traceability · SLO Suggestions"]
  OS --> MCP["MCP Apps + PPL Queries<br/>(Goose · Kiro · CLI / IDE)"]
```

| Layer / Component | Role in the Stack |
| :--- | :--- |
| **OpenTelemetry** | Standardized instrumentation and ingestion for **traces**, **metrics**, and logs across apps and AI agents. |
| **Amazon OpenSearch Serverless** | Managed serverless collection powering the observability store, **Security Analytics**, and operational UI. |
| **Amazon CloudWatch** | Native AWS telemetry and operational monitoring integration. |
| **Amazon Managed Service for Prometheus (AMP)** | Fully managed Prometheus-compatible metrics backend. |

---

## Key Capabilities Highlighted

### Dedicated OpenSearch Observability Distribution
- Newer OpenSearch releases introduce a dedicated **"Observability"** distribution whose UI is purpose-built for operational workflows (traces, metrics, dashboards, SLOs) rather than a generic search interface.
- Runs alongside **Security Analytics** in a single **composable** stack.

### Proactive Alerting Types
The stack supports three operational alert categories:
- **Anomaly alerts** — detect unexpected deviations in telemetry behavior.
- **Forecast alerts** — warn ahead of projected capacity or latency threshold breaches.
- **Token spend alerts** — track and flag spikes in AI/LLM token usage.

### AI & Agentic Observability (PPL + MCP Apps)
- **End-to-end AI traceability:** Visualizes a breakdown of prompts, which agents invoked which prompts, and where each step was processed.
- **Piped Processing Language (PPL):** Allows AI agents to run targeted queries directly against telemetry stores rather than burning tokens ingesting and scanning huge raw datasets.
- **SLO discovery & guidance:** Helps identify, surface, and suggest Service Level Objectives (SLOs) from operational signals.
- **Agentic Observability with MCP Apps:** Exposes OpenSearch observability via Model Context Protocol (MCP) apps so engineers can query live telemetry directly from their terminal or IDE using tools like **Goose** and **Kiro** (see [AWS Docs: Agentic Observability with MCP Apps](https://docs.aws.amazon.com/opensearch-service/latest/developerguide/opensearch-observability-mcp-app.html)).

::: tip Why PPL + MCP Matter for On-Call & SRE Agents
Pairing **PPL** with **MCP Apps** keeps heavy filtering and aggregation inside OpenSearch rather than inside an LLM's context window—and brings traces, metrics, and interactive diagnostics directly into engineer workflows (Goose, Kiro, IDEs) without tab-switching.
:::

---

## Stack Setup Checklist

1. **Create the observability stack** — provisioned and managed as a single **CloudFormation** stack.
2. **Acknowledge IAM permissions** required for stack resources.
3. **Wait 8–10 minutes** for provisioning to complete.
4. **Point telemetry emitters** to the endpoints output by the stack.

---

## Key Takeaways from the Session

1. **End-to-end portability:** Use **OpenTelemetry** to instrument and ingest, and **OpenSearch** to operate.
2. **Share the operational burden:** Run open-source observability under the **AWS Shared Responsibility Model** instead of managing infrastructure yourself.
3. **Agentic observability built in:** Store traces and evaluations for your AI agents in the **same observability store** and query them the **same way** as traditional infrastructure telemetry.

## SRE & Engineering Takeaways

::: info Actionable Takeaways
1. **Treat agent telemetry as first-class observability:** Keeping prompt traces, agent evaluations, and **token spend alerts** alongside service traces and metrics eliminates blind spots between app reliability and AI behavior.
2. **Standardize repeatable stack provisioning:** A single CloudFormation stack that stands up in **8–10 minutes** makes ephemeral or per-team observability stacks practical.
3. **Shift agent queries server-side with PPL & MCP:** Connect tools like **Goose** or **Kiro** over MCP so engineers and agents execute concise PPL queries instead of burning tokens on raw log dumps.
:::

## References

- [AWS re:Invent 2026 Event Catalog — COP410-R](https://registration.awsevents.com/flow/awsevents/reinvent2026/eventcatalog/page/eventcatalog?search=COP410-R)
- [AWS Documentation: Agentic Observability with MCP Apps (Amazon OpenSearch Service)](https://docs.aws.amazon.com/opensearch-service/latest/developerguide/opensearch-observability-mcp-app.html)
