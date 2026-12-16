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
    social: SocialLink[];
  };
};

export type ProjectTag = "Interior" | "Smart home";

export type Project = {
  slug: string;
  name: string;
  location: string;
  propertyType: string;
  year: string;
  tags: ProjectTag[];
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type HeroSceneId = "morning" | "work" | "dinner" | "away";

export type HeroScene = {
  id: HeroSceneId;
  label: string;
  /** Short line for lights, curtains, climate in this scene. */
  atmosphere: string;
  image: {
    src: string;
    width: number;
    height: number;
    alt: string;
    /** True until a real fixed-tripod shoot replaces this exposure edit. */
    placeholder: true;
  };
};

export type HeroContent = {
  headlineBefore: string;
  headlineItalic: string;
  headlineAfter: string;
  supporting: string;
  primaryCta: NavLink;
  secondaryCta: NavLink;
  scenes: HeroScene[];
  defaultSceneId: HeroSceneId;
};
