"use client";

import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { FindingsList } from "@/components/audit/findings-list";
import { OpportunityScenario } from "@/components/audit/opportunity-scenario";
import { PlanTimeline } from "@/components/audit/plan-timeline";
import type { AuditResult, ReadinessBand } from "@/lib/audit/engine";

interface ResultsPanelProps {
  readonly result: AuditResult;
  readonly storeLabel: string;
  readonly onReadyToFix: () => void;
}

interface BandStyle {
  readonly badgeVariant: "destructive" | "warning" | "success";
  readonly indicatorClassName: string;
}

/**
 * Colors keyed off the same ReadinessBand values the engine returns
 * (thresholds live only in lib/audit/assumptions.ts) — never re-derived from
 * a hardcoded score number here.
 */
const BAND_STYLES: Record<ReadinessBand, BandStyle> = {
  "Not Configured": { badgeVariant: "destructive", indicatorClassName: "bg-bad-500" },
  "Partially Configured": { badgeVariant: "destructive", indicatorClassName: "bg-bad-500" },
  "Mostly Ready": { badgeVariant: "warning", indicatorClassName: "bg-warn-500" },
  "Launch Ready": { badgeVariant: "success", indicatorClassName: "bg-good-500" },
};

export function ResultsPanel({ result, storeLabel, onReadyToFix }: ResultsPanelProps) {
  const bandStyle = BAND_STYLES[result.band];

  return (
    <div className="space-y-10">
      <div>
        <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-600 dark:text-brand-300">
          Results for {storeLabel}
        </h2>
        <Card className="mt-3">
          <CardHeader>
            <CardTitle>Configuration Readiness</CardTitle>
            <CardDescription>
              Share of applicable configuration questions confirmed &quot;yes.&quot; Blockers are tracked
              separately below, not folded into this percentage.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-4xl font-bold text-ink-900 dark:text-white">{result.configScore}%</span>
              <Badge variant={bandStyle.badgeVariant}>{result.band}</Badge>
            </div>
            <Progress value={result.configScore} indicatorClassName={bandStyle.indicatorClassName} />
          </CardContent>
        </Card>
      </div>

      {result.blockers.length > 0 ? (
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-ink-900 dark:text-white">
            Hard blockers ({result.blockers.length})
          </h3>
          <p className="text-sm text-ink-500 dark:text-ink-400">
            Tracked separately from the score above &mdash; company buyers cannot place a B2B order at all
            until both hard requirements are resolved.
          </p>
          <div className="space-y-3">
            {result.blockers.map((blocker) => (
              <Card key={blocker.questionId} className="border-bad-500/50">
                <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-start sm:justify-between">
                  <p className="text-sm text-ink-700 dark:text-ink-200">{blocker.message}</p>
                  <Badge variant="destructive" className="w-fit shrink-0">
                    Blocker
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      ) : (
        <p className="text-sm font-medium text-good-600 dark:text-good-500">
          No hard blockers &mdash; both prerequisite checks (company accounts and B2B customer accounts) are
          configured.
        </p>
      )}

      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-ink-900 dark:text-white">Findings</h3>
        <FindingsList findings={result.findings} />
      </div>

      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-ink-900 dark:text-white">Your 48-hour setup plan</h3>
        <PlanTimeline plan={result.plan} />
      </div>

      <OpportunityScenario scenario={result.opportunityScenario} />

      <Card className="border-accent-500/60 bg-accent-500/5">
        <CardHeader>
          <CardTitle>Ready to fix this?</CardTitle>
          <CardDescription>
            Preview what a handoff into a real 48-hour setup sprint looks like. This is a demo form &mdash;
            nothing you enter is sent or stored.
          </CardDescription>
        </CardHeader>
        <CardFooter>
          <Button type="button" variant="accent" size="lg" onClick={onReadyToFix}>
            Ready to fix this?
            <ArrowRight className="h-4 w-4" />
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
