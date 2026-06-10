import type { ComponentMeta } from "../../meta.types";

export const formHelperTextMeta = {
  component: {
    name: "FormHelperText",
    category: "atoms",
    type: "typography",
    description:
      "FormHelperText renders the small caption-style assistive message below a form control. It uses 0.75rem / 1.66 line-height / 0.4px letter-spacing — slightly more open than InputLabel's 0.15px letter-spacing, which gives it a readable 'caption' feel. It has a 3px top margin to space it from the input. Only three states: enabled (secondary grey), disabled, and error.",
    path: "packages/ui-next/src/components/FormHelperText/FormHelperText.tsx",
    figma: { nodeId: "11140-154883" },
  },
  props: {
    disabled: {
      type: "boolean",
      default: false,
      description: "Renders in text-disabled colour.",
    },
    error: {
      type: "boolean",
      default: false,
      description: "Renders in error-main colour — used to display validation error messages.",
    },
    id: {
      type: "string",
      description: "Should match the input's aria-describedby so screen readers announce this text.",
    },
    children: {
      type: "React.ReactNode",
      description: "The helper or error message text.",
    },
  },
  variants: {
    axes: {
      state: ["enabled", "disabled", "error"],
    },
    purpose: {
      enabled:  "Hint text — guides the user before they interact.",
      error:    "Validation message — explains what went wrong after submission.",
      disabled: "Shown with a disabled field — confirms the field cannot be edited.",
    },
  },
  relationships: {
    usedBy: ["FormGroup", "RadioGroup", "TextField (planned)"],
    optionalParent: "FormControl",
    screenReader:
      "Rendered as <p id={id}>. The input should have aria-describedby pointing to this id so the message is announced when the field is focused.",
  },
  tokens: {
    typography: "input/helper — 0.75rem / 1.66 / 400 / 0.4px",
    spacing: "margin-top: 3px (Figma: pt-[3px])",
    colors: {
      enabled:  "var(--color-text-secondary, rgba(0,0,0,0.6))",
      disabled: "var(--color-text-disabled, rgba(0,0,0,0.38))",
      error:    "var(--color-error-main, #d32f2f)",
    },
    note: "No palette color variants — FormHelperText colour is always driven by state, not by a color prop.",
  },
  aiHints: {
    priority: "medium",
    keywords: ["helper text", "hint text", "error message", "form helper", "caption", "assistive text"],
    selectionCriteria: {
      default: "Use below any text input, select, or form group to provide hints or validation errors.",
      "vs InputLabel": "InputLabel is the field name above/inside the input. FormHelperText is the guidance below.",
      "vs Alert": "For inline field-level messages use FormHelperText. For page-level or dismissible messages use Alert.",
    },
    usage: {
      antiPatterns: [
        {
          scenario: "Using FormHelperText for section headings",
          reason: "It is caption-size text intended for brief hints, not headings.",
          alternative: "Use FormLabel (1rem) or Typography variant='subtitle2' for section headings.",
        },
        {
          scenario: "Omitting id / aria-describedby pairing",
          reason: "Screen readers won't announce the helper text when the input receives focus.",
          alternative: "Always set id on FormHelperText and aria-describedby on the input to the same value.",
        },
      ],
    },
  },
} satisfies ComponentMeta;
