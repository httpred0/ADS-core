import type { ComponentMeta } from "../../meta.types";

export const ratingMeta = {
  component: {
    name: "Rating",
    category: "atoms",
    type: "input",
    description:
      "Rating displays a row of 5 stars that lets users express an opinion (read-only) or submit one (interactive). Stars can show whole or half values. Active stars are gold (#ffb400), empty stars are grey outlines. The component supports three sizes, disabled and read-only modes, and half-precision (0.5 step) in addition to the default whole-star precision.",
    path: "packages/ui-next/src/components/Rating/Rating.tsx",
    figma: { nodeId: "6562-39624" },
  },
  props: {
    value: {
      type: "number",
      description: "Controlled value. Range 0–max. Supports 0.5 increments when precision=0.5.",
    },
    defaultValue: {
      type: "number",
      default: 0,
      description: "Initial value for uncontrolled usage.",
    },
    max: {
      type: "number",
      default: 5,
      description: "Total number of stars rendered and the maximum selectable value.",
    },
    precision: {
      type: "0.5 | 1",
      default: 1,
      description:
        "Minimum increment. 1 = whole stars; 0.5 = half-star steps. Figma default is 0.5 (shows the half state).",
    },
    size: {
      type: '"small" | "medium" | "large"',
      default: '"medium"',
      description: "Star icon size. small=18px, medium=24px, large=30px.",
    },
    disabled: {
      type: "boolean",
      default: false,
      description: "Renders at 38% opacity and blocks all interaction.",
    },
    readOnly: {
      type: "boolean",
      default: false,
      description: "Shows the rating but prevents the user from changing it. No opacity change.",
    },
    onChange: {
      type: "(value: number) => void",
      description: "Called with the newly selected value when the user clicks a star.",
    },
  },
  variants: {
    axes: {
      size: ["small", "medium", "large"],
      precision: [1, 0.5],
      disabled: [false, true],
      readOnly: [false, true],
    },
    purpose: {
      "precision:0.5":  "Show nuanced feedback (e.g. 3.5 stars from an average).",
      "disabled:true":  "Locked — cannot be changed; use when the rating period has closed.",
      "readOnly:true":  "Display mode — shows an existing score, no interaction.",
      "size:small":     "Compact lists, data tables, card footers.",
      "size:large":     "Hero placement, prominent feedback prompts.",
    },
    invalidCombinations: [
      "disabled:true + readOnly:true — disabled already blocks interaction; readOnly is redundant.",
    ],
  },
  relationships: {
    composedOf: ["Star"],
    role: "img (role attribute on the container)",
    screenReader:
      'The root element has role="img" and aria-label="N out of 5 stars". Individual stars are aria-hidden.',
    keyboardSupport:
      "Not natively keyboard-navigable in this implementation. For production use, see MUI Rating which adds arrow-key navigation via radio group semantics.",
  },
  tokens: {
    colors: {
      "--rating-active-fill":      "#ffb400 — gold, active and half-active stars",
      "--rating-empty-color":      "rgba(0,0,0,0.26) — grey outline, empty stars",
      "--rating-hover-bg":         "rgba(255,180,0,0.16) — amber ripple ring on star hover",
      "--rating-disabled-opacity": "0.38 — opacity when disabled",
    },
    sizes: {
      small:  "18 × 18 px star, 1px gap",
      medium: "24 × 24 px star, 1px gap",
      large:  "30 × 30 px star, 2px gap",
    },
    halfStarTechnique: "Outline SVG (grey) behind + filled SVG (gold) clipped to left 50% via overflow:hidden on a width:50% container.",
  },
  aiHints: {
    priority: "high",
    keywords: [
      "rating",
      "star rating",
      "review",
      "score",
      "feedback",
      "opinion",
      "stars",
      "5 stars",
    ],
    selectionCriteria: {
      default:
        "Use when you need users to rate something on a 1–5 scale (or read back an existing average rating).",
      "vs Slider":
        "Rating is for subjective preference/quality feedback with a maximum of ~10 stars. Slider is for continuous values like volume, price range, or progress.",
      "vs Select":
        "Rating gives visual star metaphor which is more intuitive for satisfaction/quality. Select is better when the levels need explicit prose labels (Poor / Fair / Good…).",
    },
    usage: {
      useCases: [
        "Product review submission",
        "Displaying average user score on a product card",
        "App feedback prompt",
        "Content quality rating",
        "Service satisfaction survey",
      ],
      commonPatterns: [
        {
          name: "Interactive rating",
          composition: `<Rating value={userScore} onChange={setUserScore} precision={0.5} />`,
        },
        {
          name: "Read-only average",
          composition: `<Rating value={avgScore} precision={0.5} readOnly />`,
        },
        {
          name: "Small card footer",
          composition: `<Rating value={3.5} size="small" precision={0.5} readOnly />`,
        },
      ],
      antiPatterns: [
        {
          scenario: "Rating with more than 10 stars",
          reason: "Too many stars are hard to scan and exceed the 1–5 / 1–10 mental model.",
          alternative: "Use a Slider for continuous fine-grained numeric input.",
        },
        {
          scenario: "Using Rating for binary choices",
          reason: "A single star suggests on/off, not a scored scale.",
          alternative: "Use a Checkbox or Toggle for binary liked/unliked feedback.",
        },
      ],
    },
  },
} satisfies ComponentMeta;
