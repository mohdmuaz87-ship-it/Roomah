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
