import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const proofPoints = [
  "Free, scored in minutes",
  "No Shopify data access required",
  "Built on Shopify's own B2B configuration surface",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-brand-100 via-transparent to-transparent dark:from-brand-950/40" />
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wide text-ink-600 dark:border-ink-800 dark:bg-ink-900 dark:text-ink-300">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent-500 text-[10px] font-bold text-ink-950">
              48
            </span>
            Shopify B2B setup, done for you
          </span>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-5xl md:text-6xl">
            Turn on Shopify B2B the right way.{" "}
            <span className="text-brand-600 dark:text-brand-300">
              Done for you, in a 48-hour sprint.
            </span>
          </h1>

          <p className="mt-6 text-lg text-ink-600 dark:text-ink-300 sm:text-xl">
            Shopify opened B2B to every plan — but company accounts, payment
            terms, catalogs, tiered pricing, and tax handling still take real
            configuration work, and Shopify&apos;s own docs don&apos;t walk
            you through it. Channel48 audits your setup for free, then runs a
            48-hour setup sprint once access and your inputs are complete.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg" variant="accent">
              <Link href="/audit">
                Get your free readiness audit
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="ghost">
              <Link href="/audit/sample">See a sample audit</Link>
            </Button>
          </div>

          <ul className="mt-10 flex flex-col items-center justify-center gap-3 text-sm text-ink-500 dark:text-ink-400 sm:flex-row sm:gap-6">
            {proofPoints.map((point) => (
              <li key={point} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-good-500" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
