import Link from "next/link";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { site } from "../../content";

export function Footer() {
  const { footer } = site;

  return (
    <footer className="border-t border-stone-2 bg-stone text-ink">
      <div className="mx-auto grid max-w-[var(--max)] gap-10 px-[var(--gutter)] py-16 md:grid-cols-3">
        <div className="space-y-3">
          <p className="font-display text-h3 tracking-[-0.02em]">{site.brand}</p>
          <p className="text-small text-ink-soft">SSM {footer.ssm}</p>
          <WhatsAppButton variant="day" />
        </div>

        <div className="space-y-3 text-small text-ink-soft">
          <p className="whitespace-pre-line">
            {footer.addressLines.join("\n")}
          </p>
          <p>
            <a href={`tel:${footer.phone}`} className="text-brass hover:text-ink">
              {footer.phone}
            </a>
          </p>
          <div>
            <p className="mb-1 text-ink">Service areas</p>
            <ul className="space-y-1">
              {footer.serviceAreas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-8 text-small">
          <div className="space-y-3">
            <p className="text-ink">Services</p>
            <ul className="space-y-2 text-ink-soft">
              {footer.serviceLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-brass hover:text-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-3">
            <p className="text-ink">Social</p>
            <ul className="space-y-2 text-ink-soft">
              {footer.social.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-brass hover:text-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
