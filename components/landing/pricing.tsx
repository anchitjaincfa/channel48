import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Setup Sprint",
    price: "$2,000",
    period: "flat fee",
    description:
      "The core offer: a 48-hour setup sprint once access and your inputs are complete.",
    features: [
      "Company accounts & locations configured",
      "Catalogs, quantity rules & tiered pricing",
      "Buyer approval / account-request workflow",
      "Payment terms & order-approval policy",
      "Tax handling per selling region",
      "Wholesale shipping & fulfillment rates",
    ],
    cta: { label: "Get your free audit", href: "/audit" },
    highlight: true,
  },
  {
    name: "Management Retainer",
    price: "From $750",
    period: "/mo, optional",
    description:
      "For merchants who want their B2B channel maintained after the sprint — new companies onboarded, pricing kept current, issues fixed.",
    features: [
      "New company account onboarding",
      "Catalog & pricing maintenance",
      "Monitoring for config drift",
      "Priority support for wholesale issues",
    ],
    cta: { label: "Talk about ongoing management", href: "/audit" },
    highlight: false,
  },
  {
    name: "Growth Partner",
    price: "Rev-share",
    period: "on incremental wholesale growth, optional",
    description:
      "For merchants who want us aligned with results: pricing tied to growth in wholesale revenue after the sprint, not a flat retainer.",
    features: [
      "Ongoing catalog & pricing strategy",
      "Ongoing configuration management included",
      "Aligned incentives on wholesale growth",
      "Structured after the audit, based on your baseline",
    ],
    cta: { label: "See if it fits", href: "/audit" },
    highlight: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-4xl">
          Pricing
        </h2>
        <p className="mt-4 text-ink-600 dark:text-ink-300">
          One flat fee for the setup sprint. Two optional paths after that,
          depending on how hands-off you want to be.
        </p>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`flex flex-col rounded-lg border p-6 ${
              plan.highlight
                ? "border-brand-600 bg-white shadow-md ring-1 ring-brand-600 dark:bg-ink-900"
                : "border-ink-200 bg-white dark:border-ink-800 dark:bg-ink-900"
            }`}
          >
            <h3 className="text-lg font-semibold text-ink-900 dark:text-white">
              {plan.name}
            </h3>
            <p className="mt-2 text-sm text-ink-600 dark:text-ink-300">
              {plan.description}
            </p>
            <div className="mt-4 flex items-baseline gap-1">
              <span className="text-3xl font-bold text-ink-900 dark:text-white">
                {plan.price}
              </span>
              <span className="text-sm text-ink-500 dark:text-ink-400">
                {plan.period}
              </span>
            </div>
            <ul className="mt-6 flex-1 space-y-3 text-sm text-ink-600 dark:text-ink-300">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-good-500" />
                  {feature}
                </li>
              ))}
            </ul>
            <Button
              asChild
              className="mt-6"
              variant={plan.highlight ? "accent" : "outline"}
            >
              <Link href={plan.cta.href}>{plan.cta.label}</Link>
            </Button>
          </div>
        ))}
      </div>

      <p className="mx-auto mt-8 max-w-2xl text-center text-xs text-ink-500 dark:text-ink-400">
        The management retainer and growth-partner tiers are optional and
        scoped after the setup sprint, based on your store. Neither is
        required to work with Channel48.
      </p>
    </section>
  );
}
