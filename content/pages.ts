import type { ContactFormContent, PageIntro } from "./types";

export const interiorDesignPage: PageIntro = {
  title: "Interior design",
  supporting:
    "Designed around how you live — from the first layout choice through to the last finish.",
};

export const smartHomePage: PageIntro = {
  title: "Smart home",
  supporting:
    "[SUPPORTING] Lighting, climate, security, and entertainment that serve the room — benefit first; brands last.",
};

export const processPage: PageIntro = {
  title: "Process",
  supporting:
    "The same five stages as on the home page. Each lists who is involved and a typical duration. Exact timing depends on property type, approvals, and scope.",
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
