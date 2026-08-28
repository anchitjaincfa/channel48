/**
 * Channel48 — one seeded example used by the `/audit/sample` page.
 *
 * A mid-size apparel brand that's already fairly far along: both hard
 * blockers are resolved, most scored questions are configured, and a couple
 * of realistic gaps remain (one flat "no", one genuine "unsure") — this
 * lands the sample in the "Mostly Ready" band so the sample page reads as a
 * credible mid-progress case, not a worst-case scarefest.
 */

import type { AuditAnswers } from "./questions";

export const SAMPLE_STORE_NAME = "Aldercroft Apparel Co. (sample)";

export const SAMPLE_STORE_ANSWERS: AuditAnswers = {
  answers: {
    // Both hard blockers resolved.
    company_accounts: "yes",
    b2b_customer_accounts: "yes",

    // Mostly configured, with a couple of realistic gaps.
    catalogs_assigned: "yes",
    quantity_rules_pricing: "yes",
    buyer_approval_workflow: "yes",
    // Still hammering out net-terms/credit policy with finance — a common,
    // realistic gap even for a store that's otherwise far along.
    payment_terms_approval: "no",
    tax_exemptions: "yes",
    // Ops isn't sure whether the freight rates were ever finalized in Shopify
    // vs. just quoted to a couple of accounts manually — genuinely "unsure".
    wholesale_shipping_rates: "unsure",
    markets_configured: "yes",
  },
  qualification: {
    planTier: "Grow",
    monthlyDtcRevenueUsd: 180_000,
    averageOrderValueUsd: 65,
    monthlyOrderCount: 1_400,
    wholesaleSegmentCount: 2,
    needsCustomerSpecificPricing: false,
    existingWholesaleCustomerCount: 0,
  },
};
