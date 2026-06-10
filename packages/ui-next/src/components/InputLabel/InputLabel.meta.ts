import type { ComponentMeta } from "../../meta.types";

export const inputLabelMeta = {
  component: {
    name: "InputLabel",
    category: "atoms",
    type: "typography",
    description:
      "InputLabel renders the small 0.75rem label that floats above a TextField in its shrunk/active state. It is visually lighter than FormLabel (text-secondary default vs text-primary) and uses tighter typography (line-height: 12px) that matches the input/label design token. Supports the same 7-color palette plus disabled and error states.",
    path: "packages/ui-next/src/components/InputLabel/InputLabel.tsx",
    figma: { nodeId: "11140-154655" },
  },
  props: {
    color: {
      type: '"default" | "primary" | "secondary" | "error" | "warning" | "info" | "success"',
      default: '"default"',
      description: "Should match the TextField's color prop. default = text-secondary grey.",
    },
    disabled: {
      type: "boolean",
      default: false,
      description: "Renders in text-disabled colour (rgba(0,0,0,0.38)).",
    },
    error: {
      type: "boolean",
      default: false,
      description: "Renders in error-main colour (#d32f2f). Ignored when color prop is set.",
    },
    shrink: {
      type: "boolean",
      default: undefined,
      description: "Semantic hint for animated TextField implementations. The 0.75rem size is always rendered here (Figma shows only the shrunk state).",
    },
    htmlFor: {
      type: "string",
      description: "id of the input this label describes — renders a <label> element.",
    },
  },
  variants: {
    axes: {
      color: ["default", "primary", "secondary", "error", "warning", "info", "success"],
      disabled: [false, true],
      error: [false, true],
    },
    purpose: {
      "color:primary":  "Most common inside a standard TextField — turns blue when focused.",
      "error:true":     "Field validation failed — label turns error red.",
      "disabled:true":  "Field is not editable — label fades.",
    },
  },
  relationships: {
    usedBy: ["TextField (planned)", "Select", "Autocomplete"],
    screenReader: "Renders as <label htmlFor>. The input should have a matching id so screen readers announce the label when the input is focused.",
  },
  tokens: {
    typography: "input/label — 0.75rem / 12px / 400 / 0.15px",
    colors: {
      default:   "var(--color-text-secondary, rgba(0,0,0,0.6))",
      disabled:  "var(--color-text-disabled, rgba(0,0,0,0.38))",
      error:     "var(--color-error-main, #d32f2f)",
      primary:   "var(--color-primary-main, #1976d2)",
      secondary: "var(--color-secondary-main, #9c27b0)",
      warning:   "var(--color-warning-main, #ef6c00)",
      info:      "var(--color-info-main, #0288d1)",
      success:   "var(--color-success-main, #2e7d32)",
    },
    note: "Typography differs from FormLabel: 0.75rem vs 1rem; line-height 12px vs 1.5; letter-spacing 0.15px (shared).",
  },
  aiHints: {
    priority: "medium",
    keywords: ["input label", "field label", "floating label", "text field label", "shrunk label"],
    selectionCriteria: {
      default: "Use as the visible label for a TextField, Select, or Autocomplete input.",
      "vs FormLabel": "FormLabel (1rem) goes above a RadioGroup or FormGroup. InputLabel (0.75rem) floats above a text input.",
      "vs FormHelperText": "InputLabel is the field name label. FormHelperText is the hint/error message below the field.",
    },
  },
} satisfies ComponentMeta;
