"use client";

import { useId, useState } from "react";
import { home } from "../../../content";
import { PlaceholderImage } from "@/components/PlaceholderImage";

type Props = {
  showIntro?: boolean;
};

export function SmartHomeSection({ showIntro = true }: Props) {
  const { smartHome } = home;
  const [activeId, setActiveId] = useState(smartHome.rows[0]?.id ?? "lighting");
  const [openId, setOpenId] = useState<string | null>(smartHome.rows[0]?.id ?? null);
  const headingId = useId();
  const active = smartHome.rows.find((row) => row.id === activeId) ?? smartHome.rows[0];

  return (
    <section
      className="bg-night text-glow"
      aria-labelledby={showIntro ? headingId : undefined}
      aria-label={showIntro ? undefined : smartHome.heading}
    >
      <div className="mx-auto max-w-[var(--max)] px-[var(--gutter)] py-section">
        {showIntro ? (
          <>
            <h2
              id={headingId}
              className="font-display text-h2 font-normal leading-[1.05] tracking-[-0.02em]"
            >
              {smartHome.heading}
            </h2>
            <p className="mt-4 max-w-[62ch] text-body text-glow-soft">{smartHome.supporting}</p>
          </>
        ) : null}

        {/* Desktop: rows + photo swap */}
        <div className="mt-12 hidden gap-12 lg:grid lg:grid-cols-2 lg:items-start">
          <ul className="space-y-0 border-t border-glow-soft/30">
            {smartHome.rows.map((row) => {
              const isActive = row.id === activeId;
              return (
                <li key={row.id} className="border-b border-glow-soft/30">
                  <button
                    type="button"
                    className="flex w-full flex-col items-start gap-2 py-6 text-left transition-colors duration-300 ease-[var(--ease)]"
                    onMouseEnter={() => setActiveId(row.id)}
                    onFocus={() => setActiveId(row.id)}
                    aria-pressed={isActive}
                  >
                    <span
                      className={`font-display text-h3 tracking-[-0.02em] ${
                        isActive ? "text-brass-light" : "text-glow"
                      }`}
                    >
                      {row.title}
                    </span>
                    <span className="max-w-[62ch] text-body text-glow-soft">{row.benefit}</span>
                    <span className="text-small text-glow-soft/80">{row.devicesNote}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="media-frame sticky top-28 bg-night-2">
            {active ? (
              <PlaceholderImage
                key={active.id}
                src={active.image.src}
                alt={active.image.alt}
                width={1200}
                height={1500}
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="aspect-[4/5] h-auto w-full object-cover"
              />
            ) : null}
          </div>
        </div>

        {/* Mobile: accordion */}
        <ul className="mt-10 space-y-0 border-t border-glow-soft/30 lg:hidden">
          {smartHome.rows.map((row) => {
            const isOpen = openId === row.id;
            const panelId = `${headingId}-${row.id}-panel`;
            return (
              <li key={row.id} className="border-b border-glow-soft/30">
                <button
                  type="button"
                  className="flex min-h-11 w-full items-center justify-between gap-4 py-5 text-left"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? null : row.id)}
                >
                  <span className="font-display text-h3 tracking-[-0.02em] text-glow">
                    {row.title}
                  </span>
                  <span className="text-small text-brass-light" aria-hidden="true">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                <div id={panelId} hidden={!isOpen} className="pb-6">
                  <div className="mb-4 overflow-hidden rounded-[var(--radius)] bg-night-2">
                    <PlaceholderImage
                      src={row.image.src}
                      alt={row.image.alt}
                      width={1200}
                      height={1500}
                      sizes="100vw"
                      className="aspect-[4/3] h-auto w-full object-cover"
                    />
                  </div>
                  <p className="max-w-[62ch] text-body text-glow-soft">{row.benefit}</p>
                  <p className="mt-2 text-small text-glow-soft/80">{row.devicesNote}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
