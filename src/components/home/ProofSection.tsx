import { home } from "../../../content";

/** Hidden until a real client quote exists (`proof.visible`). */
export function ProofSection() {
  const { proof } = home;
  if (!proof.visible) return null;

  return (
    <section className="bg-stone text-ink" aria-labelledby="proof-heading">
      <div className="mx-auto max-w-[var(--max)] px-[var(--gutter)] py-section">
        <h2
          id="proof-heading"
          className="font-display text-h2 font-normal leading-[1.05] tracking-[-0.02em]"
        >
          Proof
        </h2>
        <blockquote className="mt-8 max-w-[62ch]">
          <p className="font-display text-h3 tracking-[-0.02em] text-ink">{proof.quote}</p>
          <footer className="mt-4 text-small text-ink-soft">{proof.attribution}</footer>
        </blockquote>
      </div>
    </section>
  );
}
