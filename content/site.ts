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
    address: "[ADDRESS]",
    phone: "[PHONE]",
    serviceAreas: [
      "[SERVICE AREA]",
      "[SERVICE AREA]",
      "[SERVICE AREA]",
    ],
    serviceLinks: [
      { label: "Interior design", href: "/interior-design" },
      { label: "Smart home", href: "/smart-home" },
      { label: "Home lift", href: "/home-lift" },
      { label: "Process", href: "/process" },
    ],
    social: [
      { label: "[SOCIAL]", href: "#" },
      { label: "[SOCIAL]", href: "#" },
    ],
  },
};
