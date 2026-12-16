import { home } from "../../../content";

export function FaqSection() {
  const { faq } = home;

  return (
    <section className="bg-stone text-ink" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-[var(--max)] px-[var(--gutter)] py-section">
        <h2
          id="faq-heading"
          className="font-display text-h2 font-normal leading-[1.05] tracking-[-0.02em]"
        >
          {faq.heading}
        </h2>

        <div className="mt-12 space-y-0 border-t border-stone-2">
          {faq.items.map((item) => (
            <details
              key={item.question}
              className="group border-b border-stone-2 py-5 open:pb-6"
            >
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-left font-display text-h3 tracking-[-0.02em] marker:content-none [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <span className="shrink-0 text-small text-brass group-open:hidden" aria-hidden="true">
                  +
                </span>
                <span className="hidden shrink-0 text-small text-brass group-open:inline" aria-hidden="true">
                  −
                </span>
              </summary>
              <p className="mt-3 max-w-[62ch] text-body text-ink-soft">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
