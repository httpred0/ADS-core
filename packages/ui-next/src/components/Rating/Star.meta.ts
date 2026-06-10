import type { ComponentMeta } from "../../meta.types";

export const starMeta = {
  component: {
    name: "Star",
    category: "atoms",
    type: "display",
    description:
      "Star is the atomic visual unit of the Rating component. It renders a single 5-pointed star in one of three states: empty (grey outline), full (gold fill), or half (gold left half + grey right half). The half state is achieved by stacking an outline SVG behind a clipped filled SVG — no images or masks required.",
    path: "packages/ui-next/src/components/Rating/Star.tsx",
    figma: { nodeId: "6562-39569" },
  },
  props: {
    active: {
      type: '"empty" | "half" | "full"',
      default: '"empty"',
      description: "Fill level of the star. half renders the left 50% gold and right 50% grey.",
    },
    size: {
      type: '"small" | "medium" | "large"',
      default: '"medium"',
      description: "Icon size. small=18px, medium=24px, large=30px.",
    },
    hovered: {
      type: "boolean",
      default: false,
      description: "Forces the amber ripple ring visible — used for preview/demo states.",
    },
  },
  variants: {
    axes: {
      active: ["empty", "half", "full"],
      size: ["small", "medium", "large"],
      hovered: [false, true],
    },
    purpose: {
      "active:full":   "Selected / scored star — gold fill.",
      "active:half":   "Half point — left half gold, right half grey outline.",
      "active:empty":  "Unscored star — grey outline only.",
      "hovered:true":  "Preview of hover ripple ring around the star.",
    },
  },
  relationships: {
    role: "presentation (aria-hidden inside Rating)",
    usedBy: ["Rating"],
    note: "Star is an internal atom. Do not render it standalone in product UI — use Rating instead.",
  },
  tokens: {
    sizes: {
      small:  "18 × 18 px",
      medium: "24 × 24 px",
      large:  "30 × 30 px",
    },
    colors: {
      "--rating-active-fill":  "#ffb400 — gold fill for active/half-active stars",
      "--rating-empty-color":  "rgba(0,0,0,0.26) — grey outline for empty stars",
      "--rating-hover-bg":     "rgba(255,180,0,0.16) — amber ripple ring on hover",
    },
  },
  aiHints: {
    priority: "low",
    keywords: ["star", "rating star", "star icon"],
    selectionCriteria: {
      default: "Internal building block for Rating. Not used directly in product UI.",
    },
  },
} satisfies ComponentMeta;
