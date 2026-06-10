import type { ComponentMeta } from "../../meta.types";

export const formControlLabelMeta = {
  component: {
    name: "FormControlLabel",
    category: "molecules",
    type: "layout",
    description:
      "Wraps a form control (Checkbox, Radio, Switch) with an accessible text label. Renders a native <label> element so the label text is semantically associated with the control without needing an explicit htmlFor. The label placement controls whether the label appears to the end, start, top, or bottom of the control.",
    path: "packages/ui-next/src/components/FormControlLabel/FormControlLabel.tsx",
    figma: { nodeId: "642-114394" },
  },
  props: {
    control: {
      type: "ReactElement",
      required: true,
      description:
        "The interactive control to label — typically <Checkbox />, <Radio />, or <Switch />. The component injects disabled={true} into this element when the FormControlLabel is disabled.",
    },
    label: {
      type: "ReactNode",
      required: true,
      description:
        "The visible label content. Usually a string, but can be any renderable React node (e.g. a link or formatted text).",
    },
    labelPlacement: {
      type: '"end" | "start" | "top" | "bottom"',
      default: "end",
      description:
        "Position of the label relative to the control. 'end' places the label to the right (row). 'start' places it to the left (row). 'top' places it above (column). 'bottom' places it below (column).",
      values: ["end", "start", "top", "bottom"],
    },
    disabled: {
      type: "boolean",
      default: false,
      description:
        "Disables the entire label+control pair. The label text switches to the disabled color and the control's disabled prop is set to true via cloneElement.",
    },
  },
  variants: {
    axes: {
      labelPlacement: ["end", "start", "top", "bottom"],
      disabled: [false, true],
    },
    purpose: {
      "labelPlacement:end":
        "Default — label follows the control. Used in most vertical forms and checkboxes in lists.",
      "labelPlacement:start":
        "Label precedes the control. Common in settings UIs or when aligning label text to a column.",
      "labelPlacement:top":
        "Label sits above the control. Less common; used in dense form grids where column headers label multiple controls.",
      "labelPlacement:bottom":
        "Label sits below the control. Rare; useful for icon-style toggle grids.",
    },
    invalidCombinations: [],
  },
  relationships: {
    requiredChildren: ["Checkbox", "Radio", "Switch"],
    optionalParent: ["FormGroup", "FormControl"],
    commonPartners: ["FormGroup", "FormHelperText", "FormLabel"],
    triggers: ["toggle", "select", "deselect"],
    exposesState: ["disabled"],
    role: "label",
    keyboardSupport:
      "Inherits from the wrapped control. Clicking anywhere on the label (including the text) activates the control.",
    screenReader:
      "The <label> element implicitly associates its text with the control inside it. Screen readers announce the control's role, state, and the label text together.",
  },
  tokens: {
    typography: {
      "font-family-base": "var(--font-family-base) — label font family",
      "typography-body1": "var(--typography-body1) — 1rem label font size",
      "font-weight-regular": "var(--font-weight-regular, 400) — label font weight",
    },
    color: {
      "color-text-primary": "var(--color-text-primary) — enabled label color",
      "color-text-disabled": "var(--color-text-disabled) — disabled label color",
    },
  },
  aiHints: {
    priority: "high",
    keywords: [
      "label",
      "form control label",
      "checkbox label",
      "radio label",
      "switch label",
      "labeled control",
      "form field",
      "accessible label",
    ],
    selectionCriteria: {
      default:
        "Use whenever a Checkbox, Radio, or Switch needs a visible text label. This is the standard wrapping pattern — prefer it over aria-label for most cases because the label is visible.",
      "labelPlacement:end":
        "Default for LTR layouts. Use in forms where the checkbox sits at the start and the label describes what it enables.",
      "labelPlacement:start":
        "Use in settings pages or RTL-adjacent designs where the descriptive text precedes the toggle.",
      "labelPlacement:top":
        "Use in dense column grids where a header label appears above a column of toggles.",
    },
    usage: {
      useCases: [
        "Labeled checkbox in a form (accept terms, notification preferences)",
        "Labeled radio button in a radio group",
        "Labeled switch in a settings panel",
        "Multi-option selection list with visible item labels",
        "Data table column header with a select-all checkbox",
      ],
      commonPatterns: [
        {
          name: "Labeled checkbox (default end)",
          composition:
            '<FormControlLabel control={<Checkbox color="primary" />} label="Accept terms and conditions" />',
        },
        {
          name: "Disabled labeled checkbox",
          composition:
            '<FormControlLabel disabled control={<Checkbox />} label="Feature unavailable" />',
        },
        {
          name: "Label before control (start)",
          composition:
            '<FormControlLabel labelPlacement="start" control={<Checkbox />} label="Enable notifications" />',
        },
        {
          name: "Checked labeled checkbox",
          composition:
            '<FormControlLabel control={<Checkbox checked onChange={handleChange} />} label="Remember me" />',
        },
      ],
      antiPatterns: [
        {
          scenario: "Using FormControlLabel without a control prop",
          reason: "The component exists to associate a label with a control. Without a control it is just a styled text element.",
          alternative:
            "Use a plain <span> or <p> for standalone label text. Only use FormControlLabel when wrapping an interactive control.",
        },
        {
          scenario: "Providing both htmlFor on the label and an unrelated input ID",
          reason:
            "The implicit association (control inside <label>) is already correct. An explicit htmlFor pointing elsewhere overrides it and breaks the association.",
          alternative:
            "Rely on the implicit association. Only add htmlFor if the control renders its <input> outside the label's DOM subtree.",
        },
        {
          scenario: "Using labelPlacement='top' or 'bottom' in a flowing text form",
          reason:
            "Vertical placement stacks label and control in a column which breaks alignment in a standard left-to-right form.",
          alternative:
            "Reserve top/bottom placement for icon grids or visually distinct toggle matrices.",
        },
        {
          scenario: "Nesting interactive content (buttons, links) inside the label prop",
          reason:
            "Clicks on the nested interactive element also trigger the control, causing double-activation and confusing screen reader announcements.",
          alternative:
            "Keep the label prop to plain text. Place related links adjacent to the FormControlLabel, not inside it.",
        },
      ],
    },
  },
} satisfies ComponentMeta;
