import type { ComponentMeta } from "../../meta.types";

export const sliderMeta = {
  component: {
    name: "Slider",
    category: "atoms",
    type: "input",
    description:
      "Slider lets users select a value (or range) from a continuous or discrete range by dragging a thumb along a track. Three structural variants: Continuous (free-range), Marks (snaps to discrete stops), and Range (two thumbs for min/max selection). Supports small and medium sizes, primary and secondary palette, and enabled/hover/disabled states. Orientation is horizontal (vertical omitted for explorer).",
    path: "packages/ui-next/src/components/Slider/Slider.tsx",
    figma: { nodeId: "6562-39045" },
  },

  props: {
    value: {
      type: "number",
      default: 30,
      description: "Current value for continuous and marks variants (0–max).",
    },
    valueLow: {
      type: "number",
      default: 20,
      description: "Lower bound value for the range variant.",
    },
    valueHigh: {
      type: "number",
      default: 70,
      description: "Upper bound value for the range variant.",
    },
    min: {
      type: "number",
      default: 0,
      description: "Minimum selectable value.",
    },
    max: {
      type: "number",
      default: 100,
      description: "Maximum selectable value.",
    },
    color: {
      type: '"primary" | "secondary"',
      default: '"primary"',
      description: "Palette color applied to the track, thumb, and marks.",
    },
    size: {
      type: '"small" | "medium"',
      default: '"medium"',
      description:
        "Small: 12px thumb, 2px rail/track. Medium: 20px thumb, 4px rail / 6px track (raised look).",
    },
    variant: {
      type: '"continuous" | "marks" | "range"',
      default: '"continuous"',
      description:
        'continuous = free drag; marks = snaps to discrete stops with tick dots; range = two thumbs for a value band.',
    },
    disabled: {
      type: "boolean",
      default: false,
      description: "Replaces all color with rgba(0,0,0,0.26) and disables interaction.",
    },
    showTooltip: {
      type: "boolean",
      default: false,
      description:
        "Renders a grey-600 tooltip bubble above each thumb displaying the current value.",
    },
    showValues: {
      type: "boolean",
      default: false,
      description: "Renders min / max labels below the track (body2 typography).",
    },
    marks: {
      type: "number",
      default: 5,
      description: "Number of tick marks for the marks variant (e.g. 5 → marks at 0 25 50 75 100).",
    },
  },

  variants: {
    axes: {
      variant: ["continuous", "marks", "range"],
      size:    ["small", "medium"],
      color:   ["primary", "secondary"],
      state:   ["enabled", "hovered", "disabled"],
    },
    purpose: {
      "variant:continuous": "Most common — free drag within a range. Use for volume, zoom, brightness.",
      "variant:marks":      "Discrete steps — use when valid values are a fixed set (e.g. compression levels).",
      "variant:range":      "Two-handle band selection — use for price ranges, date spans, filter windows.",
      "size:small":         "Dense UIs, sidebars, or compact form layouts.",
      "state:hovered":      "Shows the ripple ring around the thumb — indicates focus/interaction intent.",
      "state:disabled":     "Field is read-only; all chrome turns grey, pointer-events removed.",
    },
  },

  relationships: {
    usedBy: ["MediaPlayer (volume)", "FilterDrawer (price range)", "Rating (internally uses value)"],
    similar: ["Rating", "Select", "NumberInput"],
    screenReader:
      "Render a native <input type='range'> behind the visual layer for keyboard / AT support. aria-valuemin, aria-valuemax, aria-valuenow are required.",
    keyboard: {
      ArrowLeft: "Decrease value by step",
      ArrowRight: "Increase value by step",
      Home: "Jump to min",
      End: "Jump to max",
    },
  },

  tokens: {
    sizes: {
      "thumb/small":  "12px",
      "thumb/medium": "20px",
      "rail/small":   "2px",
      "rail/medium":  "4px",
      "track/small":  "2px",
      "track/medium": "6px",
      mark:           "2px",
    },
    colors: {
      primary:   "var(--color-primary-main, #1976d2)",
      secondary: "var(--color-secondary-main, #9c27b0)",
      disabled:  "rgba(0, 0, 0, 0.26)",
      rail:      "color @ opacity 0.38",
      tooltip:   "var(--color-grey-600, #757575)",
    },
    hover: {
      primary:   "0 0 0 14px rgba(25,118,210,0.16)",
      secondary: "0 0 0 14px rgba(156,39,176,0.16)",
    },
  },

  aiHints: {
    priority: "high",
    keywords: [
      "slider", "range", "continuous", "marks", "thumb", "track",
      "volume", "price range", "filter", "draggable input",
    ],
    selectionCriteria: {
      default:       "Use when the user must select a numeric value from a continuous or discrete range.",
      "vs Select":   "Prefer Slider when the range is wide (>10 values) and precision matters less than feel. Use Select for a short list of labelled options.",
      "vs Rating":   "Rating is a specialised 1–5 star Slider. Use Rating only for user ratings; use Slider for any other numeric range.",
      "vs NumberInput": "If the user needs to type an exact value, prefer a NumberInput. Combine Slider + NumberInput for best UX on wide ranges.",
    },
    usage: {
      antiPatterns: [
        {
          scenario: "Using a Slider for binary on/off selection",
          reason:   "A Slider with only two stops is confusing — the thumb has nowhere interesting to go.",
          alternative: "Use a Switch or a pair of Radio buttons.",
        },
        {
          scenario: "Omitting aria-valuemin / aria-valuemax / aria-valuenow",
          reason:   "Screen reader users will hear no meaningful value — the component becomes inaccessible.",
          alternative: "Always expose a native <input type='range'> or add ARIA attributes to the thumb.",
        },
        {
          scenario: "Using marks variant with >10 ticks",
          reason:   "Dense tick marks become unreadable and look like noise.",
          alternative: "Reduce the step count, or switch to Continuous and add min/max labels only.",
        },
      ],
    },
  },
} satisfies ComponentMeta;
