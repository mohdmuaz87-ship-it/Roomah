import type { ContactFormContent, PageIntro, ServicePageContent } from "./types";

export const interiorDesignPage: PageIntro = {
  title: "Interior design",
  supporting:
    "Designed around how you live — from the first layout choice through to the last finish.",
};

/** Home lift — Roomah plans suitability with partners; no invented brands or prices. */
export const homeLiftPage: ServicePageContent = {
  metaTitle: "Home Lift Malaysia for Residences | Roomah",
  metaDescription:
    "Home lift planning for multi-level Malaysian residences. Discuss suitability and partners with Roomah.",
  title: "Home lifts considered as part of a whole-home design",
  supporting:
    "When a multi-level home needs easier movement between floors, Roomah helps plan the lift with your interiors — and coordinates with lift partners where the project calls for one.",
  sections: [
    {
      heading: "When a home lift suits bungalows and multi-storey living",
      body: "A lift is worth considering when stairs are a daily strain, when ageing-in-place matters, or when a bungalow or multi-storey home should stay accessible for every generation. We look at how you move through the house before recommending whether a lift belongs in the plan.",
    },
    {
      heading: "Planning shaft, finishes and access with your interiors",
      body: "Shaft location, landing doors, and cabin finishes should feel like part of the architecture — not an afterthought bolted on. Roomah aligns the lift with circulation, materials, and light so the openings and linings sit quietly with the rest of the home.",
    },
    {
      heading: "Coordinating lifts with smart home call systems",
      body: "Where the home already includes smart lighting, access, or scene control, lift call and status can join that same everyday rhythm. We plan the interfaces with your smart-home scope so the lift feels considered, not separate.",
    },
    {
      heading: "Factors that shape a home lift investment in Malaysia",
      body: "Suitability depends on structure, available shaft or void space, power, access for installation, and how the family actually uses the floors. We discuss these with you and with lift partners — without fixed price claims until a site and brief are clear.",
    },
  ],
  images: [
    {
      src: "/images/home-lift/cabin.jpg",
      alt: "Residential home lift cabin with timber and glass finishes",
      isPlaceholder: true,
    },
    {
      src: "/images/home-lift/shaft.jpg",
      alt: "Bungalow stair void prepared for a home lift shaft",
      isPlaceholder: true,
    },
    {
      src: "/images/home-lift/landing.jpg",
      alt: "Lift landing door integrated into a refined hallway",
      isPlaceholder: true,
    },
  ],
  relatedLinks: [
    { label: "Interior design", href: "/interior-design" },
    { label: "Smart home", href: "/smart-home" },
    { label: "Projects", href: "/projects" },
  ],
};

export const smartHomePage: PageIntro = {
  title: "Smart home",
  supporting:
    "[SUPPORTING] Lighting, climate, security, and entertainment that serve the room — benefit first; brands last.",
};

export const processPage: PageIntro = {
  title: "Process",
  supporting:
    "[SUPPORTING] The same five steps as on the home page — each marked [DURATION] until real ranges replace them.",
};

export const aboutPage: PageIntro & { body: string[] } = {
  title: "About Roomah",
  supporting:
    "[SUPPORTING] Malaysia-market interior design and smart home studio. Brand facts stay as placeholders.",
  body: [
    "[ABOUT] Roomah plans interiors and smart-home technology together so light, climate, and daily routines feel natural.",
    "[ABOUT] Service areas are listed in the footer as [SERVICE AREA]. SSM number [SSM]. No invented awards, clients, or history.",
  ],
};

export const projectsPage: PageIntro = {
  title: "Projects",
  supporting:
    "[SUPPORTING] Placeholder projects only — filter by property type, service, and location. Replace with real work when available.",
};

export const contactForm: ContactFormContent = {
  title: "Start a project",
  supporting:
    "[SUPPORTING] Share only what we need for a first reply. Or WhatsApp Roomah via the closing CTA on the home page.",
  submitLabel: "Send enquiry",
  note: "[NOTE] Front-end form stub — not wired to email or CRM yet. Fields match the brief only.",
  propertyTypes: ["Condo", "Terrace", "Semi-D", "Bungalow", "[OTHER]"],
  services: [
    "Interior design",
    "Smart home",
    "Both together",
    "Home lift",
    "[NOT SURE YET]",
  ],
  budgetRanges: [
    "RM [AMOUNT]",
    "RM [AMOUNT] – RM [AMOUNT]",
    "[TO DISCUSS]",
  ],
};
