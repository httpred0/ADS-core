import type { ComponentMeta } from "../../meta.types";

export const switchMeta = {
  component: {
    name: "Switch",
    category: "atoms",
    type: "input",
    description:
      "Switch toggles a single setting immediately on or off. It differs from Checkbox in semantics: a switch takes immediate effect (like a light switch), while a checkbox is a selection that applies on form submission. Supports 7 palette colors, small and medium sizes, checked/unchecked, and enabled/hovered/disabled states.",
    path: "packages/ui-next/src/components/Switch/Switch.tsx",
    figma: { nodeId: "6564-39128" },
  },

  props: {
    checked: {
      type: "boolean",
      default: false,
      description: "Whether the switch is on (true) or off (false).",
    },
    color: {
      type: '"default" | "primary" | "secondary" | "error" | "warning" | "info" | "success"',
      default: '"primary"',
      description:
        "Palette color applied to the track and knob ripple when checked. Has no visible effect when unchecked (track stays rgba(0,0,0,0.38)).",
    },
    size: {
      type: '"small" | "medium"',
      default: '"medium"',
      description:
        "Small: 40×24px container, 15px thumb, 24×10px track. Medium: 58×38px container, 20px thumb, 34×14px track.",
    },
    disabled: {
      type: "boolean",
      default: false,
      description: "Disables interaction. Track becomes rgba(0,0,0,0.12), thumb turns grey-400.",
    },
    hovered: {
      type: "boolean",
      default: false,
      description:
        "Simulates the hover state — shows a ripple ring around the knob. For explorer/design preview only.",
    },
    onChange: {
      type: "(checked: boolean) => void",
      description: "Called with the new checked value when the switch is clicked.",
    },
  },

  variants: {
    axes: {
      checked: [false, true],
      color:   ["default", "primary", "secondary", "error", "warning", "info", "success"],
      size:    ["small", "medium"],
      state:   ["enabled", "hovered", "focused", "pressed", "disabled"],
    },
    purpose: {
      "checked:false":     "Off state — track is always rgba(0,0,0,0.38) regardless of color prop.",
      "checked:true":      "On state — track fills with palette color at 50% opacity.",
      "color:primary":     "Default for most switches — blue when on.",
      "color:secondary":   "Alternative brand color.",
      "color:error/warning/success": "Use contextually (e.g. error=true switch for a dangerous toggle).",
      "state:hovered":     "Ripple ring around the knob — 14px (medium) or 8px (small) spread.",
      "state:disabled":    "Grey track and grey thumb, pointer-events removed.",
    },
  },

  relationships: {
    composedInto: ["SwitchFormControlLabel", "SwitchGroup"],
    keyboard: {
      Space: "Toggle on/off",
      Tab:   "Move focus to next focusable element",
    },
    screenReader:
      "Render as <input type='checkbox' role='switch'> with aria-checked for full AT support. The visual element gets role='switch' and aria-checked.",
  },

  tokens: {
    dimensions: {
      "medium/container": "58 × 38px",
      "medium/track":     "34 × 14px at left: 12px",
      "medium/thumb":     "20px circle in 38px touch area",
      "medium/checked/translateX": "20px",
      "small/container":  "40 × 24px",
      "small/track":      "24 × 10px at left: 8px",
      "small/thumb":      "15px circle in 24px touch area",
      "small/checked/translateX": "15px",
    },
    colors: {
      "track/unchecked":        "rgba(0,0,0,0.38)",
      "track/checked/primary":  "rgba(25,118,210,0.5)",
      "track/checked/secondary":"rgba(156,39,176,0.5)",
      "track/disabled":         "rgba(0,0,0,0.12)",
      "thumb/enabled":          "#fff with elevation/1 shadow",
      "thumb/disabled":         "#bdbdbd (grey-400)",
      "ripple/unchecked/hover": "rgba(0,0,0,0.08)",
      "ripple/checked/primary": "rgba(25,118,210,0.08)",
    },
  },

  aiHints: {
    priority: "high",
    keywords: [
      "switch", "toggle", "on off", "boolean control", "settings",
      "enable disable", "activate", "dark mode toggle",
    ],
    selectionCriteria: {
      default:
        "Use Switch when the action takes immediate effect with no required form submission.",
      "vs Checkbox":
        "Checkbox is for selection/inclusion in a form (requires Save). Switch is for an immediate setting change (no Save needed).",
      "vs Radio":
        "Radio selects one from many mutually-exclusive options. Switch is a binary on/off for a single setting.",
      "vs Button (toggle)":
        "Use a Toggle Button for visual/tool state (bold, italic). Use Switch for system settings that persist.",
    },
    usage: {
      antiPatterns: [
        {
          scenario: "Using Switch inside a form that requires explicit Save",
          reason:   "Switch implies immediate effect. If users can cancel, use a Checkbox instead.",
          alternative: "Checkbox with a Save/Cancel button pair.",
        },
        {
          scenario: "Using Switch for a group of mutually-exclusive options",
          reason:   "Switches are independent booleans. Mutual exclusion requires Radio buttons.",
          alternative: "RadioGroup with distinct option labels.",
        },
        {
          scenario: "Not labelling a Switch",
          reason:   "Screen readers need a text label to announce what is being toggled.",
          alternative: "Always use SwitchFormControlLabel or provide an aria-label.",
        },
      ],
    },
  },
} satisfies ComponentMeta;
