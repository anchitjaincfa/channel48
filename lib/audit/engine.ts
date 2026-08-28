/**
 * Channel48 — Shopify B2B configuration-readiness audit engine.
 *
 * Pure, framework-agnostic, unit-testable functions: no I/O, no
 * console.log, no randomness, no imports beyond ./questions and
 * ./assumptions.
 */

import {
  SCORED_QUESTIONS,
  type AnswerValue,
  type AuditAnswers,
  type QualificationFields,
  type ScoredAnswers,
  type ScoredQuestion,
  type ScoredQuestionId,
} from "./questions";
import {
  ADOPTION_RATE_RANGE,
  PLAN_STEP_LOOKUP,
  PLUS_TIER_UPLIFT_MULTIPLIER,
  REORDER_FREQUENCY_MULTIPLIER,
  SCORE_BAND_THRESHOLDS,
  SEGMENT_FACTOR_CAP,
  SEGMENT_FACTOR_PER_SEGMENT,
  WHOLESALE_AOV_MULTIPLIER,
  type PlanStepOwner,
} from "./assumptions";

export type { PlanStepOwner };

/** Status of a single scored question's finding. */
export type FindingStatus = "ready" | "warning" | "blocker";

export interface Finding {
  readonly questionId: ScoredQuestionId;
  readonly status: FindingStatus;
  /** Plain-language explanation of what's missing and why it matters (or, if ready, confirmation). */
  readonly message: string;
}

export type ReadinessBand =
  | "Not Configured"
  | "Partially Configured"
  | "Mostly Ready"
  | "Launch Ready";

export interface PlanStep {
  readonly questionId: ScoredQuestionId;
  readonly title: string;
  readonly owner: PlanStepOwner;
  readonly estimateHours: number;
  /** Running total of hours across the ordered plan, up to and including this step. */
  readonly cumulativeHours: number;
}

export interface OpportunityScenario {
  /** Always true — a UI-facing flag so this is never rendered as a hard number without the label. */
  readonly isIllustrative: true;
  readonly conservativeMonthlyRevenueUsd: number;
  readonly baseMonthlyRevenueUsd: number;
  /** Exact assumptions used to produce the two numbers above, for transparent rendering. */
  readonly assumptionsSummary: readonly string[];
}

export interface AuditResult {
  /** 0-100: (configured count) / (applicable count) * 100, rounded to the nearest integer. */
  readonly configScore: number;
  readonly band: ReadinessBand;
  /** Findings for the 2 hard-requirement questions, only when unmet ("no" or "unsure"). Tracked separately from configScore. */
  readonly blockers: readonly Finding[];
  /** One finding per applicable scored question (excludes questions answered "not_applicable" or ruled inapplicable by plan tier). */
  readonly findings: readonly Finding[];
  /** Ordered 48-hour remediation plan: blockers first, then other unmet/unsure items. */
  readonly plan: readonly PlanStep[];
  readonly opportunityScenario: OpportunityScenario;
}

/**
 * A question counts toward the applicable denominator unless the merchant
 * answered "not_applicable" OR the question's applicability rule excludes it
 * for this merchant's plan tier (currently: Markets question on Plus).
 */
function isApplicable(question: ScoredQuestion, answer: AnswerValue, qualification: QualificationFields): boolean {
  if (answer === "not_applicable") {
    return false;
  }
  if (question.applicability === "not_applicable_on_plus" && qualification.planTier === "Plus") {
    return false;
  }
  return true;
}

/** Only "yes" counts as configured. "unsure" counts as NOT configured but remains applicable. */
function isConfigured(answer: AnswerValue): boolean {
  return answer === "yes";
}

function buildFinding(question: ScoredQuestion, answer: AnswerValue): Finding {
  if (isConfigured(answer)) {
    return {
      questionId: question.id,
      status: "ready",
      message: `${question.label} is configured. ${question.helpText}`,
    };
  }
  const status: FindingStatus = question.isBlocker ? "blocker" : "warning";
  const prefix =
    answer === "unsure"
      ? "Marked unsure, which is treated as not yet configured for scoring purposes."
      : "Not configured yet.";
  return {
    questionId: question.id,
    status,
    message: `${prefix} ${question.impactIfMissing}`,
  };
}

function getBand(configScore: number): ReadinessBand {
  if (configScore < SCORE_BAND_THRESHOLDS.NOT_CONFIGURED_MAX) {
    return "Not Configured";
  }
  if (configScore < SCORE_BAND_THRESHOLDS.PARTIALLY_CONFIGURED_MAX) {
    return "Partially Configured";
  }
  if (configScore < SCORE_BAND_THRESHOLDS.MOSTLY_READY_MAX) {
    return "Mostly Ready";
  }
  return "Launch Ready";
}

/**
 * Builds the ordered 48-hour plan from unmet applicable questions: blockers
 * first (in canonical question order), then other unmet/unsure items (also
 * in canonical question order), each carrying a running cumulative-hours
 * total.
 */
