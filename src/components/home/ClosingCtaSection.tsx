import Link from "next/link";
import { home } from "../../../content";

export function ClosingCtaSection() {
  const { closingCta } = home;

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
          <p className="mt-4 max-w-[62ch] text-body text-glow-soft">{closingCta.supporting}</p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href={closingCta.whatsappHref}
              className="inline-flex min-h-11 items-center justify-center border border-glow bg-glow px-5 text-small text-night transition-colors duration-300 ease-[var(--ease)] hover:bg-transparent hover:text-glow"
            >
              {closingCta.whatsappLabel}
            </a>
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center text-small text-brass-light transition-colors duration-300 ease-[var(--ease)] hover:text-glow"
            >
              Contact form
            </Link>
          </div>
          <p className="mt-4 max-w-[62ch] text-small text-glow-soft">{closingCta.formHint}</p>
        </div>
      </div>
    </section>
  );
}
