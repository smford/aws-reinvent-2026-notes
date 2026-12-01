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
  - AI Agents
  - SLOs
summary: "Deep dive into deploying an AWS-managed open-source observability stack with OpenSearch Serverless, OpenTelemetry, CloudWatch, Prometheus, PPL queries, and AI/agent traceability."
rawSource: raw/tuesday.md
---

# Build a Fully Managed Open Source Observability Stack on AWS

**Session Code:** `COP410-R`

## Stack Architecture

The session walked through assembling a fully managed open-source observability stack on AWS deployed as a single **AWS CloudFormation** stack:

```mermaid
flowchart LR
  Apps["Applications & AI Agents<br/>(OpenTelemetry)"] --> EP["Provisioned Stack Endpoints"]
  EP --> OS["Amazon OpenSearch Serverless<br/>(Observability Distribution + Security Analytics)"]
  EP --> CW["Amazon CloudWatch"]
  EP --> AMP["Amazon Managed Service<br/>for Prometheus"]
  OS --> Alerts["Anomaly · Forecast · Token Spend Alerts"]
  OS --> Dash["Dashboards · AI Traceability · SLO Suggestions"]
```

| Layer / Component | Role in the Stack |
| :--- | :--- |
| **OpenTelemetry** | Standardized telemetry ingestion (traces, metrics, logs) from applications and AI workloads. |
| **Amazon OpenSearch Serverless** | Managed search and analytics collection backing the observability experience and **Security Analytics**. |
| **Amazon CloudWatch** | Native AWS metrics, logs, and operational telemetry integration. |
| **Amazon Managed Service for Prometheus (AMP)** | Fully managed Prometheus-compatible metrics storage and querying. |

---

## Key Capabilities Highlighted

### Dedicated OpenSearch Observability Distribution
- Newer versions of OpenSearch introduce a dedicated **"Observability"** distribution whose UI is purpose-built for operational observability workflows rather than a generic search interface.
- Integrates alongside **Security Analytics** and prebuilt **dashboards**.

### Proactive Alerting Types
The stack supports three distinct alert patterns out of the box:
- **Anomaly alerts** — detect unexpected deviations in telemetry behavior.
- **Forecast alerts** — warn ahead of projected threshold breaches.
- **Token spend alerts** — monitor and catch spikes in AI/LLM token consumption.

### AI & Agent Observability
- **End-to-end AI traceability:** Displays a structured breakdown of prompts, which agents called which prompts, and where each step of the pipeline was processed.
- **Token-efficient querying with PPL (Piped Processing Language):** Enables AI agents to execute targeted queries directly against telemetry stores rather than burning large token budgets ingesting and scanning raw data dumps.
- **SLO discovery & guidance:** Helps identify, surface, and suggest Service Level Objectives (SLOs) from live operational telemetry.

::: tip Why PPL Matters for Agentic SRE Workflows
Giving diagnostic agents a concise query language like **PPL** shifts filtering and aggregation into the observability backend. Instead of stuffing megabytes of raw logs into an LLM context window, agents run structured queries, inspect compact results, and iterate with dramatically lower token spend and latency.
:::

---

## Provisioning Workflow (To-Do / Lab Steps)

1. **Create the observability stack** — provisioned and managed as a single **CloudFormation** stack.
2. **Acknowledge IAM permissions** required for stack creation.
3. **Wait ~8–10 minutes** for the full stack to finish provisioning.
4. **Configure telemetry emitters** to send traces, metrics, and logs to the endpoints output by the stack.

---

## SRE & Engineering Takeaways

::: info Actionable Takeaways
1. **Standardize on single-stack deployment:** Wrapping OpenSearch Serverless, OpenTelemetry pipelines, CloudWatch, and AMP into one CloudFormation stack reduces setup time to **8–10 minutes** and keeps environments repeatable.
2. **Instrument AI workloads like production services:** Capture prompt-to-agent call trees alongside **token spend alerts** so runaway agent loops show up immediately alongside latency and error anomalies.
3. **Keep agent queries server-side:** Expose **PPL** query tooling to SRE/on-call agents so they query metrics and logs directly instead of paying token overhead to process raw telemetry.
4. **Use telemetry to bootstrap SLOs:** Leverage automated SLO surfacing/suggestions to establish baseline reliability targets for services that lack formal error budgets.
:::

## References

- [AWS re:Invent 2026 Event Catalog — COP410-R](https://registration.awsevents.com/flow/awsevents/reinvent2026/eventcatalog/page/eventcatalog?search=COP410-R)
