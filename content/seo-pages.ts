import type { NavLink, ProjectImage, ServicePageSection } from "./types";

export type SeoPage = {
  slug: string;
  pageName: string;
  metaTitle: string;
  metaDescription: string;
  title: string;
  supporting: string;
  sections: ServicePageSection[];
  images: ProjectImage[];
  relatedLinks: NavLink[];
  /** Day stone surface vs night smart-home surface. */
  surface: "day" | "night";
};

export const seoPages: SeoPage[] = [
  {
    slug: "/",
    pageName: "Home",
    metaTitle: "Interior Design Company Malaysia | Roomah",
    metaDescription: "Thoughtful interior design services for Malaysian homes and workplaces. Speak with Roomah about your next project.",
    title: "A considered interior design company for Malaysian homes",
    supporting: "Interior design and smart home, planned as one for homes and workplaces across Malaysia.",
    sections: [
      {
        heading: "Interior design services shaped around how you live",
        body: "Speak with Roomah about suitability for your property type and location; we do not invent awards, prices, or project counts here.",
      },
      {
        heading: "Interior design Malaysia homeowners commission for lasting spaces",
        body: "Whether you are renovating or building, we keep interiors and systems aligned so wiring, joinery, and light land as one plan.",
      },
      {
        heading: "Working with an interior design company Malaysia-wide",
        body: "Roomah is an interior design and smart-home studio for Malaysian homes. We plan design and technology together so daily life feels natural.",
      },
      {
        heading: "Support for homes and refined workplace interiors",
        body: "Workplaces deserve the same restraint as homes: clear zones for focus and meeting, materials that age well, and no invented claims about scale or awards.",
      },
    ],
    images: [
      {
        src: "/images/projects/project-01-wide.jpg",
        alt: "Living room by Roomah interior design company in Malaysia",
        isPlaceholder: true,
      },
      {
        src: "/images/projects/project-02-wide.jpg",
        alt: "Styled open-plan home with stone finishes and warm lighting",
        isPlaceholder: true,
      },
      {
        src: "/images/projects/project-03-wide.jpg",
        alt: "Reception desk and sample materials in a Roomah studio visit",
        isPlaceholder: true,
      },
    ],
    relatedLinks: [
      { label: "Luxury interior design", href: "/luxury-interior-design" },
      { label: "Smart home system", href: "/smart-home-system" },
      { label: "Interior design KL", href: "/interior-design-kl" },
    ],
    surface: "day",
  },
  {
    slug: "/interior-design-kl",
    pageName: "Interior Design KL",
    metaTitle: "Interior Design KL for Refined Homes | Roomah",
    metaDescription: "Bespoke interior design in Kuala Lumpur for medium to high-end homes. Book a conversation with Roomah today.",
    title: "Refined interior design in KL for discerning homeowners",
    supporting: "Bespoke interiors for Kuala Lumpur homes — calm layouts, lasting materials, and discreet smart comfort where it helps.",
    sections: [
      {
        heading: "Working with an interior designer KL residents trust for calm spaces",
        body: "Local living patterns matter — heat, light, and how the household moves through the day. Roomah plans for the property you have, not a generic template.",
      },
      {
        heading: "Planning layouts that suit Kuala Lumpur living",
        body: "Local living patterns matter — heat, light, and how the household moves through the day. Roomah plans for the property you have, not a generic template.",
      },
      {
        heading: "From first brief to handover with Roomah",
        body: "From first conversation to handover, roles stay clear. Timelines depend on scope — we mark durations honestly once your brief is known.",
      },
      {
        heading: "Pairing KL interiors with discreet smart home comfort",
        body: "Technology should stay quiet until you need it. Roomah plans scenes, shading, and control around your rituals — benefit first, brands later.",
      },
    ],
    images: [
      {
        src: "/images/projects/project-01-wide.jpg",
        alt: "Kuala Lumpur condo living room with refined interior design",
        isPlaceholder: true,
      },
      {
        src: "/images/projects/project-02-wide.jpg",
        alt: "KL landed home dining space with tailored joinery",
        isPlaceholder: true,
      },
      {
        src: "/images/projects/project-03-wide.jpg",
        alt: "City-view apartment styled by Roomah in Kuala Lumpur",
        isPlaceholder: true,
      },
    ],
    relatedLinks: [
      { label: "Home", href: "/" },
      { label: "Interior design Petaling Jaya", href: "/interior-design-petaling-jaya" },
      { label: "Condo interior design", href: "/condo-interior-design" },
    ],
    surface: "day",
  },
  {
    slug: "/interior-design-petaling-jaya",
    pageName: "Interior Design Petaling Jaya",
    metaTitle: "Interior Design Petaling Jaya | Roomah",
    metaDescription: "Elevated interior design for Petaling Jaya and Damansara homes. Start your project conversation with Roomah.",
    title: "Thoughtful interior design for Petaling Jaya homes",
    supporting: "Elevated interiors for Petaling Jaya and Damansara homes — quiet luxury shaped around how you live.",
    sections: [
      {
        heading: "Interior design Damansara homeowners appreciate for quiet luxury",
        body: "Quiet luxury comes from proportion, materials, and light — refinement that lasts, without spectacle for its own sake.",
      },
      {
        heading: "Materials and layouts suited to PJ living",
        body: "Roomah approaches this with the same care as the rest of your home: calm planning, clear materials, and technology only where it serves daily life.",
      },
      {
        heading: "From condo to landed: design with intention",
        body: "Every metre counts. Layouts, built-ins, and shading are planned so light, storage, and calm share the same footprint.",
      },
      {
        heading: "Coordinating PJ interiors with smart home systems",
        body: "Technology should stay quiet until you need it. Roomah plans scenes, shading, and control around your rituals — benefit first, brands later.",
      },
    ],
    images: [
      {
        src: "/images/projects/project-01-wide.jpg",
        alt: "Petaling Jaya living room with soft daylight and custom cabinetry",
        isPlaceholder: true,
      },
      {
        src: "/images/projects/project-02-wide.jpg",
        alt: "Damansara home lounge with refined finishes by Roomah",
        isPlaceholder: true,
      },
      {
        src: "/images/projects/project-03-wide.jpg",
        alt: "PJ condominium bedroom with built-in wardrobe wall",
        isPlaceholder: true,
      },
    ],
    relatedLinks: [
      { label: "Interior design KL", href: "/interior-design-kl" },
      { label: "Luxury interior design", href: "/luxury-interior-design" },
      { label: "Bungalow interior design", href: "/bungalow-interior-design" },
    ],
    surface: "day",
  },
  {
    slug: "/interior-design-shah-alam",
    pageName: "Interior Design Shah Alam",
    metaTitle: "Interior Design Shah Alam Homes | Roomah",
    metaDescription: "Considered interior design for Shah Alam and Selangor homes. Talk to Roomah about shaping your space.",
    title: "Interior design in Shah Alam for modern family living",
    supporting: "Considered design for Shah Alam and Selangor family homes — light, flow, and storage planned with intention.",
    sections: [
      {
        heading: "Interior design Selangor homeowners turn to for lasting quality",
        body: "Local living patterns matter — heat, light, and how the household moves through the day. Roomah plans for the property you have, not a generic template.",
      },
      {
        heading: "Planning light, flow and storage for Shah Alam homes",
        body: "Joinery is planned with circulation and light so storage feels architectural — calm bedrooms, kitchens, and living walls that disappear into the room.",
      },
      {
        heading: "Landed homes and contemporary interiors",
        body: "Speak with Roomah about suitability for your property type and location; we do not invent awards, prices, or project counts here.",
      },
      {
        heading: "Integrating comfort technology into your design",
        body: "Speak with Roomah about suitability for your property type and location; we do not invent awards, prices, or project counts here.",
      },
    ],
    images: [
      {
        src: "/images/projects/project-01-wide.jpg",
        alt: "Shah Alam family living room with warm timber and stone",
        isPlaceholder: true,
      },
      {
        src: "/images/projects/project-02-wide.jpg",
        alt: "Selangor landed home kitchen with custom built-ins",
        isPlaceholder: true,
      },
      {
        src: "/images/projects/project-03-wide.jpg",
        alt: "Shah Alam dining area opening to a bright courtyard",
        isPlaceholder: true,
      },
    ],
    relatedLinks: [
      { label: "Interior design Petaling Jaya", href: "/interior-design-petaling-jaya" },
      { label: "Built-in cabinets", href: "/built-in-cabinet" },
      { label: "Minimalist interior design", href: "/minimalist-interior-design" },
    ],
    surface: "day",
  },
  {
    slug: "/luxury-interior-design",
    pageName: "Luxury Interior Design",
    metaTitle: "Luxury Interior Design Malaysia | Roomah",
    metaDescription: "Modern luxury interior design tailored for Malaysian residences. Discover a quieter kind of refinement with Roomah.",
    title: "Luxury interior design crafted for elevated living",
    supporting: "Modern luxury with restraint — materials, light, and proportion for Malaysian residences that feel elevated every day.",
    sections: [
      {
        heading: "Modern luxury interior design with restrained detail",
        body: "Quiet luxury comes from proportion, materials, and light — refinement that lasts, without spectacle for its own sake.",
      },
      {
        heading: "Luxury interior design Malaysia homeowners seek for permanence",
        body: "Quiet luxury comes from proportion, materials, and light — refinement that lasts, without spectacle for its own sake.",
      },
      {
        heading: "Materials, light and proportion in high-end homes",
        body: "Quiet luxury comes from proportion, materials, and light — refinement that lasts, without spectacle for its own sake.",
      },
      {
        heading: "Extending luxury into smart home comfort",
        body: "Technology should stay quiet until you need it. Roomah plans scenes, shading, and control around your rituals — benefit first, brands later.",
      },
    ],
    images: [
      {
        src: "/images/projects/project-01-wide.jpg",
        alt: "Luxury living room with stone flooring and brass accents",
        isPlaceholder: true,
      },
      {
        src: "/images/projects/project-02-wide.jpg",
        alt: "High-end Malaysian master suite with tailored drapery",
        isPlaceholder: true,
      },
      {
        src: "/images/projects/project-03-wide.jpg",
        alt: "Double-volume lounge showing modern luxury interior design",
        isPlaceholder: true,
      },
    ],
    relatedLinks: [
      { label: "Bungalow interior design", href: "/bungalow-interior-design" },
      { label: "Smart home system", href: "/smart-home-system" },
      { label: "Modern classic interiors", href: "/modern-classic-interior-design" },
    ],
    surface: "day",
  },
  {
    slug: "/bungalow-interior-design",
    pageName: "Bungalow & Semi-D Interior Design",
    metaTitle: "Bungalow Interior Design Malaysia | Roomah",
    metaDescription: "Bespoke bungalow and semi-D interior design for spacious Malaysian homes. Begin your design brief with Roomah.",
    title: "Bungalow interior design shaped for generous living",
    supporting: "Bungalow and semi-D interiors for generous living — volumes, courtyards, and systems planned together.",
    sections: [
      {
        heading: "Bungalow design Malaysia families commission for lasting homes",
        body: "Generous homes need calm flow across floors — volumes, courtyards, and landings planned so light and movement feel intentional.",
      },
      {
        heading: "Semi D interior design with calm flow across floors",
        body: "Generous homes need calm flow across floors — volumes, courtyards, and landings planned so light and movement feel intentional.",
      },
      {
        heading: "Double-volume spaces, courtyards and quiet luxury",
        body: "Generous homes need calm flow across floors — volumes, courtyards, and landings planned so light and movement feel intentional.",
      },
      {
        heading: "Planning for home lifts and smart systems where they fit",
        body: "Technology should stay quiet until you need it. Roomah plans scenes, shading, and control around your rituals — benefit first, brands later.",
      },
    ],
    images: [
      {
        src: "/images/projects/project-01-wide.jpg",
        alt: "Malaysian bungalow living hall with double-height volume",
        isPlaceholder: true,
      },
      {
        src: "/images/projects/project-02-wide.jpg",
        alt: "Semi-D staircase and landing with custom timber handrail",
        isPlaceholder: true,
      },
      {
        src: "/images/projects/project-03-wide.jpg",
        alt: "Bungalow courtyard view framed by stone and planting",
        isPlaceholder: true,
      },
    ],
    relatedLinks: [
      { label: "Luxury interior design", href: "/luxury-interior-design" },
      { label: "Home lift", href: "/home-lift" },
      { label: "Lasting home control", href: "/knx-smart-home" },
    ],
    surface: "day",
  },
  {
    slug: "/condo-interior-design",
    pageName: "Condo Interior Design",
    metaTitle: "Condo Interior Design Malaysia | Roomah",
    metaDescription: "Condo and penthouse interior design that maximises light, storage and calm. Plan your home with Roomah.",
    title: "Condo interior design for compact, considered living",
    supporting: "Condo and penthouse interiors that maximise light, storage, and calm within a compact footprint.",
    sections: [
      {
        heading: "Condo interior design Malaysia owners choose for smarter layouts",
        body: "Technology should stay quiet until you need it. Roomah plans scenes, shading, and control around your rituals — benefit first, brands later.",
      },
      {
        heading: "Penthouse interior design with panoramic living in mind",
        body: "Every metre counts. Layouts, built-ins, and shading are planned so light, storage, and calm share the same footprint.",
      },
      {
        heading: "Built-ins that free every square metre",
        body: "We shape the brief around how you use the rooms — not a catalogue of finishes or gadgets — so the outcome feels considered from the first visit.",
      },
      {
        heading: "Layering smart curtains and lighting into condo life",
        body: "Technology should stay quiet until you need it. Roomah plans scenes, shading, and control around your rituals — benefit first, brands later.",
      },
    ],
    images: [
      {
        src: "/images/projects/project-01-wide.jpg",
        alt: "Condo living room with built-in storage and soft lighting",
        isPlaceholder: true,
      },
      {
        src: "/images/projects/project-02-wide.jpg",
        alt: "Malaysian penthouse lounge with city views",
        isPlaceholder: true,
      },
      {
        src: "/images/projects/project-03-wide.jpg",
        alt: "Compact condo kitchen with full-height cabinetry",
        isPlaceholder: true,
      },
    ],
    relatedLinks: [
      { label: "Built-in cabinets", href: "/built-in-cabinet" },
      { label: "Smart curtains", href: "/smart-curtain" },
      { label: "Minimalist interior design", href: "/minimalist-interior-design" },
    ],
    surface: "day",
  },
  {
    slug: "/office-interior-design",
    pageName: "Office Interior Design",
    metaTitle: "Office Interior Design Malaysia | Roomah",
    metaDescription: "Commercial and office interior design that supports focused work. Discuss your renovation with Roomah.",
    title: "Office interior design for productive, polished workplaces",
    supporting: "Commercial and office interiors that support focused work — polished presence without invented claims.",
    sections: [
      {
        heading: "Commercial interior design for brands that value presence",
        body: "Workplaces deserve the same restraint as homes: clear zones for focus and meeting, materials that age well, and no invented claims about scale or awards.",
      },
      {
        heading: "Office renovation planned around people and process",
        body: "Workplaces deserve the same restraint as homes: clear zones for focus and meeting, materials that age well, and no invented claims about scale or awards.",
      },
      {
        heading: "Office interior design Malaysia teams trust for clarity",
        body: "Workplaces deserve the same restraint as homes: clear zones for focus and meeting, materials that age well, and no invented claims about scale or awards.",
      },
      {
        heading: "Meeting rooms, reception and quiet focus zones",
        body: "Workplaces deserve the same restraint as homes: clear zones for focus and meeting, materials that age well, and no invented claims about scale or awards.",
      },
    ],
    images: [
      {
        src: "/images/projects/project-01-wide.jpg",
        alt: "Malaysia office reception with stone desk and warm lighting",
        isPlaceholder: true,
      },
      {
        src: "/images/projects/project-02-wide.jpg",
        alt: "Open-plan workspace with acoustic panels and timber",
        isPlaceholder: true,
      },
      {
        src: "/images/projects/project-03-wide.jpg",
        alt: "Meeting room with tailored millwork and soft seating",
        isPlaceholder: true,
      },
    ],
    relatedLinks: [
      { label: "Home", href: "/" },
      { label: "Interior design KL", href: "/interior-design-kl" },
      { label: "Built-in cabinets", href: "/built-in-cabinet" },
    ],
    surface: "day",
  },
  {
    slug: "/built-in-cabinet",
    pageName: "Built-in Cabinet",
    metaTitle: "Built-in Cabinet & Wardrobe Design | Roomah",
    metaDescription: "Custom built-in cabinets and walk-in wardrobes tailored to your home. Explore joinery options with Roomah.",
    title: "Built-in cabinets designed around how you store and live",
    supporting: "Custom built-ins and walk-in wardrobes planned around how you store and live.",
    sections: [
      {
        heading: "Built in wardrobe solutions for calm bedrooms",
        body: "Joinery is planned with circulation and light so storage feels architectural — calm bedrooms, kitchens, and living walls that disappear into the room.",
      },
      {
        heading: "Walk in wardrobe planning for clothing and accessories",
        body: "Joinery is planned with circulation and light so storage feels architectural — calm bedrooms, kitchens, and living walls that disappear into the room.",
      },
      {
        heading: "Kitchen and living storage that disappears into architecture",
        body: "Joinery is planned with circulation and light so storage feels architectural — calm bedrooms, kitchens, and living walls that disappear into the room.",
      },
      {
        heading: "Materials and finishes for lasting joinery",
        body: "Joinery is planned with circulation and light so storage feels architectural — calm bedrooms, kitchens, and living walls that disappear into the room.",
      },
    ],
    images: [
      {
        src: "/images/projects/project-01-wide.jpg",
        alt: "Floor-to-ceiling built-in cabinet wall in a living room",
        isPlaceholder: true,
      },
      {
        src: "/images/projects/project-02-wide.jpg",
        alt: "Walk-in wardrobe with soft lighting and timber shelves",
        isPlaceholder: true,
      },
      {
        src: "/images/projects/project-03-wide.jpg",
        alt: "Bedroom built-in wardrobe with flush panel doors",
        isPlaceholder: true,
      },
    ],
    relatedLinks: [
      { label: "Condo interior design", href: "/condo-interior-design" },
      { label: "Bungalow interior design", href: "/bungalow-interior-design" },
      { label: "Minimalist interior design", href: "/minimalist-interior-design" },
    ],
    surface: "day",
  },
  {
    slug: "/minimalist-interior-design",
    pageName: "Minimalist Interior Design",
    metaTitle: "Minimalist Interior Design Malaysia | Roomah",
    metaDescription: "Modern minimalist interior design with warmth and restraint. See how Roomah shapes calm Malaysian homes.",
    title: "Minimalist interior design that feels warm, not sparse",
    supporting: "Modern minimalist interiors with warmth and restraint — calm Malaysian homes, not cold showrooms.",
    sections: [
      {
        heading: "Modern minimalist interior design for everyday ease",
        body: "Style is a lens, not a sticker. We adapt the language of the brief to Malaysian light and climate so rooms feel warm and liveable.",
      },
      {
        heading: "Editing rooms down to what matters",
        body: "Whether you are renovating or building, we keep interiors and systems aligned so wiring, joinery, and light land as one plan.",
      },
      {
        heading: "Light, texture and negative space",
        body: "Roomah approaches this with the same care as the rest of your home: calm planning, clear materials, and technology only where it serves daily life.",
      },
      {
        heading: "Pairing minimalism with discreet smart home controls",
        body: "Technology should stay quiet until you need it. Roomah plans scenes, shading, and control around your rituals — benefit first, brands later.",
      },
    ],
    images: [
      {
        src: "/images/projects/project-01-wide.jpg",
        alt: "Minimalist living room with linen sofa and stone floor",
        isPlaceholder: true,
      },
      {
        src: "/images/projects/project-02-wide.jpg",
        alt: "Uncluttered Malaysian bedroom with soft neutral palette",
        isPlaceholder: true,
      },
      {
        src: "/images/projects/project-03-wide.jpg",
        alt: "Open kitchen with flush cabinetry in a minimalist home",
        isPlaceholder: true,
      },
    ],
    relatedLinks: [
      { label: "Nordic interior design", href: "/nordic-interior-design" },
      { label: "Condo interior design", href: "/condo-interior-design" },
      { label: "Smart home system", href: "/smart-home-system" },
    ],
    surface: "day",
  },
  {
    slug: "/nordic-interior-design",
    pageName: "Nordic Interior Design",
    metaTitle: "Nordic Interior Design Malaysia | Roomah",
    metaDescription: "Nordic and Scandinavian interior design adapted for Malaysian light and climate. Talk to Roomah about your home.",
    title: "Nordic interior design with soft light and natural materials",
    supporting: "Nordic and Scandinavian principles adapted for Malaysian light and climate.",
    sections: [
      {
        heading: "Scandinavian interior design principles for tropical homes",
        body: "Style is a lens, not a sticker. We adapt the language of the brief to Malaysian light and climate so rooms feel warm and liveable.",
      },
      {
        heading: "Timber, linen and quiet colour palettes",
        body: "Whether you are renovating or building, we keep interiors and systems aligned so wiring, joinery, and light land as one plan.",
      },
      {
        heading: "Living rooms that invite rest",
        body: "We shape the brief around how you use the rooms — not a catalogue of finishes or gadgets — so the outcome feels considered from the first visit.",
      },
      {
        heading: "How Nordic calm meets smart home convenience",
        body: "Technology should stay quiet until you need it. Roomah plans scenes, shading, and control around your rituals — benefit first, brands later.",
      },
    ],
    images: [
      {
        src: "/images/projects/project-01-wide.jpg",
        alt: "Nordic-inspired living room with light timber and linen",
        isPlaceholder: true,
      },
      {
        src: "/images/projects/project-02-wide.jpg",
        alt: "Scandinavian dining nook adapted for Malaysian daylight",
        isPlaceholder: true,
      },
      {
        src: "/images/projects/project-03-wide.jpg",
        alt: "Bedroom with pale wood and soft textiles in Nordic style",
        isPlaceholder: true,
      },
    ],
    relatedLinks: [
      { label: "Minimalist interior design", href: "/minimalist-interior-design" },
      { label: "Modern classic interiors", href: "/modern-classic-interior-design" },
      { label: "Built-in cabinets", href: "/built-in-cabinet" },
    ],
    surface: "day",
  },
  {
    slug: "/modern-classic-interior-design",
    pageName: "Modern Classic Interior Design",
    metaTitle: "Modern Classic Interior Design | Roomah",
    metaDescription: "Modern classic interior design balancing tradition and contemporary ease. Begin your brief with Roomah.",
    title: "Modern classic interior design with enduring proportion",
    supporting: "Modern classic interiors that balance tradition and contemporary ease — formal without rigidity.",
    sections: [
      {
        heading: "Classic interior design details reinterpreted for today",
        body: "Style is a lens, not a sticker. We adapt the language of the brief to Malaysian light and climate so rooms feel warm and liveable.",
      },
      {
        heading: "Mouldings, stone and tailored soft furnishings",
        body: "Whether you are renovating or building, we keep interiors and systems aligned so wiring, joinery, and light land as one plan.",
      },
      {
        heading: "Homes that feel formal without rigidity",
        body: "Whether you are renovating or building, we keep interiors and systems aligned so wiring, joinery, and light land as one plan.",
      },
      {
        heading: "Layering discreet technology into classic rooms",
        body: "Style is a lens, not a sticker. We adapt the language of the brief to Malaysian light and climate so rooms feel warm and liveable.",
      },
    ],
    images: [
      {
        src: "/images/projects/project-01-wide.jpg",
        alt: "Modern classic living room with panelled walls and brass lamps",
        isPlaceholder: true,
      },
      {
        src: "/images/projects/project-02-wide.jpg",
        alt: "Formal dining space with stone table and soft drapery",
        isPlaceholder: true,
      },
      {
        src: "/images/projects/project-03-wide.jpg",
        alt: "Classic bedroom with refined mouldings and calm palette",
        isPlaceholder: true,
      },
    ],
    relatedLinks: [
      { label: "Luxury interior design", href: "/luxury-interior-design" },
      { label: "Bungalow interior design", href: "/bungalow-interior-design" },
      { label: "Nordic interior design", href: "/nordic-interior-design" },
    ],
    surface: "day",
  },
  {
    slug: "/smart-home-system",
    pageName: "Smart Home System",
    metaTitle: "Smart Home System Malaysia | Roomah",
    metaDescription: "A cohesive smart home system for Malaysian residences—lighting, climate and security in one plan. Speak with Roomah.",
    title: "Smart home systems designed around daily rituals",
    supporting: "Lighting, climate, security, and comfort planned as one system for Malaysian residences — quiet until you need it.",
    sections: [
      {
        heading: "Smart home Malaysia homeowners choose for reliability",
        body: "Technology should stay quiet until you need it. Roomah plans scenes, shading, and control around your rituals — benefit first, brands later.",
      },
      {
        heading: "Home automation Malaysia that stays invisible until needed",
        body: "Technology should stay quiet until you need it. Roomah plans scenes, shading, and control around your rituals — benefit first, brands later.",
      },
      {
        heading: "Smart home system Malaysia setups for whole residences",
        body: "Technology should stay quiet until you need it. Roomah plans scenes, shading, and control around your rituals — benefit first, brands later.",
      },
      {
        heading: "Luxury smart home comfort without cluttered gadgets",
        body: "Technology should stay quiet until you need it. Roomah plans scenes, shading, and control around your rituals — benefit first, brands later.",
      },
    ],
    images: [
      {
        src: "/images/smart-home/lighting.jpg",
        alt: "Living room evening scene with coordinated smart lighting",
        isPlaceholder: true,
      },
      {
        src: "/images/smart-home/climate.jpg",
        alt: "Wall keypad controlling a Malaysian smart home system",
        isPlaceholder: true,
      },
      {
        src: "/images/smart-home/security.jpg",
        alt: "Home exterior with discreet smart security and path lights",
        isPlaceholder: true,
      },
    ],
    relatedLinks: [
      { label: "Lasting home control", href: "/knx-smart-home" },
      { label: "Smart curtains", href: "/smart-curtain" },
      { label: "Smart home devices guide", href: "/guides/smart-home-devices" },
    ],
    surface: "night",
  },
  {
    slug: "/knx-smart-home",
    pageName: "KNX Smart Home",
    metaTitle: "KNX Smart Home for Residences | Roomah",
    metaDescription: "KNX systems for homeowners who want reliable, future-ready control. Explore residential KNX with Roomah.",
    title: "KNX made clear for homeowners who want lasting control",
    supporting: "KNX explained for homeowners: a lasting backbone for lighting, shading, and climate that can grow with the home.",
    sections: [
      {
        heading: "What a KNX system means in everyday home life",
        body: "Technology should stay quiet until you need it. Roomah plans scenes, shading, and control around your rituals — benefit first, brands later.",
      },
      {
        heading: "KNX Malaysia residences built for growth over time",
        body: "Technology should stay quiet until you need it. Roomah plans scenes, shading, and control around your rituals — benefit first, brands later.",
      },
      {
        heading: "Lighting, shading and climate on one backbone",
        body: "We shape the brief around how you use the rooms — not a catalogue of finishes or gadgets — so the outcome feels considered from the first visit.",
      },
      {
        heading: "Choosing KNX alongside interior design",
        body: "Technology should stay quiet until you need it. Roomah plans scenes, shading, and control around your rituals — benefit first, brands later.",
      },
    ],
    images: [
      {
        src: "/images/smart-home/lighting.jpg",
        alt: "Residential KNX wall switch in a tailored interior",
        isPlaceholder: true,
      },
      {
        src: "/images/smart-home/climate.jpg",
        alt: "Homeowner adjusting lighting scenes on a KNX panel",
        isPlaceholder: true,
      },
      {
        src: "/images/smart-home/security.jpg",
        alt: "Malaysian living room wired for a discreet KNX system",
        isPlaceholder: true,
      },
    ],
    relatedLinks: [
      { label: "Smart home system", href: "/smart-home-system" },
      { label: "DIY hub vs lasting systems", href: "/guides/home-assistant-vs-knx" },
      { label: "Smart curtains", href: "/smart-curtain" },
    ],
    surface: "night",
  },
  {
    slug: "/smart-curtain",
    pageName: "Smart Curtain",
    metaTitle: "Smart Curtain Malaysia | Roomah",
    metaDescription: "Motorized and smart curtains for privacy, light and comfort. Ask Roomah about shading for your home.",
    title: "Smart curtain solutions for Malaysian light and privacy",
    supporting: "Motorized and smart curtains for Malaysian light and privacy — timed to your day, finished to suit the room.",
    sections: [
      {
        heading: "Smart curtain automation timed to your day",
        body: "Technology should stay quiet until you need it. Roomah plans scenes, shading, and control around your rituals — benefit first, brands later.",
      },
      {
        heading: "Motorized curtain tracks for wide openings",
        body: "Technology should stay quiet until you need it. Roomah plans scenes, shading, and control around your rituals — benefit first, brands later.",
      },
      {
        heading: "Pairing shading with lighting scenes",
        body: "Roomah approaches this with the same care as the rest of your home: calm planning, clear materials, and technology only where it serves daily life.",
      },
      {
        heading: "Materials that suit condo and landed homes",
        body: "Every metre counts. Layouts, built-ins, and shading are planned so light, storage, and calm share the same footprint.",
      },
    ],
    images: [
      {
        src: "/images/smart-home/lighting.jpg",
        alt: "Smart curtain opening across a full-height glass wall",
        isPlaceholder: true,
      },
      {
        src: "/images/smart-home/climate.jpg",
        alt: "Motorized curtain track detail above a living room window",
        isPlaceholder: true,
      },
      {
        src: "/images/smart-home/security.jpg",
        alt: "Bedroom blackout smart curtains in a Malaysian condo",
        isPlaceholder: true,
      },
    ],
    relatedLinks: [
      { label: "Smart home system", href: "/smart-home-system" },
      { label: "Condo interior design", href: "/condo-interior-design" },
      { label: "Lasting home control", href: "/knx-smart-home" },
    ],
    surface: "night",
  },
  {
    slug: "/home-lift",
    pageName: "Home Lift",
    metaTitle: "Home Lift Malaysia for Residences | Roomah",
    metaDescription: "Home lift planning for multi-level Malaysian residences. Discuss suitability and partners with Roomah.",
    title: "Home lifts considered as part of a whole-home design",
    supporting: "When a multi-level home needs easier movement between floors, Roomah helps plan the lift with your interiors — and coordinates with lift partners where the project calls for one.",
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
      { label: "Bungalow interior design", href: "/bungalow-interior-design" },
      { label: "Smart home system", href: "/smart-home-system" },
      { label: "Luxury interior design", href: "/luxury-interior-design" },
    ],
    surface: "day",
  },
  {
    slug: "/guides/smart-home-devices",
    pageName: "Smart Home Devices Guide",
    metaTitle: "Smart Home Devices Guide Malaysia | Roomah",
    metaDescription: "A clear guide to smart home devices—and when a full system serves you better. Read with Roomah's perspective.",
    title: "Smart home devices: what matters before you buy",
    supporting: "A clear Roomah perspective for homeowners deciding how to approach home technology — not a sales pitch for gadgets.",
    sections: [
      {
        heading: "Standalone gadgets versus a planned system",
        body: "Speak with Roomah about suitability for your property type and location; we do not invent awards, prices, or project counts here.",
      },
      {
        heading: "Lighting, sensors and voice control basics",
        body: "Roomah approaches this with the same care as the rest of your home: calm planning, clear materials, and technology only where it serves daily life.",
      },
      {
        heading: "Security and comfort devices that work together",
        body: "Technology should stay quiet until you need it. Roomah plans scenes, shading, and control around your rituals — benefit first, brands later.",
      },
      {
        heading: "When to move from devices to a smart home system",
        body: "Technology should stay quiet until you need it. Roomah plans scenes, shading, and control around your rituals — benefit first, brands later.",
      },
    ],
    images: [
      {
        src: "/images/smart-home/lighting.jpg",
        alt: "Assortment of smart home devices on a console table",
        isPlaceholder: true,
      },
      {
        src: "/images/smart-home/climate.jpg",
        alt: "Homeowner comparing device apps versus a central system",
        isPlaceholder: true,
      },
      {
        src: "/images/smart-home/security.jpg",
        alt: "Guide graphic of device categories for Malaysian homes",
        isPlaceholder: true,
      },
    ],
    relatedLinks: [
      { label: "Smart home system", href: "/smart-home-system" },
      { label: "Lasting home control", href: "/knx-smart-home" },
      { label: "DIY hub vs lasting systems", href: "/guides/home-assistant-vs-knx" },
    ],
    surface: "night",
  },
  {
    slug: "/guides/home-assistant-vs-knx",
    pageName: "Home Assistant vs KNX Guide",
    metaTitle: "Home Assistant vs KNX Guide | Roomah",
    metaDescription: "Compare Home Assistant and KNX for Malaysian homes—DIY flexibility versus lasting infrastructure. Read Roomah's take.",
    title: "Home Assistant versus KNX: choosing the right path",
    supporting: "A clear Roomah perspective for homeowners deciding how to approach home technology — not a sales pitch for gadgets.",
    sections: [
      {
        heading: "What Home Assistant offers DIY enthusiasts",
        body: "Technology should stay quiet until you need it. Roomah plans scenes, shading, and control around your rituals — benefit first, brands later.",
      },
      {
        heading: "Why homeowners choose a KNX backbone",
        body: "Technology should stay quiet until you need it. Roomah plans scenes, shading, and control around your rituals — benefit first, brands later.",
      },
      {
        heading: "Maintenance, upgrades and who supports what",
        body: "Speak with Roomah about suitability for your property type and location; we do not invent awards, prices, or project counts here.",
      },
      {
        heading: "Matching the platform to your interior and lifestyle",
        body: "Speak with Roomah about suitability for your property type and location; we do not invent awards, prices, or project counts here.",
      },
    ],
    images: [
      {
        src: "/images/smart-home/lighting.jpg",
        alt: "Side-by-side concept of DIY hub versus residential KNX panel",
        isPlaceholder: true,
      },
      {
        src: "/images/smart-home/climate.jpg",
        alt: "Homeowner reviewing Home Assistant dashboard on a tablet",
        isPlaceholder: true,
      },
      {
        src: "/images/smart-home/security.jpg",
        alt: "KNX installation cabinet neatly finished in a utility room",
        isPlaceholder: true,
      },
    ],
    relatedLinks: [
      { label: "Lasting home control", href: "/knx-smart-home" },
      { label: "Smart home system", href: "/smart-home-system" },
      { label: "Smart home devices guide", href: "/guides/smart-home-devices" },
    ],
    surface: "night",
  },
];

const bySlug = new Map(seoPages.map((page) => [page.slug, page]));

export function getSeoPage(slug: string): SeoPage {
  const page = bySlug.get(slug);
  if (!page) {
    throw new Error(`Unknown SEO page slug: ${slug}`);
  }
  return page;
}

/** All marketing slugs except home (handled by the day/night home page). */
export const seoRouteSlugs = seoPages
  .map((page) => page.slug)
  .filter((slug) => slug !== "/");
