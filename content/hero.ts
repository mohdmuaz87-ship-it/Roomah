import type { HeroContent } from "./types";

/**
 * Hero copy and placeholder scene set.
 * Images are one room with four exposure/colour edits — marked placeholder
 * until a real fixed-tripod shoot replaces them.
 */
export const hero: HeroContent = {
  headlineBefore: "Homes designed around ",
  headlineItalic: "how you live",
  headlineAfter: ".",
  supporting:
    "Interior design and smart home, planned together so light, climate and daily routines feel natural.",
  primaryCta: { label: "Start a project", href: "/contact" },
  secondaryCta: { label: "See projects", href: "/projects" },
  defaultSceneId: "morning",
  scenes: [
    {
      id: "morning",
      label: "Morning",
      atmosphere: "Soft daylight. Sheers open. Climate rises gently with the room.",
      image: {
        src: "/hero/morning.jpg",
        width: 2400,
        height: 1600,
        alt: "Placeholder: same living room in morning light (exposure edit)",
        placeholder: true,
      },
    },
    {
      id: "work",
      label: "Work",
      atmosphere: "Focused task lighting. Sheers half-drawn. Cooler air for concentration.",
      image: {
        src: "/hero/work.jpg",
        width: 2400,
        height: 1600,
        alt: "Placeholder: same living room set for work (exposure edit)",
        placeholder: true,
      },
    },
    {
      id: "dinner",
      label: "Dinner",
      atmosphere: "Warm low lamps. Curtains closed. Climate holds a comfortable evening.",
      image: {
        src: "/hero/dinner.jpg",
        width: 2400,
        height: 1600,
        alt: "Placeholder: same living room at dinner (exposure edit)",
        placeholder: true,
      },
    },
    {
      id: "away",
      label: "Away",
      atmosphere: "House dimmed. Curtains shut. Security and climate watch the empty rooms.",
      image: {
        src: "/hero/away.jpg",
        width: 2400,
        height: 1600,
        alt: "Placeholder: same living room while away (exposure edit)",
        placeholder: true,
      },
    },
  ],
};
