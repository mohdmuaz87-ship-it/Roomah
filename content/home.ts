import type { HomeContent } from "./types";

/**
 * Home-page copy and section data — placeholders only.
 * Bracketed tokens stay visible until real brand facts replace them.
 */
export const home: HomeContent = {
  hero: {
    headlineBefore: "A considered ",
    headlineItalic: "interior design company",
    headlineAfter: " for Malaysian homes",
    supporting:
      "Interior design and smart home, planned as one for homes and workplaces across Malaysia.",
    primaryCta: { label: "Start a project", href: "/contact" },
    secondaryCta: { label: "See projects", href: "/projects" },
    placeholderNote:
      "Illustrative lighting moods — the same room, four times of day.",
    scenes: [
      {
        id: "morning",
        label: "Morning",
        caption:
          "Lights ease up, curtains open, climate set for the start of the day.",
        image: {
          src: "/hero/morning.jpg",
          alt: "Living room by Roomah interior design company in Malaysia",
          isPlaceholder: true,
        },
      },
      {
        id: "work",
        label: "Work",
        caption:
          "Focused light at the desk; living areas dim; climate holds steady.",
        image: {
          src: "/hero/work.jpg",
          alt: "Styled open-plan home with stone finishes and warm lighting",
          isPlaceholder: true,
        },
      },
      {
        id: "dinner",
        label: "Dinner",
        caption:
          "Warm table light, softer edges, climate tuned for the evening.",
        image: {
          src: "/hero/dinner.jpg",
          alt: "Living room by Roomah interior design company in Malaysia",
          isPlaceholder: true,
        },
      },
      {
        id: "away",
        label: "Away",
        caption:
          "Simulated presence, security armed, climate in away mode.",
        image: {
          src: "/hero/away.jpg",
          alt: "Styled open-plan home with stone finishes and warm lighting",
          isPlaceholder: true,
        },
      },
    ],
  },

  need: {
    heading: "Interior design services shaped around how you live",
    supporting:
      "Start with design, make the home smart, or bring both together in one plan.",
    cards: [
      {
        id: "interior",
        title: "Design my interior",
        description:
          "Designed around how you live — from the first layout choice through to the last finish.",
        href: "/interior-design",
        image: {
          src: "/images/need/interior.jpg",
          alt: "Stock stand-in: bright interior living space (Unsplash)",
          isPlaceholder: true,
        },
      },
      {
        id: "smart",
        title: "Make my home smart",
        description:
          "Lighting, climate, security, and entertainment that respond to how you live.",
        href: "/smart-home",
        image: {
          src: "/images/need/smart.jpg",
          alt: "Stock stand-in: apartment living room for smart-home entry (Unsplash)",
          isPlaceholder: true,
        },
      },
      {
        id: "both",
        title: "Do both together",
        description:
          "One plan for interior and technology so wiring and design land as one.",
        href: "/contact",
        image: {
          src: "/images/need/both.jpg",
          alt: "Stock stand-in: modern furnished home interior (Unsplash)",
          isPlaceholder: true,
        },
      },
    ],
  },

  projects: {
    heading: "Interior design Malaysia homeowners commission for lasting spaces",
    supporting:
      "A first look at how Roomah shapes interiors and smart homes — more named projects soon.",
    /** Home uneven grid: row 1 = 7+5, row 2 = 4+8 → four featured. */
    featuredSlugs: ["project-01", "project-02", "project-03", "project-04"],
  },

  smartHome: {
    heading: "Smart home",
    supporting:
      "[SUPPORTING] Technology that serves the room — benefit first; device brands last.",
    rows: [
      {
        id: "lighting",
        title: "Lighting",
        benefit:
          "[BENEFIT] Scenes for morning, work, dinner, and away — without hunting for switches.",
        devicesNote: "[DEVICES] Brand list TBD — do not invent product names here.",
        image: {
          src: "/images/smart-home/lighting.jpg",
          alt: "Stock stand-in: warm room lighting (Unsplash)",
          isPlaceholder: true,
        },
      },
      {
        id: "climate",
        title: "Climate",
        benefit:
          "[BENEFIT] Comfort that follows the schedule of the home, not a single thermostat fight.",
        devicesNote: "[DEVICES] Brand list TBD — do not invent product names here.",
        image: {
          src: "/images/smart-home/climate.jpg",
          alt: "Stock stand-in: comfortable interior climate context (Unsplash)",
          isPlaceholder: true,
        },
      },
      {
        id: "security",
        title: "Security",
        benefit:
          "[BENEFIT] Know who is at the door and what the home does when you leave.",
        devicesNote: "[DEVICES] Brand list TBD — do not invent product names here.",
        image: {
          src: "/images/smart-home/security.jpg",
          alt: "Stock stand-in: home entry and security context (Unsplash)",
          isPlaceholder: true,
        },
      },
      {
        id: "entertainment",
        title: "Entertainment",
        benefit:
          "[BENEFIT] Sound and screen that fit the room — ready when the evening starts.",
        devicesNote: "[DEVICES] Brand list TBD — do not invent product names here.",
        image: {
          src: "/images/smart-home/entertainment.jpg",
          alt: "Stock stand-in: living room entertainment setup (Unsplash)",
          isPlaceholder: true,
        },
      },
    ],
  },

  process: {
    heading: "Working with an interior design company Malaysia-wide",
    supporting:
      "Five stages, in order. We agree how you live, lock the rooms, then plan wiring before the build starts. Durations below are typical, not a guarantee.",
    steps: [
      {
        number: 1,
        title: "Consultation",
        description:
          "We visit the property, talk through how you live day to day, and confirm whether you need interior design, smart home, renovation, or a mix.",
        who: "You and a Roomah design lead",
        duration: "Typically one site visit",
      },
      {
        number: 2,
        title: "Concept and 3D",
        description:
          "Mood, layout, and 3D views so finishes, furniture, and how the rooms will feel are settled before anything is built.",
        who: "Roomah design team, with you on reviews",
        duration: "Typically a few weeks",
      },
      {
        number: 3,
        title: "Wiring and technology plan",
        description:
          "Circuits, points, lighting, climate, and device locations are drawn with the interior plans, so walls are not opened again later for cabling.",
        who: "Roomah with the electrician",
        duration: "Typically with the later drawings",
      },
      {
        number: 4,
        title: "Build and install",
        description:
          "Renovation, fit-out, and technology install on site, sequenced so finishes are not undone for wiring. Condo rules and site access can shift the pace.",
        who: "Roomah with contractors",
        duration: "Varies with property and scope",
      },
      {
        number: 5,
        title: "Handover and training",
        description:
          "We walk the finished rooms with you, show the scenes and controls, and cover what still works when the internet is down.",
        who: "You and Roomah",
        duration: "Typically one walkthrough",
      },
    ],
  },

  proof: {
    visible: false,
    quote: "[QUOTE] Hidden until a real client quote exists. Do not invent reviews.",
    attribution: "[NAME], [PROJECT NAME]",
  },

  faq: {
    heading: "FAQ",
    items: [
      {
        question: "Can a finished home be made smart without hacking the walls?",
        answer:
          "[ANSWER] Often yes — many lighting, climate, and security upgrades use existing points or surface-friendly paths. A site visit confirms what is possible without major chase work.",
      },
      {
        question: "What still works when the internet is down?",
        answer:
          "[ANSWER] Local control should keep core scenes and switches usable offline. Cloud features pause until the connection returns. Exact behaviour depends on the final device plan.",
      },
      {
        question: "Do I need both interior design and smart home?",
        answer:
          "[ANSWER] No. You can start with design only, smart home only, or both together. Doing both early usually means cleaner wiring and fewer later compromises.",
      },
      {
        question: "How long does a typical project take?",
        answer:
          "[ANSWER] Timelines depend on property type and scope. See Process for each stage marked [DURATION] — replace with real ranges before publish.",
      },
      {
        question: "Which areas do you cover?",
        answer:
          "[ANSWER] Service areas are listed in the footer as [SERVICE AREA]. Confirm travel and site access on consultation.",
      },
      {
        question: "How do we start?",
        answer:
          "[ANSWER] Use Start a project or WhatsApp. Share property type, location, service needed, budget range, and key collection date — nothing more is required at first contact.",
      },
    ],
  },

  closingCta: {
    headline: "Ready to plan the home around how you live?",
    supporting:
      "[SUPPORTING] Tell us the property type and what you need — design, smart home, or both. We reply on WhatsApp.",
    whatsappLabel: "WhatsApp Roomah",
    /**
     * Prefer `NEXT_PUBLIC_WHATSAPP` (digits only). Defaults to Roomah’s public number.
     * Resolved at build via `src/lib/whatsapp.ts` when imported from components;
     * this string stays in sync for content consumers.
     */
    whatsappHref: `https://wa.me/${(process.env.NEXT_PUBLIC_WHATSAPP || "60176048406").replace(/\D/g, "")}`,
    formHint: "Or use the short form on Contact — name, phone, property type, location, service, budget, key collection date.",
  },
};
