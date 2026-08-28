import { AlertTriangle, CheckCircle2, XCircle, type LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { Finding, FindingStatus } from "@/lib/audit/engine";
import { SCORED_QUESTIONS } from "@/lib/audit/questions";

interface FindingsListProps {
  readonly findings: readonly Finding[];
}

interface StatusConfig {
  readonly label: string;
  readonly badgeVariant: "success" | "warning" | "destructive";
  readonly icon: LucideIcon;
  readonly iconClassName: string;
}

const STATUS_CONFIG: Record<FindingStatus, StatusConfig> = {
  ready: {
    label: "Ready",
    badgeVariant: "success",
    icon: CheckCircle2,
    iconClassName: "text-good-500",
  },
  warning: {
    label: "Needs attention",
    badgeVariant: "warning",
    icon: AlertTriangle,
    iconClassName: "text-warn-500",
  },
  blocker: {
    label: "Blocker",
    badgeVariant: "destructive",
    icon: XCircle,
    iconClassName: "text-bad-500",
  },
};

const LABEL_BY_QUESTION_ID = new Map(SCORED_QUESTIONS.map((question) => [question.id, question.label]));

/** One row per applicable scored question: status icon/badge + the plain-language explanation. */
export function FindingsList({ findings }: FindingsListProps) {
  return (
    <div className="space-y-3">
      {findings.map((finding) => {
        const config = STATUS_CONFIG[finding.status];
        const Icon = config.icon;
        return (
          <Card key={finding.questionId}>
            <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-3">
                <Icon className={cn("mt-0.5 h-5 w-5 shrink-0", config.iconClassName)} aria-hidden />
                <div>
                  <p className="font-medium text-ink-900 dark:text-ink-50">
                    {LABEL_BY_QUESTION_ID.get(finding.questionId)}
                  </p>
                  <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">{finding.message}</p>
                </div>
              </div>
              <Badge variant={config.badgeVariant} className="w-fit shrink-0 sm:ml-4">
                {config.label}
              </Badge>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
