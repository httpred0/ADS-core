import type { ComponentMeta } from "../../meta.types";

export const formGroupMeta = {
  component: {
    name: "FormGroup",
    category: "molecules",
    type: "layout",
    description:
      "Three atoms — FormLabel, FormGroup, FormHelperText — that compose into the MUI FormControl pattern for grouping related checkboxes, radio buttons, or switches. FormLabel heads the group, FormGroup arranges the controls, FormHelperText provides assistive or error feedback below. State (enabled / disabled / error) is expressed by passing the matching prop to FormLabel and FormHelperText; FormGroup itself is stateless.",
    path: "packages/ui-next/src/components/FormGroup/FormGroup.tsx",
    figma: { nodeId: "6543-43147" },
  },
  props: {
    /* ── FormGroup ── */
    row: {
      type: "boolean",
      default: false,
      component: "FormGroup",
      description:
        "Switches the flex container from column (default) to row with wrap. Use for compact inline sets where horizontal space allows.",
    },
    /* ── FormLabel ── */
    "FormLabel.disabled": {
      type: "boolean",
      default: false,
      component: "FormLabel",
      description: "Dims the label to the disabled palette color (text.disabled).",
    },
    "FormLabel.error": {
      type: "boolean",
      default: false,
      component: "FormLabel",
      description: "Switches the label to the error palette color (error.main).",
    },
    /* ── FormHelperText ── */
    "FormHelperText.disabled": {
      type: "boolean",
      default: false,
      component: "FormHelperText",
      description: "Dims the helper text to the disabled palette color.",
    },
    "FormHelperText.error": {
      type: "boolean",
      default: false,
      component: "FormHelperText",
      description: "Switches the helper text to the error palette color.",
    },
  },
  variants: {
    axes: {
      state: ["enabled", "disabled", "error"],
      row: [false, true],
      hasLabel: [true, false],
      hasHelperText: [true, false],
    },
    purpose: {
      "state:enabled":
        "Default. Label in text.primary, helper text in text.secondary.",
      "state:disabled":
        "Full group unavailable. Label and helper text both use text.disabled; each FormControlLabel receives disabled=true.",
      "state:error":
        "Validation failed. Label and helper text both use error.main; checkboxes remain interactive so the user can correct the selection.",
      "row:true":
        "Horizontal inline layout. Use when vertical space is tight or the options are very short.",
    },
    invalidCombinations: [
      {
        axes: { "FormLabel.disabled": true, "FormLabel.error": true },
        reason: "A field cannot be both disabled and in error simultaneously.",
      },
    ],
  },
  relationships: {
    requiredChildren: ["FormControlLabel"],
    optionalChildren: [],
    optionalSiblings: ["FormLabel", "FormHelperText"],
    optionalParent: ["FormControl", "form"],
    commonPartners: ["Checkbox", "Radio", "Switch"],
    triggers: ["multi-select", "group-toggle"],
    exposesState: ["disabled", "error"],
    role: "group",
    keyboardSupport:
      "Tab moves between controls inside the group. Each control handles Space/Enter for activation.",
    screenReader:
      "role=group associates all controls with the group label. Screen readers announce the label when focus enters the group, then each control's own label and state.",
  },
  tokens: {
    "FormLabel typography": {
      "font-family-base": "var(--font-family-base) — label font family",
      "typography-body1": "var(--typography-body1, 1rem) — label font size",
      "font-weight-regular": "var(--font-weight-regular, 400)",
    },
    "FormLabel color": {
      "color-text-primary": "enabled label",
      "color-text-disabled": "disabled label",
      "color-error-main": "error label",
    },
    "FormHelperText typography": {
      "typography-caption": "var(--typography-caption, 0.75rem) — helper text size",
    },
    "FormHelperText color": {
      "color-text-secondary": "enabled helper text",
      "color-text-disabled": "disabled helper text",
      "color-error-main": "error helper text",
    },
  },
  aiHints: {
    priority: "high",
    keywords: [
      "form group",
      "checkbox group",
      "radio group",
      "form label",
      "helper text",
      "form control",
      "group",
      "multi select",
      "validation",
      "error state",
      "disabled group",
    ],
    selectionCriteria: {
      default:
        "Use whenever 2+ related checkboxes, radios, or switches need a shared label and optional helper/error text.",
      error:
        "Set error=true on both FormLabel and FormHelperText when validation fails. Do NOT disable the controls — let the user fix the selection.",
      disabled:
        "Set disabled=true on FormLabel, FormHelperText, and every FormControlLabel child when the whole group is unavailable.",
      row: "Use row=true on FormGroup for 2–4 very short options (Yes/No, On/Off) that benefit from horizontal layout.",
    },
    usage: {
      useCases: [
        "Multi-select checkbox group in a filter panel",
        "Notification preference checkboxes (Email, SMS, Push)",
        "Permission scope checkboxes in an admin form",
        "Radio group for mutually exclusive option selection",
        "Horizontal inline toggle set (Yes / No / Maybe)",
      ],
      commonPatterns: [
        {
          name: "Standard enabled group",
          composition: `<FormLabel>Notifications</FormLabel>
<FormGroup>
  <FormControlLabel control={<Checkbox checked />} label="Email" />
  <FormControlLabel control={<Checkbox />} label="SMS" />
  <FormControlLabel control={<Checkbox />} label="Push" />
</FormGroup>
<FormHelperText>Choose at least one channel</FormHelperText>`,
        },
        {
          name: "Error group",
          composition: `<FormLabel error>Topic</FormLabel>
<FormGroup>
  <FormControlLabel control={<Checkbox />} label="Design" />
  <FormControlLabel control={<Checkbox />} label="Engineering" />
</FormGroup>
<FormHelperText error>Select at least one topic</FormHelperText>`,
        },
        {
          name: "Disabled group",
          composition: `<FormLabel disabled>Region</FormLabel>
<FormGroup>
  <FormControlLabel disabled control={<Checkbox />} label="North" />
  <FormControlLabel disabled control={<Checkbox />} label="South" />
</FormGroup>
<FormHelperText disabled>Locked by admin</FormHelperText>`,
        },
        {
          name: "Horizontal row group",
          composition: `<FormLabel>Size</FormLabel>
<FormGroup row>
  <FormControlLabel control={<Checkbox />} label="S" />
  <FormControlLabel control={<Checkbox />} label="M" />
  <FormControlLabel control={<Checkbox />} label="L" />
</FormGroup>`,
        },
      ],
      antiPatterns: [
        {
          scenario: "Applying error=true and disabled=true to the same group",
          reason: "A disabled field is not being validated. Showing error on a disabled group is contradictory.",
          alternative: "Use one state at a time. Enable the group before showing validation errors.",
        },
        {
          scenario: "Using FormGroup without a FormLabel",
          reason: "Screen readers have no way to identify what the group is about.",
          alternative:
            "Always provide a FormLabel. If a visible label is undesired, add aria-label to the FormGroup div.",
        },
        {
          scenario: "Putting more than ~6 items in a column FormGroup",
          reason: "Long scrollable lists are hard to scan. Users lose context of the group label.",
          alternative:
            "Split into multiple groups, use a searchable list, or switch to a multi-select chip input.",
        },
        {
          scenario: "Disabling individual items without disabling the whole group",
          reason: "Partially disabled groups confuse users about which items are actionable.",
          alternative:
            "Either disable the whole group or explain unavailability per-item using helper text adjacent to each FormControlLabel.",
        },
      ],
    },
  },
} satisfies ComponentMeta;
