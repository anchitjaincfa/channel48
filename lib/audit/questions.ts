/**
 * Channel48 — Shopify B2B configuration-readiness audit.
 *
 * Pure typed data: the 9 scored configuration-readiness questions and the
 * 4 (expanded to 7 concrete fields) unscored qualification fields.
 *
 * This file holds NO scoring/plan/opportunity logic — see ./engine.ts for
 * that, and ./assumptions.ts for every numeric constant the engine uses.
 */

/** Answer a merchant can give to a scored configuration-readiness question. */
export type AnswerValue = "yes" | "no" | "unsure" | "not_applicable";

/** Shopify plan tiers. B2B is available on all four; feature depth differs. */
export type PlanTier = "Basic" | "Grow" | "Advanced" | "Plus";

/**
 * Governs whether a scored question counts toward the applicable denominator
 * (`applicable = total scored questions - not_applicable/inapplicable`).
 *
 * - "always": applicable on every plan tier.
 * - "not_applicable_on_plus": excluded from scoring when the merchant is on
 *   Plus. Basic/Grow/Advanced B2B catalogs must be linked to a Shopify
 *   Markets market to check out correctly; Plus stores assign markets at the
 *   company level and don't depend on this the same way.
 */
export type ApplicabilityRule = "always" | "not_applicable_on_plus";

export type ScoredQuestionId =
  | "company_accounts"
  | "b2b_customer_accounts"
  | "catalogs_assigned"
  | "quantity_rules_pricing"
  | "buyer_approval_workflow"
  | "payment_terms_approval"
  | "tax_exemptions"
  | "wholesale_shipping_rates"
  | "markets_configured";

export interface ScoredQuestion {
  readonly id: ScoredQuestionId;
  /** Short label for UI display (question list, findings list). */
  readonly label: string;
  /** One-sentence explanation of the real Shopify mechanic, in plain language. */
  readonly helpText: string;
  /** Plain-language explanation of what's missing and why it matters, used to build findings. */
  readonly impactIfMissing: string;
  /** True only for the two hard-requirement questions (#1 and #2). */
  readonly isBlocker: boolean;
  /** Whether/when this question counts toward the scoring denominator. */
  readonly applicability: ApplicabilityRule;
}

/**
 * The 9 scored configuration-readiness questions, in canonical order. Order
 * matters: it's the order findings and the 48-hour plan are built in
 * (blockers surface first because #1 and #2 are the two blocker questions).
 */
