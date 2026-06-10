import type { ComponentMeta } from "../../meta.types";

export const textFieldMeta = {
  component: {
    name: "TextField",
    category: "molecules",
    type: "input",
    description:
      "Single-line text input with three visual variants (outlined, filled, standard), floating label, optional adornments, and helper text. The outlined notch uses the same fieldset/legend technique as Autocomplete and Select.",
    path: "packages/ui-next/src/components/TextField/TextField.tsx",
    figma: { nodeId: "6570:48313" },
  },
  props: {
    variant: {
      type: '"outlined" | "filled" | "standard"',
      default: '"outlined"',
      description: "Visual variant. Outlined = notched border. Filled = tinted background + underline. Standard = underline only.",
      values: ["outlined", "filled", "standard"],
    },
    size: {
      type: '"medium" | "small"',
      default: '"medium"',
      description: "medium = 56 px field. small = 40 px (outlined) / 48 px (filled/standard).",
      values: ["medium", "small"],
    },
    state: {
      type: '"enabled" | "hovered" | "focused" | "error" | "disabled"',
      default: '"enabled"',
      description: "Explicit state for design exploration. Production: derive from focus events, validation, and disabled prop.",
    },
    label: {
      type: "string",
      default: '"Label"',
      description: "Floating label. Rests inside the field when empty; shrinks to 75% and floats above when focused or has a value.",
    },
    value: {
      type: "string",
      description: "Current value. undefined = shows placeholder. Providing any string floats the label.",
    },
    placeholder: {
      type: "string",
      description: "Hint text shown when value is empty.",
    },
    helperText: {
      type: "string",
      description: "Support or validation text below the field. Turns red in error state.",
    },
    startAdornment: {
      type: "ReactNode",
      description: "Icon or element before the value (inside the field on the left).",
    },
    endAdornment: {
      type: "ReactNode",
      description: "Icon or element after the value (inside the field on the right).",
    },
    onChange: {
      type: "(value: string) => void",
      description: "Called with the new string value on change.",
    },
  },
  variants: {
    axes: {
      variant: ["outlined", "filled", "standard"],
      size: ["medium", "small"],
      state: ["enabled", "hovered", "focused", "error", "disabled"],
    },
    purpose: {
      "variant:outlined": "Default — works on any background, most legible notch label.",
      "variant:filled": "Dense form layouts, search bars with tinted background.",
      "variant:standard": "Minimal — for very tight vertical space or legacy Material UIs.",
      "state:focused": "Primary color border (outlined) / underline (filled/standard).",
      "state:error": "Red border/underline + red label + red helper text.",
      "state:disabled": "Dimmed colors; no interaction.",
    },
  },
  relationships: {
    relatedTo: ["Autocomplete", "Select", "MultilineTextField"],
    note: "TextField shares the notched-outline technique with Autocomplete and Select. For long text, use MultilineTextField.",
    commonPartners: ["FormGroup", "FormControlLabel", "FormHelperText"],
    role: "textbox",
    keyboardSupport: "Tab focuses. Type to enter value. Escape blurs (host app responsibility).",
  },
  tokens: {
    css: [
      "--color-primary-main (focus border / label color)",
      "--color-error-main (error state)",
      "--color-text-primary (value text)",
      "--color-text-secondary (label, placeholder, helper)",
      "--color-background-paper (label notch background in outlined)",
      "--font-family-base (all text)",
    ],
  },
  aiHints: {
    priority: "high",
    keywords: ["text field", "input", "text input", "form field", "outlined", "filled", "standard", "label", "adornment"],
    selectionCriteria: {
      default: "Use TextField for single-line text entry (names, emails, search terms).",
      vsMultiline: "Use MultilineTextField when the value spans multiple lines (description, notes).",
      vsSelect: "Use Select / Autocomplete when the user picks from a list rather than typing freely.",
    },
    usage: {
      useCases: [
        "Login / registration forms (email, password fields)",
        "Search fields with start icon adornment",
        "Inline filter inputs (small variant)",
        "Settings fields (name, URL, API key)",
      ],
      commonPatterns: [
        {
          name: "Basic outlined",
          composition: '<TextField label="Email" placeholder="user@example.com" />',
        },
        {
          name: "With validation",
          composition: '<TextField label="Email" state="error" helperText="Invalid email address" value={email} />',
        },
        {
          name: "Search with icon",
          composition: '<TextField variant="filled" label="Search" startAdornment={<SearchIcon />} />',
        },
        {
          name: "Small outlined",
          composition: '<TextField size="small" label="Filter" />',
        },
      ],
      antiPatterns: [
        {
          scenario: "TextField for multi-line content",
          reason: "Single-line field clips long text awkwardly.",
          alternative: "Use MultilineTextField with rows or minRows.",
        },
        {
          scenario: "TextField without a label",
          reason: "Assistive technology needs a stable field name.",
          alternative: "Always provide a label prop (or an aria-label in context).",
        },
      ],
    },
  },
} satisfies ComponentMeta;
