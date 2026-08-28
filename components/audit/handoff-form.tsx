"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

/** Placeholder contact address for this demo build — no real inbox is wired up. */
const DEMO_CONTACT_EMAIL = "hello@channel48.example";

/**
 * Step 3 handoff. Deliberately does NOT send or persist anything: submitting
 * only flips local state to a confirmation message. No "we'll follow up"
 * language and no calendar link, per the exact copy requirement.
 */
export function HandoffForm() {
  const [storeName, setStoreName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [bestTimeToTalk, setBestTimeToTalk] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <Card className="border-good-500/40 bg-good-500/5" id="handoff">
        <CardContent className="p-6">
          <p className="font-medium text-ink-900 dark:text-white">
            Demo complete &mdash; nothing was submitted or stored. To discuss a real setup, email{" "}
            <a
              className="text-brand-600 underline underline-offset-2 dark:text-brand-300"
              href={`mailto:${DEMO_CONTACT_EMAIL}`}
            >
              {DEMO_CONTACT_EMAIL}
            </a>
            .
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card id="handoff">
      <CardHeader>
        <CardTitle>Ready to fix this?</CardTitle>
        <CardDescription>
          This is a demo form. Nothing you enter below is sent anywhere or stored anywhere &mdash;
          submitting only shows you a confirmation message.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="handoff-store-name">Store / company name</Label>
            <Input
              id="handoff-store-name"
              value={storeName}
              onChange={(event) => setStoreName(event.target.value)}
              placeholder="Aldercroft Apparel Co."
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="handoff-email">Contact email</Label>
            <Input
              id="handoff-email"
              type="email"
              value={contactEmail}
              onChange={(event) => setContactEmail(event.target.value)}
              placeholder="you@yourstore.com"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="handoff-time">Best time to talk</Label>
            <Textarea
              id="handoff-time"
              value={bestTimeToTalk}
              onChange={(event) => setBestTimeToTalk(event.target.value)}
              placeholder="e.g. weekday afternoons, EST"
            />
          </div>
          <Button type="submit" variant="accent" size="lg">
            Submit (demo only)
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
