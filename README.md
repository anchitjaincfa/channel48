# Channel48

Free Shopify B2B configuration-readiness audit that leads into a 48-hour,
done-for-you (DFY) wholesale setup sprint.

> Status: scaffold. Full README lands with the rest of the build.

## Why this exists

Shopify opened B2B (wholesale) to every plan tier (Basic, Grow, Advanced, Plus),
but company accounts, payment terms, catalogs, quantity pricing, and tax
handling still take real configuration work that most merchants bounce off of.
Channel48 is a lead-gen tool for a DFY setup service: run a free audit, get a
scored readiness report and a concrete 48-hour plan, then optionally hire the
service.

## Stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · hand-authored UI
primitives (no shadcn CLI) · zero database, zero external services in v1.

## Local development

This repository is built and deployed without a local checkout (see
`.github/workflows/`). If you do check it out locally:

```bash
npm ci
npm run dev
```

## What a live version would still need

This is a portfolio/demo build. Before it could operate as a real business:
- A real intake-form backend (the demo's handoff step stores nothing).
- Shopify Partner app review + production API access to move beyond manual,
  form-based audits (Shopify's B2B GraphQL Admin API resources are currently
  gated to dev stores, Plus merchants, and affiliates).
- Payment processing for the setup fee / retainer.
- A real support/fulfillment process behind the "48-hour sprint" promise.
