import type { ComponentMeta } from "../../meta.types";

export const radioMeta = {
  component: {
    name: "Radio",
    category: "atoms",
    type: "input",
    description:
      "A Radio button lets the user select exactly one option from a set. It renders as a circular outer ring with an animated inner dot that fills on selection. Structurally identical to Checkbox (ripple wrapper → hidden native input → visual indicator) but uses border-radius:50% and an inner dot rather than a square box and checkmark.",
    path: "packages/ui-next/src/components/Radio/Radio.tsx",
    figma: { nodeId: "6558-39273" },
  },
  props: {
    checked: {
      type: "boolean",
      default: false,
      description: "Whether this radio button is selected.",
    },
    onChange: {
      type: "React.ChangeEventHandler<HTMLInputElement>",
      description: "Change handler — typically updates the selected value in a radio group.",
    },
    color: {
      type: '"default" | "primary" | "secondary" | "error" | "success" | "warning" | "info"',
      default: '"primary"',
      description:
        "Palette role. Sets both the outer ring border color and the inner dot fill. default = text-secondary grey.",
    },
    size: {
      type: '"small" | "medium" | "large"',
      default: '"medium"',
      description:
        "Touch-target diameter. small=38px (20px icon), medium=42px (24px icon), large=46px (28px icon). All sizes use 9px padding around the icon.",
    },
    disabled: {
      type: "boolean",
      default: false,
      description: "Prevents interaction; ring and dot render in the disabled token color.",
    },
    name: {
      type: "string",
      description: "Groups radio buttons together — only one radio with the same name can be selected.",
    },
    value: {
      type: "string",
      description: "The value submitted by the form when this radio is selected.",
    },
  },
  variants: {
    axes: {
      color: ["default", "primary", "secondary", "error", "success", "warning", "info"],
      size: ["small", "medium", "large"],
      checked: [false, true],
    },
    purpose: {
      "color:primary": "Default choice for most radio groups.",
      "color:error":   "Use inside a field that has a validation error.",
      "size:small":    "Dense lists, data tables, compact forms.",
      "size:large":    "Touch-optimised UIs or when extra visibility is needed.",
    },
    invalidCombinations: [],
  },
  relationships: {
    role: "radio",
    mustBeInsideOne: "RadioGroup (implicit) — same `name` attribute groups radios semantically",
    optionalParent: "FormControlLabel, FormGroup",
    keyboardSupport: "Tab / Shift+Tab moves between groups. Arrow keys move within a group. Space selects the focused radio.",
    screenReader:
      'Rendered as <input type="radio">. Announces role "radio", accessible name (from label or aria-label), checked/unchecked state, and disabled state.',
  },
  tokens: {
    geometry: {
      "icon/small":  "20px outer ring",
      "icon/medium": "24px outer ring",
      "icon/large":  "28px outer ring",
      "dot/small":   "10px inner dot",
      "dot/medium":  "12px inner dot",
      "dot/large":   "14px inner dot",
      "padding":     "9px (all sizes) → touch targets: 38/42/46px",
      "ring-width":  "2px border",
    },
    motion: {
      "dot-appear": "scale(0→1) 150ms cubic-bezier(0.4,0,1,1)",
    },
  },
  aiHints: {
    priority: "high",
    keywords: [
      "radio",
      "radio button",
      "single select",
      "option",
      "choice",
      "mutually exclusive",
    ],
    selectionCriteria: {
      default: "Use when the user must choose exactly one option from a small set (2–6 options).",
      "vs Checkbox":
        "Checkbox is for multi-select or a single binary toggle. Radio is for mutually exclusive single-select.",
      "vs Select":
        "Select saves space for >6 options. Radio shows all options at once and is better for ≤6.",
    },
    usage: {
      useCases: [
        "Selecting a single payment method",
        "Choosing a shipping option",
        "Picking a plan tier",
        "Gender/pronoun selection",
      ],
      commonPatterns: [
        {
          name: "Basic radio group",
          composition:
            `<fieldset>\n  <legend>Shipping</legend>\n  <Radio name="ship" value="standard" color="primary">Standard</Radio>\n  <Radio name="ship" value="express" color="primary">Express</Radio>\n</fieldset>`,
        },
        {
          name: "Labeled via FormControlLabel",
          composition:
            `<FormControlLabel\n  control={<Radio color="primary" />}\n  label="Option A"\n/>`,
        },
      ],
      antiPatterns: [
        {
          scenario: "Using radio buttons for multi-select",
          reason: "Radio enforces mutually exclusive selection. Multi-select requires Checkboxes.",
          alternative: "Use Checkbox for selecting multiple items from a list.",
        },
        {
          scenario: "More than 6 radio options",
          reason: "Long radio lists are hard to scan and take up excessive space.",
          alternative: "Use Select for lists with more than 6 options.",
        },
        {
          scenario: "Radio without a group name attribute",
          reason: "Without a shared name, browsers cannot enforce single-select behaviour.",
          alternative: "Always give related radios the same name attribute.",
        },
      ],
    },
  },
} satisfies ComponentMeta;
