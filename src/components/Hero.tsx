"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { home } from "../../content";
import type { HeroSceneId } from "../../content";

const FADE_MS = 900;
const hero = home.hero;

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return reduced;
}

export function Hero() {
  const scenes = hero.scenes;
  const [activeIndex, setActiveIndex] = useState(0);
  const [loadedIds, setLoadedIds] = useState<Set<HeroSceneId>>(
    () => new Set(scenes[0] ? [scenes[0].id] : []),
  );
  const reducedMotion = usePrefersReducedMotion();
  const groupId = useId();
  const liveRef = useRef<HTMLParagraphElement>(null);
  const radioRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const active = scenes[activeIndex] ?? scenes[0];
  const durationMs = reducedMotion ? 0 : FADE_MS;

  useEffect(() => {
    if (!active || !liveRef.current) return;
    liveRef.current.textContent = `${active.label}. ${active.caption}`;
  }, [active]);

  const selectIndex = useCallback(
    (index: number, focus = false) => {
      const next = ((index % scenes.length) + scenes.length) % scenes.length;
      const scene = scenes[next];
      if (!scene) return;
      setActiveIndex(next);
      setLoadedIds((prev) => {
        if (prev.has(scene.id)) return prev;
        const copy = new Set(prev);
        copy.add(scene.id);
        return copy;
      });
      if (focus) radioRefs.current[next]?.focus();
    },
    [scenes],
  );

  const onRadioKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      selectIndex(index + 1, true);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      selectIndex(index - 1, true);
    } else if (event.key === "Home") {
      event.preventDefault();
      selectIndex(0, true);
    } else if (event.key === "End") {
      event.preventDefault();
      selectIndex(scenes.length - 1, true);
    }
  };

  return (
    <section
      className="relative isolate min-h-[100svh] overflow-hidden bg-night text-glow"
      aria-labelledby={`${groupId}-heading`}
    >
      <div className="absolute inset-0" aria-hidden="true">
        {scenes.map((scene, index) => {
          if (!loadedIds.has(scene.id) && index !== activeIndex) return null;
          const isActive = index === activeIndex;
          return (
            <div
              key={scene.id}
              className="absolute inset-0"
              style={{
                opacity: isActive ? 1 : 0,
                transitionProperty: "opacity",
                transitionDuration: `${durationMs}ms`,
                transitionTimingFunction: "var(--ease)",
              }}
            >
              <Image
                src={scene.image.src}
                alt=""
                width={2400}
                height={1600}
                priority={index === 0}
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : "auto"}
                quality={85}
                className="h-full w-full object-cover"
                sizes="100vw"
              />
            </div>
          );
        })}
        {/* Flat scrim for copy contrast — not a gradient */}
        <div className="absolute inset-0 bg-night/60" />
      </div>

      <div className="hero-enter relative z-10 mx-auto flex min-h-[100svh] max-w-[var(--max)] flex-col justify-end px-[var(--gutter)] pb-10 pt-28 md:pb-14">
        {/*
          Mobile: note → H1 → scenes (below H1) → copy → CTAs
          Desktop: left stack + scenes bottom-right
        */}
        <div className="grid gap-x-16 gap-y-5 lg:grid-cols-[minmax(0,34rem)_minmax(16rem,22rem)] lg:items-end">
          <p className="text-small text-glow-soft lg:col-start-1">{hero.placeholderNote}</p>

          <h1
            id={`${groupId}-heading`}
            className="font-display text-h1 font-normal leading-[1.05] tracking-[-0.02em] text-glow lg:col-start-1"
          >
            {hero.headlineBefore}
            <em className="italic">{hero.headlineItalic}</em>
            {hero.headlineAfter}
          </h1>

          <div className="min-w-0 lg:col-start-2 lg:row-start-1 lg:row-span-4 lg:self-end">
            <p
              id={`${groupId}-atmosphere`}
              className="mb-3 text-small text-glow-soft lg:mb-4 lg:text-right"
            >
              {active?.caption}
            </p>
            <div
              role="radiogroup"
              aria-label="Home scenes"
              aria-describedby={`${groupId}-atmosphere`}
              className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] lg:justify-end [&::-webkit-scrollbar]:hidden"
            >
              {scenes.map((scene, index) => {
                const checked = index === activeIndex;
                return (
                  <button
                    key={scene.id}
                    ref={(el) => {
                      radioRefs.current[index] = el;
                    }}
                    type="button"
                    role="radio"
                    aria-checked={checked}
                    tabIndex={checked ? 0 : -1}
                    className={`inline-flex min-h-11 shrink-0 items-center px-3 text-small transition-colors ${
                      checked
                        ? "bg-glow text-night"
                        : "bg-transparent text-glow-soft hover:text-glow"
                    }`}
                    style={{
                      transitionTimingFunction: "var(--ease)",
                      transitionDuration: reducedMotion ? "0ms" : "300ms",
                    }}
                    onClick={() => selectIndex(index)}
                    onKeyDown={(event) => onRadioKeyDown(event, index)}
                  >
                    {scene.label}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="max-w-[62ch] text-body text-glow-soft lg:col-start-1">
            {hero.supporting}
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 lg:col-start-1">
            <Link
              href={hero.primaryCta.href}
              className="inline-flex min-h-11 items-center justify-center border border-glow bg-glow px-5 text-small text-night transition-colors duration-300 ease-[var(--ease)] hover:bg-transparent hover:text-glow"
            >
              {hero.primaryCta.label}
            </Link>
            <Link
              href={hero.secondaryCta.href}
              className="inline-flex min-h-11 items-center text-small text-brass-light transition-colors duration-300 ease-[var(--ease)] hover:text-glow"
            >
              {hero.secondaryCta.label}
            </Link>
          </div>
        </div>
      </div>

      <p ref={liveRef} className="sr-only" aria-live="polite" aria-atomic="true" />
    </section>
  );
}
