"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { home } from "../../../content";

/** Night closing CTA: one sentence, short form, WhatsApp. */
export function ClosingCtaSection() {
  const { closingCta } = home;
  const [sent, setSent] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  const fieldClass =
    "mt-2 min-h-11 w-full border border-glow-soft/40 bg-night-2 px-3 text-body text-glow";

  return (
    <section className="bg-night text-glow" aria-labelledby="closing-heading">
      <div className="mx-auto max-w-[var(--max)] px-[var(--gutter)] py-section">
        <div className="max-w-[40rem]">
          <h2
            id="closing-heading"
            className="font-display text-h2 font-normal leading-[1.05] tracking-[-0.02em]"
          >
            {closingCta.headline}
          </h2>

          <form className="mt-8 space-y-4" onSubmit={onSubmit}>
            <p className="text-small text-glow-soft">
              [SHORT FORM] Name and phone only here — full enquiry on Contact.
            </p>
            <label className="block text-small text-glow">
              Name
              <input
                className={fieldClass}
                name="name"
                type="text"
                autoComplete="name"
                required
              />
            </label>
            <label className="block text-small text-glow">
              Phone
              <input
                className={fieldClass}
                name="phone"
                type="tel"
                autoComplete="tel"
                required
              />
            </label>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
              <button
                type="submit"
                className="inline-flex min-h-11 items-center justify-center border border-glow bg-glow px-5 text-small text-night transition-colors duration-300 ease-[var(--ease)] hover:bg-transparent hover:text-glow"
              >
                Send
              </button>
              <a
                href={closingCta.whatsappHref}
                className="inline-flex min-h-11 items-center justify-center border border-brass-light px-5 text-small text-brass-light transition-colors duration-300 ease-[var(--ease)] hover:border-glow hover:text-glow"
              >
                {closingCta.whatsappLabel}
              </a>
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center text-small text-brass-light transition-colors duration-300 ease-[var(--ease)] hover:text-glow"
              >
                Full contact form
              </Link>
            </div>
            {sent ? (
              <p className="text-small text-brass-light" role="status">
                [CONFIRMATION] Short form stub only — not wired yet.
              </p>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}
