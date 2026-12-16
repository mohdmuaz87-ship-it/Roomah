import { home } from "../../../content";

export function PricingSection() {
  const { pricing } = home;

  return (
    <section className="bg-stone text-ink" aria-labelledby="pricing-heading">
      <div className="mx-auto max-w-[var(--max)] px-[var(--gutter)] py-section">
        <h2
          id="pricing-heading"
          className="font-display text-h2 font-normal leading-[1.05] tracking-[-0.02em]"
        >
          {pricing.heading}
        </h2>
        <p className="mt-4 max-w-[62ch] text-body text-ink-soft">{pricing.supporting}</p>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pricing.tiers.map((tier) => (
            <li key={tier.propertyType} className="border-t border-stone-2 pt-6">
              <h3 className="font-display text-h3 font-normal tracking-[-0.02em]">
                {tier.propertyType}
              </h3>
              <p className="mt-3 text-body text-brass">{tier.startingFrom}</p>
              <p className="mt-2 text-small text-ink-soft">{tier.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
