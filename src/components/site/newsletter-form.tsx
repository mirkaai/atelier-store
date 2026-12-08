"use client";

import { useState } from "react";
import { ArrowIcon } from "@/components/icons";

// Placeholder sign-up: no backend yet, so submitting only confirms locally.
export function NewsletterForm() {
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <p role="status" className="text-body text-ink-soft">
        Thank you. You&rsquo;ll hear from us soon.
      </p>
    );
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setDone(true);
      }}
      className="relative max-w-md"
    >
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        name="email"
        required
        autoComplete="email"
        placeholder="Email address"
        className="field pr-12"
      />
      <button type="submit" aria-label="Subscribe" className="btn-icon absolute top-1/2 right-0 -translate-y-1/2">
        <ArrowIcon />
      </button>
    </form>
  );
}
