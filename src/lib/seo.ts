import { home, site } from "../../content";

/**
 * Canonical origin for metadata + JSON-LD.
 * Set `NEXT_PUBLIC_SITE_URL` before publish (no trailing slash).
 * Default stays an explicit placeholder so we never invent a live domain.
 */
const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://hybrid-blueviolet-parrot-16.hostingersite.com"
).trim();

/** True when the deploy still uses the old example.com placeholder host. */
export const siteUrlIsPlaceholder =
  !process.env.NEXT_PUBLIC_SITE_URL || siteUrl.includes("example.com");

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: site.brand,
    description:
      "Interior design and smart home studio for Malaysia. Placeholder until real brand facts exist.",
    url: siteUrl,
    telephone: site.footer.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.footer.addressLines.join(", "),
      addressCountry: "MY",
    },
    areaServed: site.footer.serviceAreas.map((area) => ({
      "@type": "Place",
      name: area,
    })),
    sameAs: site.footer.social.map((item) => item.href).filter((href) => href !== "#"),
    makesOffer: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Interior design",
          url: `${siteUrl}/interior-design`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Smart home",
          url: `${siteUrl}/smart-home`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Home lift planning",
          url: `${siteUrl}/home-lift`,
        },
      },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: site.footer.phone,
      availableLanguage: ["en", "ms"],
      url: home.closingCta.whatsappHref,
    },
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

export { siteUrl };
