import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { OpportunityScenario as OpportunityScenarioResult } from "@/lib/audit/engine";

interface OpportunityScenarioProps {
  readonly scenario: OpportunityScenarioResult;
}

function formatUsd(amount: number): string {
  return amount.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
}

/**
 * "Illustrative Opportunity Scenario" — deliberately never blended into the
 * configuration readiness score. Every assumption behind the two numbers is
 * listed out in full, not hidden.
 */
export function OpportunityScenario({ scenario }: OpportunityScenarioProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Illustrative Opportunity Scenario &mdash; not a forecast</CardTitle>
        <CardDescription>
          A directional range built from your inputs and the disclosed assumptions below. It is not a
          forecast, guarantee, or professional estimate of actual wholesale revenue.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-ink-200 p-4 dark:border-ink-800">
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-500 dark:text-ink-400">
              Conservative case
            </p>
            <p className="mt-1 text-2xl font-bold text-ink-900 dark:text-white">
              {formatUsd(scenario.conservativeMonthlyRevenueUsd)}
              <span className="text-sm font-normal text-ink-500 dark:text-ink-400">/mo</span>
            </p>
          </div>
          <div className="rounded-lg border border-ink-200 p-4 dark:border-ink-800">
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-500 dark:text-ink-400">
              Base case
            </p>
            <p className="mt-1 text-2xl font-bold text-ink-900 dark:text-white">
              {formatUsd(scenario.baseMonthlyRevenueUsd)}
              <span className="text-sm font-normal text-ink-500 dark:text-ink-400">/mo</span>
            </p>
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-ink-500 dark:text-ink-400">
            Assumptions used
          </p>
          <ul className="mt-2 space-y-2 text-sm text-ink-600 dark:text-ink-300">
            {scenario.assumptionsSummary.map((line) => (
              <li key={line} className="flex gap-2">
                <span aria-hidden className="text-ink-400">
                  &bull;
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
