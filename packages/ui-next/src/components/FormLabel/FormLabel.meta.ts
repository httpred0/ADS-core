import type { ComponentMeta } from "../../meta.types";

export const formLabelMeta = {
  component: {
    name: "FormLabel",
    category: "atoms",
    type: "typography",
    description:
      "FormLabel renders a body1 (1rem) legend/label above a form group, radio group, or fieldset. It is the largest of the three form-text atoms and uses text-primary by default. Color and state modifiers change it to any palette color or to disabled/error appearance. Use above RadioGroup, FormGroup, or any custom fieldset.",
    path: "packages/ui-next/src/components/FormLabel/FormLabel.tsx",
    figma: { nodeId: "11436-165380" },
  },
  props: {
    color: {
      type: '"default" | "primary" | "secondary" | "error" | "warning" | "info" | "success"',
      default: '"default"',
      description: "Palette override. default = text-primary. A color prop overrides the error state.",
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
    htmlFor: {
      type: "string",
      description: "When provided renders a <label> element associated with the given input id.",
    },
  },
  variants: {
    axes: {
      color: ["default", "primary", "secondary", "error", "warning", "info", "success"],
      disabled: [false, true],
      error: [false, true],
    },
    purpose: {
      "color:default":   "Most common — dark heading above a RadioGroup or FormGroup.",
      "color:primary":   "Active/focused field label matching the primary palette.",
      "error:true":      "Marks the group as invalid — turns label red.",
      "disabled:true":   "Entire group is locked — label fades to 38% opacity grey.",
    },
  },
  relationships: {
    usedBy: ["FormGroup", "RadioGroup"],
    optionalParent: "FormControl",
    screenReader: "Rendered as <label htmlFor> or <span role=presentation>. When paired with a RadioGroup use as the accessible legend.",
  },
  tokens: {
    typography: "body1 — 1rem / 1.5 / 400 / 0.15px",
    colors: {
      default:   "var(--color-text-primary, rgba(0,0,0,0.87))",
      disabled:  "var(--color-text-disabled, rgba(0,0,0,0.38))",
      error:     "var(--color-error-main, #d32f2f)",
      primary:   "var(--color-primary-main, #1976d2)",
      secondary: "var(--color-secondary-main, #9c27b0)",
      warning:   "var(--color-warning-main, #ef6c00)",
      info:      "var(--color-info-main, #0288d1)",
      success:   "var(--color-success-main, #2e7d32)",
    },
  },
  aiHints: {
    priority: "medium",
    keywords: ["form label", "field label", "group label", "legend", "fieldset label"],
    selectionCriteria: {
      default: "Use as a visual and semantic heading above a RadioGroup, FormGroup, or custom fieldset.",
      "vs InputLabel": "InputLabel is 0.75rem and floats inside a TextField. FormLabel is 1rem and sits above a group.",
      "vs Typography": "FormLabel has colour modifiers and disabled/error states built in. Use it in form contexts.",
    },
  },
} satisfies ComponentMeta;
