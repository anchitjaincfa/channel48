import Link from "next/link";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink-200 bg-ink-50/90 backdrop-blur dark:border-ink-800 dark:bg-ink-950/90">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-brand-600 text-sm font-bold text-white">
            48
          </span>
          <span className="text-lg">Channel48</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-ink-600 dark:text-ink-300">
          <Link href="/#how-it-works" className="hidden hover:text-ink-900 dark:hover:text-white sm:block">
            How it works
          </Link>
          <Link href="/#pricing" className="hidden hover:text-ink-900 dark:hover:text-white sm:block">
            Pricing
          </Link>
          <Link href="/audit/sample" className="hidden hover:text-ink-900 dark:hover:text-white sm:block">
            Sample audit
          </Link>
          <Button asChild size="sm">
            <Link href="/audit">Get your free audit</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
