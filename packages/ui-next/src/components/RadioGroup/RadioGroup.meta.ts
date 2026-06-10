import type { ComponentMeta } from "../../meta.types";

export const radioGroupMeta = {
  component: {
    name: "RadioGroup",
    category: "molecules",
    type: "input",
    description:
      "RadioGroup composes a FormLabel, a set of FormControlLabel+Radio items, and an optional FormHelperText into a self-contained single-select input. Structurally identical to FormGroup but enforces mutually exclusive selection via Radio controls — only one value can be active at a time. Optionally renders items in a horizontal row.",
    path: "packages/ui-next/src/components/RadioGroup/RadioGroup.tsx",
    figma: { nodeId: "6558-39344" },
  },
  props: {
    name: {
      type: "string",
      description:
        "The name attribute shared by every Radio inside the group. Required — browsers and assistive technology use it to group radios for single-select semantics.",
    },
    value: {
      type: "string",
      description: "Controlled: the currently selected radio value.",
    },
    onChange: {
      type: "React.ChangeEventHandler<HTMLInputElement>",
      description: "Called when a different radio is selected.",
    },
    color: {
      type: '"default" | "primary" | "secondary" | "error" | "success" | "warning" | "info"',
      default: '"primary"',
      description: "Palette role applied to every Radio inside the group.",
    },
    size: {
      type: '"small" | "medium" | "large"',
      default: '"medium"',
      description: "Touch-target size applied to every Radio inside the group.",
    },
    row: {
      type: "boolean",
      default: false,
      description:
        "When true, items flow horizontally (flex-row) instead of the default column stack.",
    },
    disabled: {
      type: "boolean",
      default: false,
      description:
        "Disables every Radio in the group and applies the disabled colour to the FormLabel and FormHelperText.",
    },
    label: {
      type: "string",
      description: "Optional group legend rendered as a FormLabel above the items.",
    },
    helperText: {
      type: "string",
      description: "Optional assistive message rendered below the items via FormHelperText.",
    },
    error: {
      type: "boolean",
      default: false,
      description:
        "Applies error colour to the FormLabel and FormHelperText (does not change the Radio ring colour — set color=\"error\" for that).",
    },
  },
  variants: {
    axes: {
      radios: [3, 5],
      row: [false, true],
      disabled: [false, true],
    },
    purpose: {
      "row:true": "Compact horizontal layout for short options (plan tier, rating, etc.).",
      "disabled:true": "Entire group locked — no option can be changed.",
      "color:error + error:true": "Invalid group state — invalid selection or required but empty.",
    },
    invalidCombinations: [
      "Nesting RadioGroup inside another RadioGroup — use separate name attributes instead.",
    ],
  },
  relationships: {
    role: "radiogroup",
    composedOf: ["Radio", "FormControlLabel", "FormLabel", "FormHelperText"],
    optionalParent: "FormControl",
    keyboardSupport:
      "Tab / Shift+Tab moves between RadioGroups. Arrow keys (Up/Down in column, Left/Right in row) cycle within the group and select the focused radio.",
    screenReader:
      "Root element has role=\"radiogroup\" with an aria-labelledby pointing at the FormLabel. Each Radio announces role \"radio\", its label, checked/unchecked state, and its position in the set.",
  },
  tokens: {
    layout: {
      "column (default)": ".ui-radio-group — flex-direction: column",
      "row":               ".ui-radio-group--row — flex-direction: row; flex-wrap: wrap",
    },
    typography: {
      "FormLabel":      "body1 — 1rem / 1.5 / 400 / 0.15px",
      "FormHelperText": "caption — 0.75rem / 1.66 / 400 / 0.4px",
    },
    sharedWith: ["FormGroup.tokens.css — all FormLabel / FormHelperText tokens"],
    radioTokens: ["Radio.tokens.css — ring size, dot size, padding, per-color vars"],
  },
  aiHints: {
    priority: "high",
    keywords: [
      "radio group",
      "single select",
      "mutually exclusive",
      "option group",
      "choice group",
      "radio list",
    ],
    selectionCriteria: {
      default:
        "Use when the user must choose exactly one option from a set of 2–6 named values.",
      "vs FormGroup":
        "FormGroup wraps Checkboxes for multi-select. RadioGroup wraps Radios for single-select.",
      "vs Select":
        "Select saves vertical space for >6 options; RadioGroup shows all options at once and is preferred for ≤6.",
      "vs ToggleButtonGroup":
        "ToggleButtonGroup is for compact visual choices (icon or short text). RadioGroup is for labelled prose options.",
    },
    usage: {
      useCases: [
        "Selecting a payment method",
        "Choosing a shipping speed",
        "Picking a subscription plan",
        "Gender / pronoun selection",
        "Survey single-choice questions",
      ],
      commonPatterns: [
        {
          name: "Vertical group with label",
          composition: `<RadioGroup name="ship" label="Shipping">\n  <FormControlLabel control={<Radio value="standard" />} label="Standard" />\n  <FormControlLabel control={<Radio value="express" />} label="Express" />\n</RadioGroup>`,
        },
        {
          name: "Horizontal row",
          composition: `<RadioGroup name="size" label="Size" row>\n  <FormControlLabel control={<Radio value="s" />} label="Small" />\n  <FormControlLabel control={<Radio value="m" />} label="Medium" />\n  <FormControlLabel control={<Radio value="l" />} label="Large" />\n</RadioGroup>`,
        },
      ],
      antiPatterns: [
        {
          scenario: "More than 6 options",
          reason: "Long radio lists are hard to scan and waste vertical space.",
          alternative: "Use Select for lists with more than 6 options.",
        },
        {
          scenario: "Missing name attribute",
          reason: "Without a shared name, browsers do not enforce single-select behaviour.",
          alternative: "Always supply a unique name prop to RadioGroup.",
        },
        {
          scenario: "Using RadioGroup for multi-select",
          reason: "Radios are semantically mutually exclusive — selecting one deselects others.",
          alternative: "Use FormGroup with Checkboxes for multi-select.",
        },
      ],
    },
  },
} satisfies ComponentMeta;
