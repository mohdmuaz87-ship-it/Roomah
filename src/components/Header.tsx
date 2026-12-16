"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { site } from "../../content";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  const solid = !isHome || scrolled || menuOpen;
  const overHero = !solid;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ease-[var(--ease)] ${
        overHero ? "bg-transparent text-glow" : "bg-stone text-ink"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[var(--max)] items-center justify-between px-[var(--gutter)] md:h-20">
        <Link
          href="/"
          className={`font-display text-lg tracking-[-0.02em] ${overHero ? "text-glow" : "text-ink"}`}
          onClick={() => setMenuOpen(false)}
        >
          {site.brand}
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-small transition-colors duration-300 ease-[var(--ease)] ${
                overHero
                  ? "text-glow-soft hover:text-glow"
                  : "text-ink-soft hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <WhatsAppButton
            variant={overHero ? "hero" : "icon"}
            showLabel={false}
          />
          <Link
            href={site.cta.href}
            className={`inline-flex min-h-11 items-center justify-center border px-4 text-small transition-colors duration-300 ease-[var(--ease)] ${
              overHero
                ? "border-glow bg-glow text-night hover:bg-transparent hover:text-glow"
                : "border-ink bg-ink text-stone hover:bg-transparent hover:text-ink"
            }`}
          >
            {site.cta.label}
          </Link>
        </nav>

        <div className="flex items-center gap-1 lg:hidden">
          <WhatsAppButton
            variant={overHero ? "hero" : "icon"}
            showLabel={false}
          />
          <button
            type="button"
            className={`inline-flex min-h-11 min-w-11 items-center justify-center text-small ${
              overHero ? "text-glow" : "text-ink"
            }`}
            aria-expanded={menuOpen}
            aria-controls={menuId}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      <div
        id={menuId}
        className={`fixed inset-0 top-16 z-40 bg-stone text-ink lg:hidden ${menuOpen ? "block" : "hidden"}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile menu"
      >
        <nav className="flex h-full flex-col justify-between px-[var(--gutter)] py-10" aria-label="Mobile">
          <ul className="flex flex-col gap-6">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="font-display text-h3 tracking-[-0.02em] text-ink"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3">
            <WhatsAppButton variant="day" />
            <Link
              href={site.cta.href}
              className="inline-flex min-h-11 w-full items-center justify-center border border-ink bg-ink px-4 text-small text-stone"
              onClick={() => setMenuOpen(false)}
            >
              {site.cta.label}
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
