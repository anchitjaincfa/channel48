import { AlertTriangle, LayoutGrid, Wrench } from "lucide-react";

const cards = [
  {
    icon: LayoutGrid,
    title: "B2B is open to everyone now",
    body: "As of Shopify's April 2026 expansion, B2B features ship on every plan — Basic, Grow, Advanced, and Plus. Feature depth (like customer-specific pricing and direct catalog assignment to individual companies) still varies by plan, but every merchant can turn on company accounts today.",
  },
  {
    icon: Wrench,
    title: "Configuration is still genuinely hard",
    body: "Company accounts, payment terms, order-approval policy, tiered pricing, tax exemptions by region, and wholesale shipping rates all have to be set up correctly and in the right order. Shopify's admin exposes the controls; it doesn't tell you which ones matter for your catalog or what happens when you skip one.",
  },
  {
    icon: AlertTriangle,
    title: "Most merchants get stuck or get it wrong",
    body: "Some stores never flip B2B on because the setup looks like a project with no clear starting point. Others turn it on partially — customer accounts activated but no approval workflow, or catalogs assigned with no tax handling behind them — and only find the gap when a wholesale buyer hits it.",
  },
];

export function Problem() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-4xl">
          The plan gate is gone. The configuration gap isn&apos;t.
        </h2>
        <p className="mt-4 text-ink-600 dark:text-ink-300">
          Opening B2B to every plan removed one barrier and left the harder
          one standing: getting the setup right.
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map(({ icon: Icon, title, body }) => (
          <div
            key={title}
            className="rounded-lg border border-ink-200 bg-white p-6 dark:border-ink-800 dark:bg-ink-900"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-brand-100 text-brand-700 dark:bg-brand-900/50 dark:text-brand-300">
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
