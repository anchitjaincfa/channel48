"use client";

import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface SampleStoreCardProps {
  readonly onLoadSample: () => void;
}

/**
 * One-click demo entry point: loads SAMPLE_STORE_ANSWERS and jumps straight
 * to the Step 2 results, clearly labeled as demo data rather than the
 * visitor's real store.
 */
export function SampleStoreCard({ onLoadSample }: SampleStoreCardProps) {
  return (
    <Card className="mb-10 border-dashed border-brand-300 bg-brand-50/60 dark:border-brand-800 dark:bg-brand-950/20">
      <CardHeader>
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-brand-600 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-white">
          <Sparkles className="h-3 w-3" />
          Demo: load a sample store
        </span>
        <CardTitle className="mt-2">Not ready to answer nine questions yet?</CardTitle>
        <CardDescription>
          Load a seeded example (Aldercroft Apparel Co.) and see exactly what a finished audit looks
          like &mdash; this is demo data, not your real store.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button type="button" variant="outline" onClick={onLoadSample}>
          Load the sample store instead
        </Button>
      </CardContent>
    </Card>
  );
}
