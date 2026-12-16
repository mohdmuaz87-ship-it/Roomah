import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { contactForm, home } from "../../../content";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <div className="bg-stone text-ink">
      <PageHero title={contactForm.title} supporting={contactForm.supporting} />
      <div className="mx-auto max-w-[var(--max)] px-[var(--gutter)] py-section">
        <ContactForm />
        <p className="mt-10 max-w-[62ch] text-small text-ink-soft">
          Prefer WhatsApp?{" "}
          <a
            href={home.closingCta.whatsappHref}
            className="text-brass hover:text-ink"
          >
            {home.closingCta.whatsappLabel}
          </a>
        </p>
      </div>
    </div>
  );
}
