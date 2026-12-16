import type { SiteContent } from "./types";

/** Placeholder site chrome only — no invented brand facts. */
export const site: SiteContent = {
  brand: "Roomah",
  nav: [
    { label: "Projects", href: "/projects" },
    { label: "Interior design", href: "/interior-design" },
    { label: "Smart home", href: "/smart-home" },
    { label: "Process", href: "/process" },
    { label: "About", href: "/about" },
  ],
  cta: { label: "Start a project", href: "/contact" },
  footer: {
    ssm: "[SSM]",
    addressLines: [
      "B01-09, Savannah Lifestyle Retail, Jln. BBL 2, Southville City",
      "43800 Dengkil, Selangor",
    ],
    phone: "[PHONE]",
    serviceAreas: [
      "[SERVICE AREA]",
      "[SERVICE AREA]",
      "[SERVICE AREA]",
    ],
    serviceLinks: [
      { label: "Interior design", href: "/interior-design" },
      { label: "Interior design KL", href: "/interior-design-kl" },
      { label: "Luxury interiors", href: "/luxury-interior-design" },
      { label: "Smart home system", href: "/smart-home-system" },
      { label: "Home lift", href: "/home-lift" },
      { label: "Guides", href: "/guides/smart-home-devices" },
    ],
    social: [
      { label: "[SOCIAL]", href: "#" },
      { label: "[SOCIAL]", href: "#" },
    ],
  },
};
