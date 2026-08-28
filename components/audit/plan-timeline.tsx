import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { PlanStep } from "@/lib/audit/engine";
import { SCORED_QUESTIONS } from "@/lib/audit/questions";

interface PlanTimelineProps {
  readonly plan: readonly PlanStep[];
}

const LABEL_BY_QUESTION_ID = new Map(SCORED_QUESTIONS.map((question) => [question.id, question.label]));

/** Ordered 48-hour remediation plan, blockers first, each carrying an hour range and a running total. */
export function PlanTimeline({ plan }: PlanTimelineProps) {
  if (plan.length === 0) {
    return (
      <Card>
        <CardContent className="p-6 text-sm text-ink-600 dark:text-ink-300">
          Every applicable question is already configured &mdash; there&apos;s no remediation work left in
          the 48-hour plan.
        </CardContent>
      </Card>
    );
  }

  const totalHours = plan[plan.length - 1]?.cumulativeHours ?? 0;

  return (
    <div className="space-y-4">
      <ol className="space-y-3">
        {plan.map((step, index) => {
          const startHour = step.cumulativeHours - step.estimateHours;
          return (
            <li key={step.questionId}>
              <Card>
                <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-700 dark:bg-brand-900 dark:text-brand-200">
                      {index + 1}
                    </span>
                    <div>
                      <p className="font-medium text-ink-900 dark:text-ink-50">{step.title}</p>
                      <p className="text-xs uppercase tracking-wide text-ink-400">
                        {LABEL_BY_QUESTION_ID.get(step.questionId)}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2 sm:flex-col sm:items-end sm:gap-1">
                    <Badge variant={step.owner === "channel48" ? "default" : "outline"}>
                      {step.owner === "channel48" ? "Channel48" : "You"}
                    </Badge>
                    <span className="text-xs text-ink-500 dark:text-ink-400">
                      Hour {startHour}&ndash;{step.cumulativeHours} (+{step.estimateHours}h)
                    </span>
                  </div>
                </CardContent>
              </Card>
            </li>
          );
        })}
      </ol>
      <p className="text-sm font-medium text-ink-700 dark:text-ink-200">
        Total estimated effort: {totalHours} hours across {plan.length} step{plan.length === 1 ? "" : "s"}{" "}
        &mdash; inside the 48-hour sprint window.
      </p>
    </div>
  );
}
