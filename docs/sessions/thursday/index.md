---
title: "Thursday · Dec 3, 2026"
description: Overview and session notes from Day 4 of AWS re:Invent 2026.
---

# Thursday · December 3, 2026

Day 4 paired hands-on **spec-driven serverless development with Kiro & the Agent Toolkit for AWS** with a deep **Level 400 Amazon S3 security and access control playbook (`STG413`)** covering nine production hardening practices from account regional namespaces to post-quantum TLS and automated remediation.

::: info Recurring Day 4 Theme
Whether building greenfield serverless apps with AI agents or locking down petabyte-scale S3 estates, **explicit structure and safe defaults beat ad-hoc effort**: specs and specialized agent personas turn AI coding assistants into proactive collaborators, while S3's secure-by-default posture, account regional namespaces, ABAC/Access Points, PQ-TLS, and tested recovery plans harden data perimeters at scale.
:::

## Sessions Captured

<SessionDirectory day-filter="Thursday" :show-filters="false" />

## Cross-Session Highlights

- **Spec-Driven Serverless Building (Kiro):** Move past "vibe coding" (assistant blindly follows directions) to **Spec-Driven Development** where specialized agent personas (bundling skills, MCP servers, prompts, and hooks) think wider and surface overlooked requirements—backed by the **Agent Toolkit for AWS** (`aws configure agent-toolkit`).
- **S3 Security at Scale (`STG413`):** Adopt **account regional bucket namespaces** + `--expected-bucket-owner`, enable **S3 Bucket Keys** + `UpdateObjectEncryption` via Batch Operations, scale past the **20 KB** bucket policy limit with dedicated buckets (up to **1M/account**), **ABAC** (50 tags/bucket), **S3 Access Points**, and **S3 Access Grants**, upgrade SDKs for **PQ-TLS**, and practice recovery with **Object Lock** (including variable retention cool-down) and **AWS Backup**.
