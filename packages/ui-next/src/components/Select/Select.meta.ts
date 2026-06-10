import type { ComponentMeta } from "../../meta.types";

export const selectMeta = {
  component: {
    name: "Select",
    category: "molecules",
    type: "input",
    description:
      "Single-value select control sharing the Autocomplete field structure (notched outline, floating label, same value-display CSS). Use for choosing one option from a finite list.",
    path: "packages/ui-next/src/components/Select/Select.tsx",
    figma: { nodeId: "6570:41424" },
  },
  props: {
    options: {
      type: "string[]",
      description: "List of option strings shown in the dropdown.",
    },
    value: {
      type: "string | null",
      default: "null",
      description: "Controlled selected value. null = nothing selected (shows placeholder).",
    },
    open: {
      type: "boolean",
      default: false,
      description: "Whether the dropdown listbox is visible.",
    },
    disabled: {
      type: "boolean",
      default: false,
      description: "Prevents interaction; applies disabled color and border.",
    },
    error: {
      type: "boolean",
      default: false,
      description: "Applies error label and red border. Use with helperText for validation messaging.",
    },
    label: {
      type: "string",
      default: '"Label"',
      description: "Floating label. Rests inside the field when empty/closed; floats above at 75% scale when active.",
    },
    placeholder: {
      type: "string",
      description: "Shown inside the field when value is null.",
    },
    helperText: {
      type: "string",
      description: "Optional support or validation text below the field.",
    },
    size: {
      type: '"medium" | "small"',
      default: '"medium"',
      description: "medium = 56px field height. small = 40px.",
      values: ["medium", "small"],
    },
    clearable: {
      type: "boolean",
      default: false,
      description: "Shows a clear (×) button when a value is selected.",
    },
    startAdornment: {
      type: "ReactNode",
      description: "Optional icon or element before the value text.",
    },
    onChange: {
      type: "(value: string | null) => void",
      description: "Called with new value on selection, null on clear.",
    },
    onOpen: { type: "() => void" },
    onClose: { type: "() => void" },
  },
  variants: {
    axes: {
      size: ["medium", "small"],
      open: [false, true],
      disabled: [false, true],
      error: [false, true],
    },
    purpose: {
      "size:medium": "Default form and dialog select size.",
      "size:small": "Dense forms, table filters, compact panels.",
      "open:true": "Dropdown is visible.",
      "error:true": "Validation failure — use with helperText.",
      "disabled:true": "Unavailable — removes interaction.",
    },
  },
  relationships: {
    requires: ["MenuItem"],
    relatedTo: ["Autocomplete"],
    note: "Select shares the field structure (notched outline, floating label, end adornment) with Autocomplete. The value display uses .ui-autocomplete__input CSS — identical to Autocomplete's text input.",
    commonPartners: ["FormGroup", "FormControlLabel"],
    role: "combobox with listbox popup",
    keyboardSupport: "Tab focuses. Enter/Space/ArrowDown opens. Arrow keys navigate options. Enter selects. Escape closes.",
  },
  tokens: {
    sharedWithAutocomplete: [
      "--color-primary-main (focus border, label color)",
      "--color-error-main (error state)",
      "--color-text-primary (value text)",
      "--color-text-secondary (resting label, placeholder)",
      "--color-background-paper (label notch background)",
    ],
  },
  aiHints: {
    priority: "high",
    keywords: ["select", "dropdown", "combobox", "single choice", "menu", "form field", "option picker"],
    selectionCriteria: {
      default: "Use Select for one value from a finite list (typically 3–12 options).",
      vsAutocomplete: "Use Autocomplete when the list is long, searchable, or you need multi-select with chips.",
    },
    usage: {
      useCases: [
        "Form field: country, status, category, assignee",
        "Settings panel dropdown",
        "Table filter with a short option set",
      ],
      commonPatterns: [
        {
          name: "Basic outlined select",
          composition: '<Select label="Status" value={status} options={["Active","Inactive","Pending"]} onChange={setStatus} />',
        },
        {
          name: "Validation state",
          composition: '<Select label="Status" error helperText="Choose a status" />',
        },
        {
          name: "Small with start adornment",
          composition: '<Select size="small" label="Priority" startAdornment={<FlagIcon />} />',
        },
      ],
      antiPatterns: [
        {
          scenario: "Select with dozens of options",
          reason: "Long menus are hard to scan.",
          alternative: "Use Autocomplete with filtering.",
        },
        {
          scenario: "Select without a label",
          reason: "Assistive technology needs a stable field name.",
          alternative: "Always provide a label prop.",
        },
      ],
    },
  },
} satisfies ComponentMeta;
