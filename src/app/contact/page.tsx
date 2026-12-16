import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { contactForm } from "../../../content";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <div className="bg-stone text-ink">
      <PageHero title={contactForm.title} supporting={contactForm.supporting} />
      <div className="mx-auto max-w-[var(--max)] px-[var(--gutter)] py-section">
        <ContactForm />
        <div className="mt-10">
          <p className="mb-3 text-small text-ink-soft">Prefer WhatsApp?</p>
          <WhatsAppButton variant="day" />
        </div>
      </div>
    </div>
  );
}
