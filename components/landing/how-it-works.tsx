import { ClipboardList, FileBarChart, Hammer, TrendingUp } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Run the free audit",
    body: "Answer questions about your current Shopify B2B setup, or open a seeded sample store if you just want to see the report first.",
  },
  {
    number: "02",
    icon: FileBarChart,
    title: "Get your scored readiness report",
    body: "See a configuration-readiness score, the specific checks you're missing, any hard blockers, and a concrete 48-hour sprint plan built from your answers.",
  },
  {
    number: "03",
    icon: Hammer,
    title: "Channel48 runs the setup sprint",
    body: "Once access and your inputs are complete, we configure company accounts, catalogs, pricing, payment terms, tax handling, and shipping — a 48-hour setup sprint, not a multi-month project.",
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "Optional ongoing management",
    body: "Keep the channel running with an optional management retainer, or move to a growth partnership priced on incremental wholesale revenue.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-4xl">
          How it works
        </h2>
        <p className="mt-4 text-ink-600 dark:text-ink-300">
          Free audit first. Paid work only starts once you&rsquo;ve seen exactly
          what&rsquo;s missing.
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(({ number, icon: Icon, title, body }) => (
          <div
            key={number}
            className="relative rounded-lg border border-ink-200 bg-white p-6 dark:border-ink-800 dark:bg-ink-900"
          >
            <span className="text-4xl font-bold text-ink-100 dark:text-ink-800" aria-hidden="true">
              {number}
            </span>
            <div className="-mt-6 flex h-10 w-10 items-center justify-center rounded-md bg-brand-600 text-white">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-ink-900 dark:text-white">
              {title}
            </h3>
            <p className="mt-2 text-sm text-ink-600 dark:text-ink-300">
              {body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
