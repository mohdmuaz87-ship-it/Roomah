import { home } from "../../../content";

type Props = {
  /** When false, omit section H2/supporting (page already has a PageHero). */
  showIntro?: boolean;
};

export function ProcessSection({ showIntro = true }: Props) {
  const { process } = home;

  return (
    <section
      className="bg-stone text-ink"
      aria-labelledby={showIntro ? "process-heading" : undefined}
      aria-label={showIntro ? undefined : process.heading}
    >
      <div className="mx-auto max-w-[var(--max)] px-[var(--gutter)] py-section">
        {showIntro ? (
          <>
            <h2
              id="process-heading"
              className="font-display text-h2 font-normal leading-[1.05] tracking-[-0.02em]"
            >
              {process.heading}
            </h2>
            <p className="mt-4 max-w-[62ch] text-body text-ink-soft">{process.supporting}</p>
          </>
        ) : null}

        <ol className={`${showIntro ? "mt-12" : "mt-0"} space-y-0 border-t border-stone-2`}>
          {process.steps.map((step) => (
            <li
              key={step.number}
              className="grid gap-4 border-b border-stone-2 py-8 md:grid-cols-[auto_1fr_auto] md:items-start md:gap-10"
            >
              <span className="font-display text-h3 tracking-[-0.02em] text-brass">
                {String(step.number).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-h3 font-normal tracking-[-0.02em]">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-[62ch] text-body text-ink-soft">{step.description}</p>
                <p className="mt-3 text-small text-ink-soft">{step.who}</p>
              </div>
              <p className="text-small text-brass md:text-right">{step.duration}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
