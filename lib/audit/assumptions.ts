/**
 * Channel48 — every "made up but defensible" numeric constant used by the
 * audit engine lives HERE and nowhere else, each with an inline comment
 * explaining the assumption. If a reviewer wants to sanity-check a number in
 * the product, this is the one file to read.
 */

import type { ScoredQuestionId } from "./questions";

/**
 * Who owns executing a plan step. Defined here (not in engine.ts) because
 * engine.ts must only import from ./questions and ./assumptions.
 */
export type PlanStepOwner = "channel48" | "merchant";

// ---------------------------------------------------------------------------
// Score band thresholds
// ---------------------------------------------------------------------------

/**
 * `configScore` (0-100) is bucketed into a readiness band using these
 * upper-bound (exclusive) thresholds. Chosen as round, easy-to-defend splits
 * rather than derived from any external benchmark:
 *   - < 25  -> "Not Configured"        (barely started)
 *   - < 60  -> "Partially Configured"  (meaningful gaps remain)
 *   - < 90  -> "Mostly Ready"          (a handful of gaps, largely usable)
 *   - >= 90 -> "Launch Ready"
 */
export const SCORE_BAND_THRESHOLDS = {
  NOT_CONFIGURED_MAX: 25,
  PARTIALLY_CONFIGURED_MAX: 60,
  MOSTLY_READY_MAX: 90,
} as const;

// ---------------------------------------------------------------------------
// 48-hour remediation plan: per-question time estimates
// ---------------------------------------------------------------------------

export interface PlanStepInfo {
  readonly title: string;
  readonly owner: PlanStepOwner;
  /** Fixed, defensible hour estimate for this remediation step. */
  readonly estimateHours: number;
}

/**
 * One entry per scored question. Hours are rough-but-real estimates for a
 * single mid-size Shopify B2B store (not a large multi-brand rollout),
 * assuming the merchant has already granted staff/collaborator access.
 * "channel48" = we do the hands-on Shopify admin configuration;
 * "merchant" = the step needs the merchant's decision, data, or sign-off
 * before/while we configure it.
 *
 * Sum of all 9 steps if nothing is configured: 36 hours, comfortably inside
 * the 48-hour sprint window with buffer left for QA/handoff.
 */
export const PLAN_STEP_LOOKUP: Readonly<Record<ScoredQuestionId, PlanStepInfo>> = {
  company_accounts: {
    title: "Create company accounts & locations structure",
    owner: "channel48",
    // Structuring companies/locations for an existing wholesale customer
    // list plus setting conventions for new ones: the highest-effort step
    // because everything else depends on it.
    estimateHours: 6,
  },
  b2b_customer_accounts: {
    title: "Activate B2B on new customer accounts (blocker)",
    owner: "merchant",
    // A settings toggle plus a merchant sign-off that it's safe to flip
    // (it changes the checkout/login experience) — fast once approved.
    estimateHours: 1,
  },
  catalogs_assigned: {
    title: "Build and assign wholesale catalogs",
    owner: "channel48",
    // Building catalog(s), price lists, and assignment rules per segment.
    estimateHours: 5,
  },
  quantity_rules_pricing: {
    title: "Configure quantity rules & tiered pricing",
    owner: "channel48",
    // Case-pack minimums/multiples and volume price breaks per catalog.
    estimateHours: 6,
  },
  buyer_approval_workflow: {
    title: "Set up buyer approval / account-request workflow",
    owner: "channel48",
    estimateHours: 3,
  },
  payment_terms_approval: {
    title: "Define payment terms & order-approval policy",
    owner: "merchant",
    // Net-terms and credit-risk policy is a merchant/finance decision;
    // we configure it once they decide.
    estimateHours: 4,
  },
  tax_exemptions: {
    title: "Collect and apply tax IDs/exemptions per region",
    owner: "merchant",
    // Merchant must gather resale certificates / exemption documentation
    // per region before this can be applied to companies.
    estimateHours: 3,
  },
  wholesale_shipping_rates: {
    title: "Set wholesale shipping & fulfillment rates",
    owner: "channel48",
    estimateHours: 4,
  },
  markets_configured: {
    title: "Configure Shopify Markets for B2B catalogs",
    owner: "channel48",
    estimateHours: 4,
  },
};

// ---------------------------------------------------------------------------
// Illustrative Opportunity Scenario constants
// ---------------------------------------------------------------------------
// All of these feed ONLY the opportunity scenario (never the readiness
// score). Every constant below is an illustrative planning range, not a
// benchmark citation or a guarantee of results — this is stated in the
// engine's returned `assumptionsSummary` as well.

/**
 * Share of a store's existing monthly DTC order count that converts to a
 * "wholesale-equivalent" order once B2B is fully configured and actively
 * sold. Conservative/base range reflects that most brands newly formalizing
 * a wholesale channel see low-single-digit-to-mid-single-digit conversion of
 * their existing order base in year one — illustrative, not a benchmark
 * citation.
 */
export const ADOPTION_RATE_RANGE = {
  CONSERVATIVE: 0.015, // 1.5%
  BASE: 0.04, // 4%
} as const;

/**
 * Wholesale/bulk orders are typically several times larger than a single DTC
 * order (case packs, multi-SKU minimums). Applied as a multiplier on the
 * store's existing DTC average order value. Illustrative multiplier range,
 * not derived from this merchant's actual wholesale pricing.
 */
export const WHOLESALE_AOV_MULTIPLIER = {
  CONSERVATIVE: 1.5,
  BASE: 2.5,
} as const;

/**
 * B2B/wholesale buyers commonly reorder more predictably than one-time DTC
 * shoppers (standing restock orders, negotiated cadences). Applied as an
 * uplift multiplier on top of the adoption-rate x AOV-multiplier estimate.
 * Illustrative, not a guarantee.
 */
export const REORDER_FREQUENCY_MULTIPLIER = {
  CONSERVATIVE: 1.1,
  BASE: 1.4,
} as const;

/**
 * Each additional wholesale pricing/product segment beyond the first widens
 * addressable demand modestly (more buyer types can be served). Capped so
 * an unrealistic segment count can't blow up the estimate.
 */
export const SEGMENT_FACTOR_PER_SEGMENT = 0.05; // +5% per segment
export const SEGMENT_FACTOR_CAP = 5; // segments beyond 5 stop adding factor

/**
 * Plus unlocks customer-specific (per-company) catalog and pricing
 * assignment, which typically improves realized conversion/personalization
 * versus a single shared wholesale catalog. Small, illustrative uplift
 * applied only when the merchant is on Plus.
 */
export const PLUS_TIER_UPLIFT_MULTIPLIER = 1.1; // +10%
