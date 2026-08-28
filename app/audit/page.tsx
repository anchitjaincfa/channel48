"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { HandoffForm } from "@/components/audit/handoff-form";
import { QuestionForm } from "@/components/audit/question-form";
import { ResultsPanel } from "@/components/audit/results-panel";
import { SampleStoreCard } from "@/components/audit/sample-store-card";
import { runAudit, type AuditResult } from "@/lib/audit/engine";
import {
  SCORED_QUESTIONS,
  type AnswerValue,
  type AuditAnswers,
  type QualificationFields,
  type ScoredAnswers,
  type ScoredQuestionId,
} from "@/lib/audit/questions";
import { SAMPLE_STORE_ANSWERS, SAMPLE_STORE_NAME } from "@/lib/audit/sample-store";

const DEFAULT_QUALIFICATION: QualificationFields = {
  planTier: "Grow",
  monthlyDtcRevenueUsd: 0,
  averageOrderValueUsd: 0,
  monthlyOrderCount: 0,
  wholesaleSegmentCount: 1,
  needsCustomerSpecificPricing: false,
  existingWholesaleCustomerCount: 0,
};

/** Every scored question defaults to "unsure" — a safe, valid answer the engine treats as not-yet-configured. */
function buildDefaultAnswers(): ScoredAnswers {
  const defaults = {} as Record<ScoredQuestionId, AnswerValue>;
  for (const question of SCORED_QUESTIONS) {
    defaults[question.id] = "unsure";
  }
  return defaults;
}

export default function AuditPage() {
  const [answers, setAnswers] = useState<ScoredAnswers>(buildDefaultAnswers);
  const [qualification, setQualification] = useState<QualificationFields>(DEFAULT_QUALIFICATION);
  const [result, setResult] = useState<AuditResult | null>(null);
  const [storeLabel, setStoreLabel] = useState("your store");
  const [showHandoff, setShowHandoff] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (result) {
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [result]);

  function handleAnswerChange(id: ScoredQuestionId, value: AnswerValue) {
    setAnswers((previous) => ({ ...previous, [id]: value }));
  }

  function handleQualificationChange(patch: Partial<QualificationFields>) {
    setQualification((previous) => ({ ...previous, ...patch }));
  }

  function handleLoadSample() {
    setAnswers(SAMPLE_STORE_ANSWERS.answers);
    setQualification(SAMPLE_STORE_ANSWERS.qualification);
    setResult(runAudit(SAMPLE_STORE_ANSWERS));
    setStoreLabel(SAMPLE_STORE_NAME);
    setShowHandoff(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const auditAnswers: AuditAnswers = { answers, qualification };
    setResult(runAudit(auditAnswers));
    setStoreLabel("your store");
    setShowHandoff(false);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-3xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-4xl">
          Free Shopify B2B configuration readiness audit
        </h1>
        <p className="mt-4 text-lg text-ink-600 dark:text-ink-300">
          Answer 9 configuration questions and a little business context. Nothing is sent to a server and
          nothing is stored &mdash; the score, findings, plan, and opportunity scenario are all computed
          right here in your browser.
        </p>
      </div>

      <div className="mx-auto mt-12 max-w-3xl">
        <SampleStoreCard onLoadSample={handleLoadSample} />

        <QuestionForm
          answers={answers}
          qualification={qualification}
          onAnswerChange={handleAnswerChange}
          onQualificationChange={handleQualificationChange}
          onSubmit={handleSubmit}
        />

        {result && (
          <div ref={resultsRef} className="mt-16 space-y-10 scroll-mt-8">
            <ResultsPanel result={result} storeLabel={storeLabel} onReadyToFix={() => setShowHandoff(true)} />
            {showHandoff && <HandoffForm />}
          </div>
        )}
      </div>
    </div>
  );
}