function buildPlan(unmetQuestions: readonly ScoredQuestion[]): PlanStep[] {
  const blockerQuestions = unmetQuestions.filter((q) => q.isBlocker);
  const nonBlockerQuestions = unmetQuestions.filter((q) => !q.isBlocker);
  const orderedQuestions = [...blockerQuestions, ...nonBlockerQuestions];

  let cumulativeHours = 0;
  return orderedQuestions.map((question) => {
    const stepInfo = PLAN_STEP_LOOKUP[question.id];
    cumulativeHours += stepInfo.estimateHours;
    return {
      questionId: question.id,
      title: stepInfo.title,
      owner: stepInfo.owner,
      estimateHours: stepInfo.estimateHours,
      cumulativeHours,
    };
  });
}

/**
 * Computed ONLY from the unscored qualification fields, using the
 * adoption-rate, wholesale-AOV, and reorder-frequency constants from
 * ./assumptions. Never reads or influences configScore.
 */
function computeOpportunityScenario(qualification: QualificationFields): OpportunityScenario {
  const cappedSegments = Math.min(qualification.wholesaleSegmentCount, SEGMENT_FACTOR_CAP);
  const segmentFactor = 1 + cappedSegments * SEGMENT_FACTOR_PER_SEGMENT;
  const plusUplift = qualification.planTier === "Plus" ? PLUS_TIER_UPLIFT_MULTIPLIER : 1;

  const conservativeOrders = qualification.monthlyOrderCount * ADOPTION_RATE_RANGE.CONSERVATIVE * segmentFactor;
  const baseOrders = qualification.monthlyOrderCount * ADOPTION_RATE_RANGE.BASE * segmentFactor;

  const conservativeMonthlyRevenueUsd = Math.round(
    conservativeOrders *
      qualification.averageOrderValueUsd *
      WHOLESALE_AOV_MULTIPLIER.CONSERVATIVE *
      REORDER_FREQUENCY_MULTIPLIER.CONSERVATIVE *
      plusUplift,
  );
  const baseMonthlyRevenueUsd = Math.round(
    baseOrders *
      qualification.averageOrderValueUsd *
      WHOLESALE_AOV_MULTIPLIER.BASE *
      REORDER_FREQUENCY_MULTIPLIER.BASE *
      plusUplift,
  );

  const assumptionsSummary: string[] = [
    `Conservative case: ${(ADOPTION_RATE_RANGE.CONSERVATIVE * 100).toFixed(1)}% of your ~${qualification.monthlyOrderCount.toLocaleString()} monthly DTC orders convert to wholesale-equivalent orders, each averaging ${WHOLESALE_AOV_MULTIPLIER.CONSERVATIVE}x your DTC AOV ($${qualification.averageOrderValueUsd.toLocaleString()}), reordering at ${REORDER_FREQUENCY_MULTIPLIER.CONSERVATIVE}x frequency.`,
    `Base case: ${(ADOPTION_RATE_RANGE.BASE * 100).toFixed(1)}% of monthly DTC orders convert, each averaging ${WHOLESALE_AOV_MULTIPLIER.BASE}x DTC AOV, reordering at ${REORDER_FREQUENCY_MULTIPLIER.BASE}x frequency.`,
    `Adjusted for ${qualification.wholesaleSegmentCount} wholesale pricing segment(s) requested: +${((segmentFactor - 1) * 100).toFixed(0)}% addressable-demand factor (capped at ${SEGMENT_FACTOR_CAP} segments).`,
    ...(qualification.planTier === "Plus"
      ? [
          `Plus plan detected: +${((PLUS_TIER_UPLIFT_MULTIPLIER - 1) * 100).toFixed(0)}% uplift applied to reflect Plus-only customer-specific catalog/pricing capability.`,
        ]
      : []),
    `Your current monthly DTC revenue ($${qualification.monthlyDtcRevenueUsd.toLocaleString()}) and order volume are used only as the scaling baseline for this range — they are not a promise of results.`,
    "This is an illustrative scenario only, not a forecast, guarantee, or professional estimate of actual wholesale revenue.",
  ];

  return {
    isIllustrative: true,
    conservativeMonthlyRevenueUsd,
    baseMonthlyRevenueUsd,
    assumptionsSummary,
  };
}

/**
 * Runs the full Channel48 configuration-readiness audit against a
 * merchant's answers. Pure function: same input always produces the same
 * output.
 */
export function runAudit(auditAnswers: AuditAnswers): AuditResult {
  const { answers, qualification } = auditAnswers;

  const applicableQuestions = SCORED_QUESTIONS.filter((question) =>
    isApplicable(question, getAnswer(answers, question.id), qualification),
  );

  const configuredCount = applicableQuestions.filter((question) => isConfigured(getAnswer(answers, question.id))).length;
  const applicableCount = applicableQuestions.length;
  const configScore = applicableCount === 0 ? 0 : Math.round((configuredCount / applicableCount) * 100);
  const band = getBand(configScore);

  const findings: Finding[] = applicableQuestions.map((question) => buildFinding(question, getAnswer(answers, question.id)));
  const blockers: Finding[] = findings.filter((finding) => finding.status === "blocker");

  const unmetQuestions = applicableQuestions.filter((question) => !isConfigured(getAnswer(answers, question.id)));
  const plan = buildPlan(unmetQuestions);

  const opportunityScenario = computeOpportunityScenario(qualification);

  return {
    configScore,
    band,
    blockers,
    findings,
    plan,
    opportunityScenario,
  };
}

function getAnswer(answers: ScoredAnswers, id: ScoredQuestionId): AnswerValue {
  return answers[id];
}
