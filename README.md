# Channel48

Free Shopify B2B configuration-readiness audit that leads into a 48-hour,
done-for-you (DFY) wholesale setup sprint.

> Status: build complete — landing page, audit flow, and sample report are
> all live; see "What a live version would still need" for what's out of
> scope for this demo.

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

## What's built

- **`/`** — the landing page: hero, problem framing, how-it-works, pricing,
  and FAQ sections, all built to sell the free audit and the paid DFY sprint.
- **`/audit`** — the interactive audit: a client-side question form covering
  the 9 scored Shopify B2B configuration checks (company accounts, customer
  account activation, catalogs, quantity pricing, buyer approval, payment
  terms, tax handling, shipping, and Markets) plus unscored qualification
  fields (plan tier, revenue, order volume). Submitting runs `lib/audit/`'s
  pure scoring engine client-side and renders a results panel with a
  readiness score, blockers, and an illustrative (clearly-labeled,
  not-a-forecast) opportunity scenario — followed by a demo handoff step that
  stores nothing.
- **`/audit/sample`** — a static, pre-seeded rendering of the same results UI
  using a fictional sample store's answers, so a visitor can see what a
  finished audit looks like before running their own.

## Planning process

This build was planned before any code was written: four rounds of
adversarial review with Codex (OpenAI's coding agent) acting as a critic on
successive drafts of the plan, each round fact-checking the product's claims
against Shopify's real B2B documentation (e.g. correcting an early draft that
assumed B2B required Shopify Plus — it's actually available on Basic, Grow,
Advanced, and Plus, with the feature set varying by tier). The final plan
(round 4, "plan v4 FINAL") only proceeded to execution after Codex signed off
with no remaining blockers. This is a genuine part of how the repo was
produced, not a marketing claim — the plan document's revision log records
the specific fact-fixes and scope changes that came out of each round.

## What a live version would still need

This is a portfolio/demo build. Before it could operate as a real business:
- A real intake-form backend (the demo's handoff step stores nothing).
- Shopify Partner app review + production API access to move beyond manual,
  form-based audits (Shopify's B2B GraphQL Admin API resources are currently
  gated to dev stores, Plus merchants, and affiliates).
- Payment processing for the setup fee / retainer.
- A real support/fulfillment process behind the "48-hour sprint" promise.
