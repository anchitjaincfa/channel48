"use client";

import type { FormEvent } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  SCORED_QUESTIONS,
  type AnswerValue,
  type PlanTier,
  type QualificationFields,
  type ScoredAnswers,
  type ScoredQuestionId,
} from "@/lib/audit/questions";

const PLAN_TIERS: readonly PlanTier[] = ["Basic", "Grow", "Advanced", "Plus"];

interface QuestionFormProps {
  readonly answers: ScoredAnswers;
  readonly qualification: QualificationFields;
  readonly onAnswerChange: (id: ScoredQuestionId, value: AnswerValue) => void;
  readonly onQualificationChange: (patch: Partial<QualificationFields>) => void;
  readonly onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

interface NumberFieldProps {
  readonly id: string;
  readonly value: number;
  readonly onChange: (value: number) => void;
  readonly placeholder?: string;
  readonly className?: string;
}

/** Plain numeric input: empty display at 0 (so the placeholder shows), coerced to a non-negative number on change. */
function NumberField({ id, value, onChange, placeholder, className }: NumberFieldProps) {
  return (
    <Input
      id={id}
      type="number"
      min={0}
      step="1"
      inputMode="numeric"
      className={className}
      value={value === 0 ? "" : value}
      placeholder={placeholder}
      onChange={(event) => {
        const parsed = Number(event.target.value);
        onChange(event.target.value === "" || !Number.isFinite(parsed) ? 0 : Math.max(0, parsed));
      }}
    />
  );
}

/** Same as NumberField, with a visual "$" prefix for dollar-denominated fields. */
function DollarField(props: NumberFieldProps) {
  return (
    <div className="relative">
      <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-ink-400">
        $
      </span>
      <NumberField {...props} className="pl-7" />
    </div>
  );
}

export function QuestionForm({
  answers,
  qualification,
  onAnswerChange,
  onQualificationChange,
  onSubmit,
}: QuestionFormProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-10">
      <Card>
        <CardHeader>
          <CardTitle>1. Configuration checklist</CardTitle>
          <CardDescription>
            Answer honestly &mdash; &quot;unsure&quot; is a valid, common answer, and it is scored the same
            as &quot;not yet configured.&quot;
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-8">
            {SCORED_QUESTIONS.map((question) => {
              const allowNotApplicable =
                question.applicability === "not_applicable_on_plus" && qualification.planTier === "Plus";
              return (
                <div
                  key={question.id}
                  className="border-b border-ink-200 pb-6 last:border-0 last:pb-0 dark:border-ink-800"
                >
                  <Label htmlFor={question.id} className="text-base">
                    {question.label}
                  </Label>
                  <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">{question.helpText}</p>
                  <RadioGroup
                    id={question.id}
                    className="mt-3"
                    value={answers[question.id]}
                    onValueChange={(value) => onAnswerChange(question.id, value as AnswerValue)}
                  >
                    <RadioGroupItem value="yes">Yes</RadioGroupItem>
                    <RadioGroupItem value="no">No</RadioGroupItem>
                    <RadioGroupItem value="unsure">Unsure</RadioGroupItem>
                    {allowNotApplicable && (
                      <RadioGroupItem value="not_applicable">Not applicable</RadioGroupItem>
                    )}
                  </RadioGroup>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>2. A little context</CardTitle>
          <CardDescription>
            This never affects your readiness score above &mdash; it only shapes the 48-hour plan and the
            illustrative opportunity scenario further down.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="plan-tier">Shopify plan</Label>
              <Select
                value={qualification.planTier}
                onValueChange={(value) => onQualificationChange({ planTier: value as PlanTier })}
              >
                <SelectTrigger id="plan-tier">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PLAN_TIERS.map((tier) => (
                    <SelectItem key={tier} value={tier}>
                      {tier}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="monthly-dtc-revenue">Monthly DTC revenue</Label>
              <DollarField
                id="monthly-dtc-revenue"
                value={qualification.monthlyDtcRevenueUsd}
                onChange={(value) => onQualificationChange({ monthlyDtcRevenueUsd: value })}
                placeholder="0"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="average-order-value">Average order value</Label>
              <DollarField
                id="average-order-value"
                value={qualification.averageOrderValueUsd}
                onChange={(value) => onQualificationChange({ averageOrderValueUsd: value })}
                placeholder="0"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="monthly-order-count">Monthly order count</Label>
              <NumberField
                id="monthly-order-count"
                value={qualification.monthlyOrderCount}
                onChange={(value) => onQualificationChange({ monthlyOrderCount: value })}
                placeholder="0"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="wholesale-segment-count">Wholesale pricing/product segments needed</Label>
              <NumberField
                id="wholesale-segment-count"
                value={qualification.wholesaleSegmentCount}
                onChange={(value) => onQualificationChange({ wholesaleSegmentCount: value })}
                placeholder="1"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="existing-wholesale-customers">Existing wholesale customers to migrate</Label>
              <NumberField
                id="existing-wholesale-customers"
                value={qualification.existingWholesaleCustomerCount}
                onChange={(value) => onQualificationChange({ existingWholesaleCustomerCount: value })}
                placeholder="0"
              />
            </div>

            <div className="space-y-2 sm:col-span-2">
              <Label>Do you need customer-specific pricing?</Label>
              <p className="text-sm text-ink-500 dark:text-ink-400">
                Note: true customer-specific (per-company) catalog and price-list assignment down to
                individual companies or locations is Plus-only functionality in Shopify B2B.
              </p>
              <RadioGroup
                value={qualification.needsCustomerSpecificPricing ? "yes" : "no"}
                onValueChange={(value) =>
                  onQualificationChange({ needsCustomerSpecificPricing: value === "yes" })
                }
              >
                <RadioGroupItem value="yes">Yes</RadioGroupItem>
                <RadioGroupItem value="no">No</RadioGroupItem>
              </RadioGroup>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-center">
        <Button type="submit" variant="accent" size="lg">
          Run my audit
        </Button>
      </div>
    </form>
  );
}
