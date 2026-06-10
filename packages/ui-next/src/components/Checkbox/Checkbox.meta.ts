import type { ComponentMeta } from "../../meta.types";

export const checkboxMeta = {
  component: {
    name: "Checkbox",
    category: "atoms",
    type: "interactive",
    description:
      "Allows the user to select one or more items from a set. Renders a native checkbox with a styled circular ripple area and a 24px icon box that shows unchecked, checked, or indeterminate states.",
    path: "packages/ui-next/src/components/Checkbox/Checkbox.tsx",
    figma: { nodeId: "6543-43052" },
  },
  props: {
    color: {
      type: '"default" | "primary" | "secondary" | "error" | "success" | "warning" | "info"',
      default: "primary",
      description:
        "Semantic palette role. Sets the border color when unchecked and the fill color when checked or indeterminate. 'default' uses text.secondary.",
      values: ["default", "primary", "secondary", "error", "success", "warning", "info"],
    },
    size: {
      type: '"small" | "medium" | "large"',
      default: "medium",
      description:
        "Controls the icon box size and touch target diameter. small=18px icon/38px target, medium=22px icon/42px target, large=26px icon/46px target.",
      values: ["small", "medium", "large"],
    },
    checked: {
      type: "boolean",
      default: false,
      description: "Whether the checkbox is checked. Use with onChange for controlled usage.",
    },
    indeterminate: {
      type: "boolean",
      default: false,
      description:
        "Shows a horizontal dash icon instead of a checkmark. Used when a parent checkbox represents a partially selected group. Takes visual priority over checked.",
    },
    disabled: {
      type: "boolean",
      default: false,
      description: "Prevents interaction and renders the icon in the disabled palette color.",
    },
    onChange: {
      type: "ChangeEventHandler<HTMLInputElement>",
      description: "Called when the user toggles the checkbox.",
    },
  },
  variants: {
    axes: {
      color: ["default", "primary", "secondary", "error", "success", "warning", "info"],
      size: ["small", "medium", "large"],
      checked: [false, true],
      indeterminate: [false, true],
    },
    purpose: {
      "color:default": "Neutral selection that doesn't carry semantic meaning.",
      "color:primary": "Default for general selection interactions.",
      "color:secondary": "Alternate brand-colored selection.",
      "color:error": "Marks a selection as invalid or a destructive opt-in.",
      "color:success": "Confirms a positive opt-in (e.g. terms acceptance).",
      "color:warning": "Selection with a cautionary implication.",
      "color:info": "Informational or assistive selection.",
      "size:small": "Dense lists, compact tables, tight toolbars.",
      "size:medium": "Default for most forms and lists.",
      "size:large": "Touch-first layouts, accessibility-focused UIs.",
      "indeterminate:true":
        "Parent checkbox for a list where some — but not all — children are selected.",
    },
    invalidCombinations: [
      {
        axes: { indeterminate: true, checked: false },
        reason:
          "Indeterminate with checked=false is valid only for the native input. The visual always shows the indeterminate dash; the underlying value is implementation-specific.",
      },
    ],
  },
  relationships: {
    optionalParent: ["FormControlLabel", "FormGroup"],
    commonPartners: ["FormControlLabel", "FormGroup", "FormHelperText"],
    triggers: ["select-item", "select-all", "bulk-action"],
    exposesState: ["checked", "indeterminate", "disabled", "hovered", "focused", "pressed"],
    role: "checkbox",
    keyboardSupport: "Tab moves focus. Space toggles checked state.",
    screenReader:
      "Announces checkbox role, accessible name (from associated label), checked or mixed state, and disabled state.",
  },
  tokens: {
    color: {
      "checkbox-color": "var(--checkbox-color) — set per color modifier class",
      "checkbox-hover-bg": "var(--checkbox-hover-bg) — ripple background on hover/focus",
    },
    spacing: {
      "checkbox-padding": "var(--checkbox-padding) — set per size modifier class",
      "checkbox-icon-size": "var(--checkbox-icon-size) — always 24px",
    },
    motion: {
      "motion-duration-slow": "var(--motion-duration-slow)",
      "motion-ease-hover": "var(--motion-ease-hover)",
    },
  },
  aiHints: {
    priority: "high",
    keywords: [
      "checkbox",
      "select",
      "multi-select",
      "toggle",
      "check",
      "indeterminate",
      "select all",
      "bulk select",
      "form field",
    ],
    selectionCriteria: {
      default:
        "Use when the selection is neutral and carries no semantic meaning beyond on/off.",
      primary:
        "Use as the default for general selection in forms and data tables.",
      error:
        "Use when the item being selected represents a destructive or invalid action.",
      indeterminate:
        "Use on a parent row/header when only some children are selected. Set indeterminate=true, and wire onChange to select or deselect all.",
    },
    usage: {
      useCases: [
        "Data table row selection",
        "Select-all header checkbox with partial selection state",
        "Multi-item form field (e.g. notification preferences)",
        "Terms and conditions opt-in",
        "Filter list where multiple filters can be active",
      ],
      commonPatterns: [
        {
          name: "Labeled checkbox",
          composition:
            '<FormControlLabel control={<Checkbox color="primary" />} label="Accept terms" />',
        },
        {
          name: "Select all with indeterminate",
          composition:
            '<Checkbox indeterminate={someSelected && !allSelected} checked={allSelected} onChange={handleSelectAll} />',
        },
        {
          name: "Data table selection",
          composition:
            '<Checkbox size="small" color="primary" checked={selected} onChange={() => toggleRow(id)} />',
        },
      ],
      antiPatterns: [
        {
          scenario: "Using a checkbox for a single mutually exclusive choice",
          reason:
            "Checkboxes are for non-exclusive multi-selection. A lone checkbox that acts like an on/off switch should be a Switch or Toggle.",
          alternative:
            "Use a Switch for a single binary toggle, or a Radio group for mutually exclusive options.",
        },
        {
          scenario: "Checkbox without a visible or screen-reader label",
          reason:
            "Screen reader users cannot identify the meaning of an unlabeled checkbox.",
          alternative:
            "Always wrap in FormControlLabel or provide aria-label/aria-labelledby.",
        },
        {
          scenario: "Setting indeterminate=true permanently",
          reason:
            "Indeterminate is a transitional state. A permanently indeterminate checkbox has no clear action.",
          alternative:
            "Derive indeterminate from the selection state: only true when 0 < selectedCount < totalCount.",
        },
      ],
    },
  },
} satisfies ComponentMeta;
