import Link from "next/link";
import { home } from "../../../content";
import { PlaceholderImage } from "@/components/PlaceholderImage";

export function NeedSection() {
  const { need } = home;

  return (
    <section className="bg-stone text-ink" aria-labelledby="need-heading">
      <div className="mx-auto max-w-[var(--max)] px-[var(--gutter)] py-section">
        <h2
          id="need-heading"
          className="font-display text-h2 font-normal leading-[1.05] tracking-[-0.02em]"
        >
          {need.heading}
        </h2>
        <p className="mt-4 max-w-[62ch] text-body text-ink-soft">{need.supporting}</p>

        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {need.cards.map((card) => (
            <li key={card.id}>
              <Link href={card.href} className="group block focus-visible:outline-offset-4">
                <div className="media-frame bg-stone-2">
                  <PlaceholderImage
                    src={card.image.src}
                    alt={card.image.alt}
                    width={1200}
                    height={1500}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="aspect-[4/5] h-auto w-full object-cover transition-transform duration-700 ease-[var(--ease)] group-hover:scale-[1.03] group-focus-visible:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-focus-visible:scale-100"
                  />
                </div>
                <h3 className="mt-5 font-display text-h3 font-normal tracking-[-0.02em]">
                  {card.title}
                </h3>
                <p className="mt-2 max-w-[62ch] text-small text-ink-soft">{card.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
