import type { ComponentMeta } from "../../meta.types";

export const autocompleteMeta = {
  component: {
    name: "Autocomplete",
    category: "molecules",
    type: "interactive",
    description:
      "A text field with a filterable dropdown of options. Supports single and multiple value selection. Multiple mode renders selected values as small Chips inside the field. Outlined variant: 1px gray border at rest, 2px primary border when open.",
    path: "packages/ui-next/src/components/Autocomplete/Autocomplete.tsx",
    figma: { nodeId: "6570-49856" },
  },
  props: {
    options: {
      type: "string[]",
      description: "Available options to display in the dropdown.",
    },
    value: {
      type: "string | string[] | null",
      default: "null",
      description:
        "Controlled value. Use string for single, string[] for multiple.",
    },
    multiple: {
      type: "boolean",
      default: false,
      description:
        "Enables multi-value selection. Each selected value renders as a small Chip inside the field.",
    },
    size: {
      type: '"small" | "medium"',
      default: "medium",
      description: "Controls field height. Medium is 56px; small is 40px.",
      values: ["small", "medium"],
    },
    open: {
      type: "boolean",
      default: false,
      description:
        "Controls dropdown visibility. When true: 2px primary border, floating label in primary color, dropdown below.",
    },
    disabled: {
      type: "boolean",
      default: false,
      description:
        "Prevents all interaction — field, clear button, and arrow button.",
    },
    label: {
      type: "string",
      description:
        "Floating label. Rests inside the field when empty/closed; floats above at 75% scale when open or has a value.",
    },
    placeholder: {
      type: "string",
      description: "Input placeholder when no chips are present.",
    },
    inputValue: {
      type: "string",
      description: "Controlled text value of the filter input.",
    },
    onInputChange: {
      type: "(value: string) => void",
      description: "Called on each keystroke to update filter text.",
    },
    onChange: {
      type: "(value: string | string[] | null) => void",
      description:
        "Called when selection changes. Returns string (single), string[] (multiple), or null (cleared).",
    },
    onOpen: {
      type: "() => void",
      description: "Called when the dropdown opens.",
    },
    onClose: {
      type: "() => void",
      description: "Called when the dropdown closes.",
    },
  },
  variants: {
    axes: {
      multiple: ["false", "true"],
      size: ["small", "medium"],
      open: ["false", "true"],
      disabled: ["false", "true"],
    },
    purpose: {
      "multiple:false":
        "Single value selection. Text field with a single string value.",
      "multiple:true":
        "Multi-value. Selected items become removable Chips inside the field.",
      "size:medium": "Default 56px field for forms and dialogs.",
      "size:small": "Compact 40px field for dense filters and toolbars.",
      "open:true":
        "Active / focused state: 2px primary border, label in primary color, dropdown visible.",
      "open:false":
        "Resting state: 1px gray border (rgba 0,0,0,0.23), label inside or floating if has value.",
    },
    invalidCombinations: [],
  },
  relationships: {
    mustBeParentOf: ["Chip (multiple mode)", "MenuItem (in dropdown)"],
    triggers: ["search", "filter", "multi-value-input", "select"],
    exposesState: ["open", "disabled"],
    role: "combobox",
    keyboardSupport:
      "Type to filter. Arrow Up/Down navigates dropdown. Enter selects focused option. Escape closes. Backspace removes last chip (multiple mode).",
    screenReader:
      "Role combobox with aria-expanded, aria-autocomplete='list', aria-controls pointing to the listbox (ul with role='listbox').",
  },
  tokens: {
    color: {
      "border-color": "rgba(0,0,0,0.23) closed → var(--color-primary-main) open",
      "label-color":
        "var(--color-text-secondary) closed → var(--color-primary-main) open",
    },
    spacing: {
      "field-height": "56px medium, 40px small",
      "field-padding-x": "14px (13px when open to compensate 2px border)",
      "input-area-padding-top": "14px when label is floating",
      "dropdown-padding-y": "8px",
      "dropdown-offset": "4px below the field",
    },
    elevation: {
      "dropdown-shadow":
        "elevation-1: 0px 2px 1px -1px rgba(0,0,0,.2), 0px 1px 1px 0px rgba(0,0,0,.14), 0px 1px 3px 0px rgba(0,0,0,.12)",
      "dropdown-border-radius": "4px",
    },
  },
  aiHints: {
    priority: "high",
    keywords: [
      "autocomplete",
      "combobox",
      "search",
      "filter",
      "multi-select",
      "tags",
      "typeahead",
      "select",
      "dropdown",
      "chips input",
      "free solo",
      "suggestions",
    ],
    selectionCriteria: {
      single:
        "Use when the user selects one value from a filterable list — prefer over a basic Select for lists longer than ~10 items.",
      multiple:
        "Use when the user selects multiple values — assigning tags, recipients, categories, or skills.",
    },
    usage: {
      useCases: [
        "Country / city search with filtered suggestions",
        "Tag or label assignment with multiple chips",
        "User or team member selection",
        "Skill or technology picker",
        "Filterable dropdown with many options (>10)",
      ],
      commonPatterns: [
        {
          name: "Single value search field",
          composition:
            '<Autocomplete options={countries} label="Country" value={country} onChange={setCountry} onOpen={() => setOpen(true)} onClose={() => setOpen(false)} open={open} />',
        },
        {
          name: "Multi-tag input",
          composition:
            '<Autocomplete multiple options={tags} label="Tags" value={selectedTags} onChange={setTags} />',
        },
      ],
      antiPatterns: [
        {
          scenario: "Using Autocomplete for fewer than 5 options",
          reason:
            "The dropdown overhead and filter UX aren't worth it for a short list.",
          alternative:
            "Use Select for ≤8 options, RadioGroup for ≤5 mutually exclusive choices.",
        },
        {
          scenario: "Autocomplete without a label",
          reason:
            "Screen reader users have no context for what to type into the field.",
          alternative:
            "Always provide a label prop. If the label must be visually hidden, use aria-label on the input.",
        },
        {
          scenario: "Using Autocomplete as a plain text input",
          reason:
            "If you never use the dropdown or suggestions, the combobox pattern adds unnecessary complexity.",
          alternative: "Use a plain TextField / Input component instead.",
        },
      ],
    },
  },
} satisfies ComponentMeta;
