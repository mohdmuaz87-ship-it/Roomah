import type { Project } from "./types";

/**
 * Placeholder projects only — no real clients, locations, or years.
 * Several entries so the home uneven grid (7+5 / 4+8) and /projects filters have data.
 * Tags mix Interior, Smart home, and both.
 */
export const projects: Project[] = [
  {
    slug: "project-01",
    name: "[PROJECT NAME]",
    location: "[LOCATION A]",
    propertyType: "Condo",
    year: "[YEAR]",
    tags: ["Interior", "Smart home"],
    brief:
      "[BRIEF] Interior layout and smart lighting planned together for a [PROPERTY TYPE] in [LOCATION].",
    cover: {
      src: "/placeholders/projects/project-01-wide.svg",
      alt: "Placeholder wide photo for [PROJECT NAME]",
      isPlaceholder: true,
    },
    floorPlan: {
      src: "/placeholders/projects/floor-plan.svg",
      alt: "Placeholder floor plan for [PROJECT NAME]",
      isPlaceholder: true,
    },

    gallery: [
      {
        src: "/placeholders/projects/project-01-medium-1.svg",
        alt: "Placeholder medium photo 1 for [PROJECT NAME]",
        isPlaceholder: true,
      },
      {
        src: "/placeholders/projects/project-01-medium-2.svg",
        alt: "Placeholder medium photo 2 for [PROJECT NAME]",
        isPlaceholder: true,
      },
      {
        src: "/placeholders/projects/project-01-detail-1.svg",
        alt: "Placeholder detail photo 1 for [PROJECT NAME]",
        isPlaceholder: true,
      },
      {
        src: "/placeholders/projects/project-01-detail-2.svg",
        alt: "Placeholder detail photo 2 for [PROJECT NAME]",
        isPlaceholder: true,
      },
    ],
    homeScenes: [
      "[SCENE] Morning — lights and curtains for [BRIEF BEHAVIOUR]",
      "[SCENE] Work — [BRIEF BEHAVIOUR]",
      "[SCENE] Dinner — [BRIEF BEHAVIOUR]",
      "[SCENE] Away — [BRIEF BEHAVIOUR]",
    ],
  },
  {
    slug: "project-02",
    name: "[PROJECT NAME]",
    location: "[LOCATION B]",
    propertyType: "Terrace",
    year: "[YEAR]",
    tags: ["Interior"],
    brief:
      "[BRIEF] Full interior for a [PROPERTY TYPE] in [LOCATION]. Smart home not included on this entry.",
    cover: {
      src: "/placeholders/projects/project-02-wide.svg",
      alt: "Placeholder wide photo for [PROJECT NAME]",
      isPlaceholder: true,
    },
    floorPlan: {
      src: "/placeholders/projects/floor-plan.svg",
      alt: "Placeholder floor plan for [PROJECT NAME]",
      isPlaceholder: true,
    },

    gallery: [
      {
        src: "/placeholders/projects/project-02-medium-1.svg",
        alt: "Placeholder medium photo 1 for [PROJECT NAME]",
        isPlaceholder: true,
      },
      {
        src: "/placeholders/projects/project-02-medium-2.svg",
        alt: "Placeholder medium photo 2 for [PROJECT NAME]",
        isPlaceholder: true,
      },
      {
        src: "/placeholders/projects/project-02-detail-1.svg",
        alt: "Placeholder detail photo 1 for [PROJECT NAME]",
        isPlaceholder: true,
      },
      {
        src: "/placeholders/projects/project-02-detail-2.svg",
        alt: "Placeholder detail photo 2 for [PROJECT NAME]",
        isPlaceholder: true,
      },
    ],
    homeScenes: [
      "[SCENE] Day living — [BRIEF BEHAVIOUR]",
      "[SCENE] Evening — [BRIEF BEHAVIOUR]",
    ],
  },
  {
    slug: "project-03",
    name: "[PROJECT NAME]",
    location: "[LOCATION A]",
    propertyType: "Semi-D",
    year: "[YEAR]",
    tags: ["Smart home"],
    brief:
      "[BRIEF] Smart lighting, climate, and security retrofit for a finished [PROPERTY TYPE] in [LOCATION].",
    cover: {
      src: "/placeholders/projects/project-03-wide.svg",
      alt: "Placeholder wide photo for [PROJECT NAME]",
      isPlaceholder: true,
    },
    floorPlan: {
      src: "/placeholders/projects/floor-plan.svg",
      alt: "Placeholder floor plan for [PROJECT NAME]",
      isPlaceholder: true,
    },

    gallery: [
      {
        src: "/placeholders/projects/project-03-medium-1.svg",
        alt: "Placeholder medium photo 1 for [PROJECT NAME]",
        isPlaceholder: true,
      },
      {
        src: "/placeholders/projects/project-03-medium-2.svg",
        alt: "Placeholder medium photo 2 for [PROJECT NAME]",
        isPlaceholder: true,
      },
      {
        src: "/placeholders/projects/project-03-detail-1.svg",
        alt: "Placeholder detail photo 1 for [PROJECT NAME]",
        isPlaceholder: true,
      },
      {
        src: "/placeholders/projects/project-03-detail-2.svg",
        alt: "Placeholder detail photo 2 for [PROJECT NAME]",
        isPlaceholder: true,
      },
    ],
    homeScenes: [
      "[SCENE] Arrive home — [BRIEF BEHAVIOUR]",
      "[SCENE] Away — [BRIEF BEHAVIOUR]",
      "[SCENE] Night — [BRIEF BEHAVIOUR]",
    ],
  },
  {
    slug: "project-04",
    name: "[PROJECT NAME]",
    location: "[LOCATION C]",
    propertyType: "Bungalow",
    year: "[YEAR]",
    tags: ["Interior", "Smart home"],
    brief:
      "[BRIEF] Combined interior and smart-home plan for a [PROPERTY TYPE] in [LOCATION].",
    cover: {
      src: "/placeholders/projects/project-04-wide.svg",
      alt: "Placeholder wide photo for [PROJECT NAME]",
      isPlaceholder: true,
    },
    floorPlan: {
      src: "/placeholders/projects/floor-plan.svg",
      alt: "Placeholder floor plan for [PROJECT NAME]",
      isPlaceholder: true,
    },

    gallery: [
      {
        src: "/placeholders/projects/project-04-medium-1.svg",
        alt: "Placeholder medium photo 1 for [PROJECT NAME]",
        isPlaceholder: true,
      },
      {
        src: "/placeholders/projects/project-04-medium-2.svg",
        alt: "Placeholder medium photo 2 for [PROJECT NAME]",
        isPlaceholder: true,
      },
      {
        src: "/placeholders/projects/project-04-detail-1.svg",
        alt: "Placeholder detail photo 1 for [PROJECT NAME]",
        isPlaceholder: true,
      },
      {
        src: "/placeholders/projects/project-04-detail-2.svg",
        alt: "Placeholder detail photo 2 for [PROJECT NAME]",
        isPlaceholder: true,
      },
    ],
    homeScenes: [
      "[SCENE] Morning — [BRIEF BEHAVIOUR]",
      "[SCENE] Work — [BRIEF BEHAVIOUR]",
      "[SCENE] Dinner — [BRIEF BEHAVIOUR]",
      "[SCENE] Away — [BRIEF BEHAVIOUR]",
    ],
  },
  {
    slug: "project-05",
    name: "[PROJECT NAME]",
    location: "[LOCATION B]",
    propertyType: "Condo",
    year: "[YEAR]",
    tags: ["Interior"],
    brief:
      "[BRIEF] Interior-only refresh for a [PROPERTY TYPE] in [LOCATION].",
    cover: {
      src: "/placeholders/projects/project-05-wide.svg",
      alt: "Placeholder wide photo for [PROJECT NAME]",
      isPlaceholder: true,
    },
    floorPlan: {
      src: "/placeholders/projects/floor-plan.svg",
      alt: "Placeholder floor plan for [PROJECT NAME]",
      isPlaceholder: true,
    },

    gallery: [
      {
        src: "/placeholders/projects/project-05-medium-1.svg",
        alt: "Placeholder medium photo 1 for [PROJECT NAME]",
        isPlaceholder: true,
      },
      {
        src: "/placeholders/projects/project-05-medium-2.svg",
        alt: "Placeholder medium photo 2 for [PROJECT NAME]",
        isPlaceholder: true,
      },
      {
        src: "/placeholders/projects/project-05-detail-1.svg",
        alt: "Placeholder detail photo 1 for [PROJECT NAME]",
        isPlaceholder: true,
      },
      {
        src: "/placeholders/projects/project-05-detail-2.svg",
        alt: "Placeholder detail photo 2 for [PROJECT NAME]",
        isPlaceholder: true,
      },
    ],
    homeScenes: ["[SCENE] Living — [BRIEF BEHAVIOUR]"],
  },
  {
    slug: "project-06",
    name: "[PROJECT NAME]",
    location: "[LOCATION C]",
    propertyType: "Terrace",
    year: "[YEAR]",
    tags: ["Interior", "Smart home"],
    brief:
      "[BRIEF] Interior plus lighting and climate automation for a [PROPERTY TYPE] in [LOCATION].",
    cover: {
      src: "/placeholders/projects/project-06-wide.svg",
      alt: "Placeholder wide photo for [PROJECT NAME]",
      isPlaceholder: true,
    },
    floorPlan: {
      src: "/placeholders/projects/floor-plan.svg",
      alt: "Placeholder floor plan for [PROJECT NAME]",
      isPlaceholder: true,
    },

    gallery: [
      {
        src: "/placeholders/projects/project-06-medium-1.svg",
        alt: "Placeholder medium photo 1 for [PROJECT NAME]",
        isPlaceholder: true,
      },
      {
        src: "/placeholders/projects/project-06-medium-2.svg",
        alt: "Placeholder medium photo 2 for [PROJECT NAME]",
        isPlaceholder: true,
      },
      {
        src: "/placeholders/projects/project-06-detail-1.svg",
        alt: "Placeholder detail photo 1 for [PROJECT NAME]",
        isPlaceholder: true,
      },
      {
        src: "/placeholders/projects/project-06-detail-2.svg",
        alt: "Placeholder detail photo 2 for [PROJECT NAME]",
        isPlaceholder: true,
      },
    ],
    homeScenes: [
      "[SCENE] Morning — [BRIEF BEHAVIOUR]",
      "[SCENE] Dinner — [BRIEF BEHAVIOUR]",
      "[SCENE] Away — [BRIEF BEHAVIOUR]",
    ],
  },
];
