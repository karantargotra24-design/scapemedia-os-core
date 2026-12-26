# ScapeMedia OS — Core

Public developer edition of ScapeMedia OS, a performance-marketing and sales CRM project by Karan Targotra. This repository contains selected reusable TypeScript modules from the CRM, rather than the private agency application or its deployment. It runs fully offline with synthetic data.

## What's included
- Explainable lead scoring and industry-specific sales pipeline templates.
- Campaign KPI calculations (CPL, CTR, CPC, CPM and ROAS) and rule-based recommendations.
- Meta and Google ad-export normalization and aggregation.
- CSV parsing and export with spreadsheet formula escaping.
- WhatsApp inbound-message parsing, test-mode safeguards, opt-in/out keyword helpers and common error explanations.
- Webhook signature helpers for Meta, Razorpay, Resend/Svix and ElevenLabs.

## Quick start
Requires Node.js 24 or later. No dependencies, API keys, database or external calls.

```bash
npm test
npm run demo
````

The demo uses synthetic values only; nothing is sent to any provider. Tests exercise individual business rules, not a live provider or production CRM.

## Scope and safety
This is a small public core, **not** the full multi-tenant CRM, hosted product, AI caller or live messaging integration. No customer records, credentials, internal agency documents, provider IDs, backups or private Git history are included. Rules are examples and must be reviewed for your context. Webhook callers need replay protections and verified identity; WhatsApp messaging also requires consent and appropriate provider authorization. Error descriptions and recommendations should be checked against current provider documentation. No third-party platform affiliation is implied.

## Repository layout
```
src/services/   Lead scoring, pipelines, campaign analytics and CSV helpers
src/lib/        Webhook signatures and WhatsApp rules
demo.ts        Offline example
core.test.ts   Automated unit tests
```

Built and maintained by ScapeMedia. This public source is available for inspection; no open-source license has been granted yet.
