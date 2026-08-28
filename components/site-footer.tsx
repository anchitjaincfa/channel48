export function SiteFooter() {
  return (
    <footer className="border-t border-ink-200 py-10 text-sm text-ink-500 dark:border-ink-800 dark:text-ink-400">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 sm:px-6">
        <p>
          Channel48 is a portfolio/demo build, not a live registered business.
          No Shopify store data is accessed — every audit runs on inputs you
          provide or a seeded sample store. Not affiliated with or endorsed by
          Shopify Inc.
        </p>
        <p className="text-ink-400 dark:text-ink-500">
          © {new Date().getFullYear()} Channel48. Built to demonstrate a
          done-for-you Shopify B2B setup service.
        </p>
      </div>
    </footer>
  );
}
