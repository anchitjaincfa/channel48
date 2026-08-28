import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SampleResultsPanel } from "@/components/audit/sample-results-panel";
import { runAudit } from "@/lib/audit/engine";
import { SAMPLE_STORE_ANSWERS, SAMPLE_STORE_NAME } from "@/lib/audit/sample-store";

export const metadata: Metadata = {
  title: "Sample Shopify B2B Readiness Audit",
  description:
    "See exactly what a Channel48 Shopify B2B configuration-readiness audit looks like: score, findings, a 48-hour setup plan, and an illustrative opportunity scenario, using a seeded example store.",
};

/**
 * Static preview of the audit results screen (Step 2 of the interactive
 * `/audit` flow) for one seeded example store. No questionnaire, no handoff
 * form — this is a Server Component: `runAudit` is a pure function called
 * directly at render time against the fixed `SAMPLE_STORE_ANSWERS`, so the
 * whole page is static.
 */
export default function AuditSamplePage() {
  const result = runAudit(SAMPLE_STORE_ANSWERS);

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wide text-ink-600 dark:border-ink-800 dark:bg-ink-900 dark:text-ink-300">
          Sample audit
        </span>
        <h1 className="mt-6 text-3xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-4xl">
          Sample audit: {SAMPLE_STORE_NAME}
        </h1>
        <p className="mt-4 text-lg text-ink-600 dark:text-ink-300">
          This is a demo, not your real store. It shows what your results would look like &mdash; using a
          seeded example store&apos;s answers &mdash; so you can see the score, findings, 48-hour setup
          plan, and opportunity scenario before running your own audit.
        </p>
        <div className="mt-8 flex justify-center">
          <Button asChild size="lg" variant="accent">
            <Link href="/audit">
              Run your own free audit
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-3xl">
        <SampleResultsPanel result={result} storeLabel={SAMPLE_STORE_NAME} />
      </div>
    </div>
  );
}
