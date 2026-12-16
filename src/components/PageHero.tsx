type Props = {
  title: string;
  supporting?: string;
};

/** Day-surface page intro for subpages (no italic — H1 italic reserved for home hero). */
export function PageHero({ title, supporting }: Props) {
  return (
    <header className="border-b border-stone-2 bg-stone pt-28 pb-12 md:pt-32">
      <div className="mx-auto max-w-[var(--max)] px-[var(--gutter)]">
        <h1 className="font-display text-h1 font-normal leading-[1.05] tracking-[-0.02em] text-ink">
          {title}
        </h1>
        {supporting ? (
          <p className="mt-5 max-w-[62ch] text-body text-ink-soft">{supporting}</p>
        ) : null}
      </div>
    </header>
  );
}
