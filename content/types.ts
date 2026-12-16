export type NavLink = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

export type SiteContent = {
  brand: string;
  nav: NavLink[];
  cta: NavLink;
  footer: {
    ssm: string;
    address: string;
    phone: string;
    serviceAreas: string[];
    /** Secondary service links — keep primary nav lean. */
    serviceLinks: NavLink[];
    social: SocialLink[];
  };
};

export type ProjectTag = "Interior" | "Smart home";

export type ProjectImage = {
  src: string;
  alt: string;
  /** True until a real project photograph replaces this stub. */
  isPlaceholder: boolean;
};

export type Project = {
  slug: string;
  name: string;
  location: string;
  propertyType: string;
  year: string;
  tags: ProjectTag[];
  /** Short project brief for listing / detail pages. */
  brief: string;
  cover: ProjectImage;
  /** Placeholder floor plan until a real drawing exists. */
  floorPlan: ProjectImage;
  gallery: ProjectImage[];
  /** “What the home does” scene lines for project detail. */
  homeScenes: string[];
};

export type PageIntro = {
  title: string;
  supporting: string;
};

export type ServicePageSection = {
  heading: string;
  body: string;
};

export type ServicePageContent = PageIntro & {
  metaTitle: string;
  metaDescription: string;
  sections: ServicePageSection[];
  images: ProjectImage[];
  relatedLinks: NavLink[];
};

export type ContactFormContent = {
  title: string;
  supporting: string;
  submitLabel: string;
  /** Visible note — form is front-end only until wired. */
  note: string;
  propertyTypes: string[];
  services: string[];
  budgetRanges: string[];
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type HeroSceneId = "morning" | "work" | "dinner" | "away";

export type HeroScene = {
  id: HeroSceneId;
  label: string;
  /** Short line describing lights, curtains, and climate for this scene. */
  caption: string;
  image: ProjectImage;
};

export type HeroContent = {
  /** H1 pieces — at most one italic phrase, in the middle. */
  headlineBefore: string;
  headlineItalic: string;
  headlineAfter: string;
  supporting: string;
  primaryCta: NavLink;
  secondaryCta: NavLink;
  scenes: HeroScene[];
  /** Visible note until the real four-scene shoot exists. */
  placeholderNote: string;
};

export type NeedCard = {
  id: string;
  title: string;
  description: string;
  href: string;
  image: ProjectImage;
};

export type SmartHomeRow = {
  id: "lighting" | "climate" | "security" | "entertainment";
  title: string;
  /** Benefit-first copy; device brands last or omitted in placeholders. */
  benefit: string;
  devicesNote: string;
  image: ProjectImage;
};

export type ProcessStep = {
  number: number;
  title: string;
  description: string;
  /** Who typically owns this step — placeholder-safe. */
  who: string;
  /** Always keep the bracketed token visible, e.g. `[DURATION]`. */
  duration: string;
};

export type PricingTier = {
  propertyType: string;
  /** Always keep the bracketed token visible, e.g. `RM [AMOUNT]`. */
  startingFrom: string;
  note: string;
};

export type ProofContent = {
  /** Hide the Proof section until a real client quote exists. */
  visible: false;
  quote: string;
  attribution: string;
};

export type ClosingCtaContent = {
  headline: string;
  supporting: string;
  whatsappLabel: string;
  /** Placeholder WhatsApp deep link — replace `[WHATSAPP]` with a real number. */
  whatsappHref: string;
  formHint: string;
};

export type HomeContent = {
  hero: HeroContent;
  need: {
    heading: string;
    supporting: string;
    cards: NeedCard[];
  };
  projects: {
    heading: string;
    supporting: string;
    /** Slugs shown in the home uneven grid (order = grid order). */
    featuredSlugs: string[];
  };
  smartHome: {
    heading: string;
    supporting: string;
    rows: SmartHomeRow[];
  };
  process: {
    heading: string;
    supporting: string;
    steps: ProcessStep[];
  };
  pricing: {
    heading: string;
    supporting: string;
    tiers: PricingTier[];
  };
  proof: ProofContent;
  faq: {
    heading: string;
    items: FaqItem[];
  };
  closingCta: ClosingCtaContent;
};