export const SCORED_QUESTIONS: readonly ScoredQuestion[] = [
  {
    id: "company_accounts",
    label: "Company accounts & locations created",
    helpText:
      'Shopify B2B organizes wholesale buyers as "companies" with one or more "locations" (each a shippable/billable address) — company accounts are the foundation every other B2B feature attaches to.',
    impactIfMissing:
      "Without company and location records, there's nothing to assign catalogs, price lists, payment terms, or tax exemptions to — every other B2B setting is blocked or meaningless until this exists.",
    isBlocker: true,
    applicability: "always",
  },
  {
    id: "b2b_customer_accounts",
    label: "New customer accounts activated for B2B",
    helpText:
      "Shopify's B2B functionality only works once the new customer accounts experience is enabled with B2B switched on (Settings > Customer accounts) — the legacy classic accounts flow can't serve company buyers.",
    impactIfMissing:
      "This is a hard prerequisite: until B2B is switched on for the new customer accounts experience, company buyers can't log in, see wholesale pricing, or place B2B orders at all, no matter what else is configured.",
    isBlocker: true,
    applicability: "always",
  },
  {
    id: "catalogs_assigned",
    label: "Catalogs assigned for wholesale",
    helpText:
      "A Shopify catalog is a named set of products plus a price list — for B2B you build one or more wholesale catalogs and assign them to specific companies or to all companies.",
    impactIfMissing:
      "Without an assigned catalog, company buyers either see retail-only pricing or nothing purchasable in their account, since catalogs are how Shopify determines what a company can buy and at what price.",
    isBlocker: false,
    applicability: "always",
  },
  {
    id: "quantity_rules_pricing",
    label: "Quantity rules / volume (tiered) pricing configured",
    helpText:
      "Within a B2B catalog you can set minimum/maximum/multiple-of quantity rules and volume (tiered) pricing breaks so buyers automatically see per-unit discounts at higher order quantities.",
    impactIfMissing:
      "Without quantity rules or volume pricing, wholesale buyers only ever see flat unit pricing with no case-pack or bulk-quantity logic, which undercuts the basic value proposition of buying wholesale.",
    isBlocker: false,
    applicability: "always",
  },
  {
    id: "buyer_approval_workflow",
    label: "Buyer approval / account-request workflow set up",
    helpText:
      "Shopify can show a company account request form on your storefront and route new applicants through a review/approval step before they can order, rather than granting accounts automatically.",
    impactIfMissing:
      "Without an approval workflow, you either have no channel for new wholesale prospects to apply through, or you're manually creating every company/location/customer with no gatekeeping on who gets wholesale terms.",
    isBlocker: false,
    applicability: "always",
  },
  {
    id: "payment_terms_approval",
    label: "Payment terms + order-approval policy configured",
    helpText:
      "Companies can be assigned net payment terms (e.g. net 30) at checkout, and orders can be routed through a purchase-order or order-approval step before fulfillment, both set per company or location.",
    impactIfMissing:
      "Without payment terms and an approval policy, every wholesale order defaults to pay-now checkout with no credit terms and no internal review step, which is a dealbreaker for most B2B buyers who expect net terms.",
    isBlocker: false,
    applicability: "always",
  },
  {
    id: "tax_exemptions",
    label: "Tax IDs / exemptions handled per selling region",
    helpText:
      "Shopify lets you record a company's tax registration or exemption status per selling region/location, so applicable orders are correctly taxed or exempted at checkout instead of using standard retail tax rules.",
    impactIfMissing:
      "Without region-specific tax exemption handling, resellers and exempt buyers get charged sales tax they shouldn't owe (or exemptions are applied where they shouldn't be), creating compliance and invoicing cleanup later.",
    isBlocker: false,
    applicability: "always",
  },
  {
    id: "wholesale_shipping_rates",
    label: "Wholesale shipping / fulfillment rates set",
    helpText:
      "B2B orders can use their own shipping profiles and rates (e.g. freight, pallet, or negotiated-carrier pricing) distinct from the DTC storefront's shipping rates.",
    impactIfMissing:
      "Without dedicated wholesale shipping rates, bulk B2B orders get quoted retail parcel rates that don't reflect freight economics, which either erodes margin or produces checkout shipping costs buyers won't accept.",
    isBlocker: false,
    applicability: "always",
  },
  {
    id: "markets_configured",
    label: "Shopify Markets configured for B2B catalogs",
    helpText:
      "On Basic, Grow, and Advanced plans, a wholesale catalog must be linked to a Shopify Markets market (covering the currency, countries, and domain buyers see) for company buyers in that region to check out correctly.",
    impactIfMissing:
      "Without a Markets/catalog link, buyers outside your default market can hit the wrong currency, missing products, or checkout errors — Plus stores handle this differently via company-level market assignment, so this only blocks Basic/Grow/Advanced merchants.",
    isBlocker: false,
    applicability: "not_applicable_on_plus",
  },
];

/** A merchant's answers to all 9 scored questions, keyed by question id. */
export type ScoredAnswers = Readonly<Record<ScoredQuestionId, AnswerValue>>;

/**
 * Unscored qualification/commercial-fit fields. These NEVER feed
 * `configScore` — they only feed the illustrative opportunity scenario and
 * give the 48-hour plan business context (e.g. how many pricing segments to
 * build catalogs for).
 */
export interface QualificationFields {
  readonly planTier: PlanTier;
  readonly monthlyDtcRevenueUsd: number;
  readonly averageOrderValueUsd: number;
  readonly monthlyOrderCount: number;
  /** Number of distinct wholesale pricing/product segments the merchant needs. */
  readonly wholesaleSegmentCount: number;
  /**
   * Whether customer-specific pricing / direct catalog assignment to
   * individual companies (as opposed to catalog assignment to a broad group)
   * is required. Note: true customer-specific (per-company) catalog
   * assignment down to individual companies/locations is Plus-only
   * functionality in Shopify B2B.
   */
  readonly needsCustomerSpecificPricing: boolean;
  /** Existing wholesale customers who would need to be migrated in. Default 0. */
  readonly existingWholesaleCustomerCount: number;
}

/** The full input to `runAudit`: scored answers + unscored qualification fields. */
export interface AuditAnswers {
  readonly answers: ScoredAnswers;
  readonly qualification: QualificationFields;
}
