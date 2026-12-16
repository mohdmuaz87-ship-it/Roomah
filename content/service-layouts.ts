import type { NavLink, ProjectImage } from "./types";

export type ServiceTopic = {
  title: string;
  body: string;
};

export type ServiceHolisticLink = NavLink & {
  note: string;
};

export type ServiceLayoutContent = {
  slug: "/interior-design" | "/smart-home";
  surface: "day" | "night";
  title: string;
  supporting: string;
  cta: NavLink;
  heroImage: ProjectImage;
  categories: NavLink[];
  expertiseHeading: string;
  topics: ServiceTopic[];
  /** Soft band without invented stats, awards, or counts. */
  softBand: string;
  holisticHeading: string;
  holisticSupporting: string;
  holisticLinks: ServiceHolisticLink[];
  storiesHeading: string;
  /** Project slugs for story-style cards. */
  storySlugs: string[];
};

export const interiorServiceLayout: ServiceLayoutContent = {
  slug: "/interior-design",
  surface: "day",
  title: "Interior design",
  supporting:
    "Designed around how you live — from the first layout choice through to the last finish. Roomah plans materials, light, and flow for Malaysian homes.",
  cta: { label: "Start a project", href: "/contact" },
  heroImage: {
    src: "/images/need/interior.jpg",
    alt: "Bright interior living space — Roomah interior design stand-in",
    isPlaceholder: true,
  },
  categories: [
    { label: "Interior design", href: "/interior-design" },
    { label: "Luxury", href: "/luxury-interior-design" },
    { label: "Condo", href: "/condo-interior-design" },
    { label: "Bungalow", href: "/bungalow-interior-design" },
    { label: "KL", href: "/interior-design-kl" },
    { label: "Built-ins", href: "/built-in-cabinet" },
  ],
  expertiseHeading: "Our interior design expertise",
  topics: [
    {
      title: "Layouts that fit how you live",
      body: "Circulation, storage, and room relationships planned around daily rituals — not a generic floor-plan template.",
    },
    {
      title: "Materials and finishes",
      body: "Stone, timber, paint, and joinery chosen for light, climate, and how the home will age — quiet refinement over trend.",
    },
    {
      title: "Condo and compact homes",
      body: "Every metre counts. Built-ins, light, and calm share the same footprint so small homes feel considered.",
    },
    {
      title: "Bungalow and multi-storey living",
      body: "Volumes, courtyards, and landings planned so generous homes stay calm across floors.",
    },
    {
      title: "Joinery and built-ins",
      body: "Wardrobes, kitchens, and living storage that disappear into the architecture.",
    },
    {
      title: "Design ready for technology",
      body: "Points, chase paths, and finishes coordinated early so smart systems land cleanly when you want them.",
    },
  ],
  softBand:
    "Roomah plans interiors and smart-home technology together for Malaysian homes — so light, materials, and daily routines feel considered from the first brief.",
  holisticHeading:
    "A holistic approach combines interior design with the services that bring the home to life",
  holisticSupporting:
    "Start with design alone, or plan lighting, climate, and access in the same brief so wiring and finishes land as one.",
  holisticLinks: [
    {
      label: "Smart home",
      href: "/smart-home",
      note: "Lighting, climate, security, and scenes planned with the rooms.",
    },
    {
      label: "Home lift",
      href: "/home-lift",
      note: "Multi-level access coordinated with shaft, finishes, and partners.",
    },
    {
      label: "Process",
      href: "/process",
      note: "From consultation to handover — roles and stages kept clear.",
    },
  ],
  storiesHeading: "Selected work",
  storySlugs: ["project-01", "project-02", "project-04"],
};

export const smartHomeServiceLayout: ServiceLayoutContent = {
  slug: "/smart-home",
  surface: "night",
  title: "Smart home",
  supporting:
    "Lighting, climate, security, and entertainment that serve the room — benefit first, brands later. Planned with your interiors so the technology stays quiet until you need it.",
  cta: { label: "Start a project", href: "/contact" },
  heroImage: {
    src: "/images/need/smart.jpg",
    alt: "Apartment living room for smart-home entry — Roomah stand-in",
    isPlaceholder: true,
  },
  categories: [
    { label: "Smart home", href: "/smart-home" },
    { label: "System", href: "/smart-home-system" },
    { label: "Lasting control", href: "/knx-smart-home" },
    { label: "Curtains", href: "/smart-curtain" },
    { label: "Home lift", href: "/home-lift" },
    { label: "Guides", href: "/guides/smart-home-devices" },
  ],
  expertiseHeading: "Our smart home expertise",
  topics: [
    {
      title: "Lighting scenes",
      body: "Morning, work, dinner, and away — without hunting for switches. Scenes follow how you live.",
    },
    {
      title: "Climate comfort",
      body: "Comfort that follows the schedule of the home, not a single thermostat fight.",
    },
    {
      title: "Security and access",
      body: "Know who is at the door and what the home does when you leave — discreet, not dramatic.",
    },
    {
      title: "Shading and curtains",
      body: "Motorized shading timed to Malaysian light and privacy, finished to suit the room.",
    },
    {
      title: "Whole-home systems",
      body: "A cohesive plan for residences — reliable control that can grow with the home.",
    },
    {
      title: "Lasting control for lighting, shading, and climate",
      body: "A wired backbone planned for homeowners — reliable scenes for lighting, shading, and climate that can grow with the home.",
    },
  ],
  softBand:
    "Technology should stay quiet until you need it. Roomah plans the system around how you live — so control feels natural in the rooms it serves.",
  holisticHeading:
    "A holistic approach combines smart systems with the design of the rooms they serve",
  holisticSupporting:
    "Pair technology with interiors, joinery, and — where it fits — a home lift, so every interface feels considered.",
  holisticLinks: [
    {
      label: "Interior design",
      href: "/interior-design",
      note: "Layouts and finishes planned so points and panels sit quietly.",
    },
    {
      label: "Smart home system",
      href: "/smart-home-system",
      note: "Whole-residence planning for lighting, climate, and security.",
    },
    {
      label: "Home lift",
      href: "/home-lift",
      note: "Call systems and landings coordinated with access and scenes.",
    },
  ],
  storiesHeading: "Selected work",
  storySlugs: ["project-01", "project-03", "project-04"],
};
