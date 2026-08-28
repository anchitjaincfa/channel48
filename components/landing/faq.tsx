const faqs = [
  {
    question: "Is this affiliated with Shopify?",
    answer:
      "No. Channel48 is an independent service and isn't affiliated with, endorsed by, or operated by Shopify Inc. We build on Shopify's public B2B feature set.",
  },
  {
    question: "Do I need Shopify Plus?",
    answer:
      "No — that's the point. Shopify B2B is available on every plan now: Basic, Grow, Advanced, and Plus. Some advanced features, like customer-specific pricing and direct catalog assignment to individual companies, are Plus-only, but company accounts, catalogs, and tiered pricing work on any plan.",
  },
  {
    question: "How does the free audit work?",
    answer:
      "Answer a short set of questions about your current Shopify B2B configuration, or open the seeded sample store if you'd rather see the report format first. Either way you get a scored readiness report instantly — nothing is submitted or stored.",
  },
  {
    question: "What if my store isn't eligible yet?",
    answer:
      "B2B can be enabled from the Shopify admin on any plan — there's no separate approval or eligibility gate to clear first. The audit tells you exactly what's missing before you enable it, so you're not configuring blind.",
  },
  {
    question: "What happens after I run the audit?",
    answer:
      "You get your report and plan immediately. If you want Channel48 to run the setup sprint, you can reach out from there — the audit itself doesn't collect your information or promise a follow-up.",
  },
];

export function FAQ() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-4xl">
          Frequently asked questions
        </h2>
      </div>

      <div className="mt-10 divide-y divide-ink-200 dark:divide-ink-800">
        {faqs.map((faq) => (
          <details key={faq.question} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-ink-900 marker:content-none dark:text-white">
              {faq.question}
              <span
                className="shrink-0 text-xl leading-none text-ink-400 transition-transform group-open:rotate-45"
                aria-hidden="true"
              >
                +
              </span>
            </summary>
            <p className="mt-3 text-sm text-ink-600 dark:text-ink-300">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
