"use client";

import { useRouter } from "next/navigation";
import { ResultsPanel } from "@/components/audit/results-panel";
import type { AuditResult } from "@/lib/audit/engine";

interface SampleResultsPanelProps {
  readonly result: AuditResult;
  readonly storeLabel: string;
}

/**
 * Thin client wrapper around `ResultsPanel` for the static `/audit/sample`
 * page.
 *
 * `ResultsPanel.onReadyToFix` is a function prop, and functions can't cross
 * the server-to-client boundary — a Server Component page can't hand it an
 * inline callback the way the interactive `/audit` page (itself a Client
 * Component) does. This wrapper supplies the callback from inside the client
 * boundary instead. It also makes a sample-specific product choice: showing
 * the interactive `HandoffForm` here would be a dead end (there's no real
 * store or in-progress audit behind this page), so "Ready to fix this?"
 * routes the visitor to `/audit` to run their own audit instead.
 */
export function SampleResultsPanel({ result, storeLabel }: SampleResultsPanelProps) {
  const router = useRouter();

  return <ResultsPanel result={result} storeLabel={storeLabel} onReadyToFix={() => router.push("/audit")} />;
}
