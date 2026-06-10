import type { ComponentMeta } from "../../meta.types";

export const switchGroupMeta = {
  component: {
    name: "SwitchGroup",
    category: "molecules",
    type: "input",
    description:
      "SwitchGroup renders a labelled column (or row) of independent SwitchFormControlLabel items under a shared FormLabel, with an optional FormHelperText below. Each switch is individually togglable — unlike RadioGroup, there is no single-select constraint. Supports enabled, disabled (all switches off), and error states.",
    path: "packages/ui-next/src/components/SwitchGroup/SwitchGroup.tsx",
    figma: { nodeId: "642-108242" },
  },

  props: {
    count: {
      type: "3 | 5",
      default: 3,
      description: "Number of switch items to render.",
    },
    state: {
      type: '"enabled" | "disabled" | "error"',
      default: '"enabled"',
      description:
        "disabled: all switches and labels turn grey. error: group label and helper text turn error-red.",
    },
    row: {
      type: "boolean",
      default: false,
      description: "When true, switches are laid out horizontally instead of vertically.",
    },
    label: {
      type: "string",
      default: '"Label"',
      description: "Group heading rendered as FormLabel above the switches.",
    },
    helperText: {
      type: "string",
      default: '"Helper text"',
      description: "Caption below the group, using FormHelperText styling.",
    },
    showLabel: {
      type: "boolean",
      default: true,
      description: "Toggle visibility of the group label.",
    },
    showHelper: {
      type: "boolean",
      default: true,
      description: "Toggle visibility of the helper text.",
    },
    checkedIndices: {
      type: "number[]",
      default: "[0]",
      description: "Which items are checked (by 0-based index). All combinations are valid.",
    },
    color: {
      type: "SwitchColor",
      default: '"primary"',
      description: "Color forwarded to all Switch items (overridden to error in error state).",
    },
  },

  variants: {
    axes: {
      state:   ["enabled", "disabled", "error"],
      count:   [3, 5],
      row:     [false, true],
    },
    purpose: {
      "state:enabled":  "Default — independent toggles, any combination of on/off.",
      "state:disabled": "Entire group locked — all switches grey, label fades.",
      "state:error":    "Validation error — label and helper text turn error red.",
      "row:true":       "Horizontal layout — use when switches are short-label and space is wide.",
    },
  },

  relationships: {
    uses: ["SwitchFormControlLabel", "Switch", "FormLabel", "FormHelperText"],
    similar: ["CheckboxFormGroup", "RadioGroup"],
    semanticDifference: {
      "vs CheckboxFormGroup": "SwitchGroup = immediate-effect independent toggles. CheckboxFormGroup = form selections applied on submit.",
      "vs RadioGroup":        "RadioGroup enforces single-select. SwitchGroup allows any combination.",
    },
  },

  aiHints: {
    priority: "high",
    keywords: [
      "switch group", "settings group", "toggle group", "form group switch",
      "multiple switches", "settings panel", "notification preferences",
    ],
    selectionCriteria: {
      default:
        "Use SwitchGroup when you have 2–5 independent boolean settings that share a contextual label.",
      "vs CheckboxFormGroup":
        "If the user must click Save to apply selections → use CheckboxFormGroup. If settings apply immediately → use SwitchGroup.",
      "vs RadioGroup":
        "If options are mutually exclusive → RadioGroup. If all combinations are valid → SwitchGroup.",
    },
    usage: {
      antiPatterns: [
        {
          scenario: "Using SwitchGroup for mutually-exclusive options",
          reason:   "Switches are independent — users can turn all of them on at once.",
          alternative: "Use RadioGroup for single-select constraints.",
        },
        {
          scenario: "SwitchGroup with 6+ items",
          reason:   "Long switch lists become unwieldy. Users lose track of which ones are on.",
          alternative: "Group into sections, or use a table/data-grid with switch columns.",
        },
      ],
    },
  },
} satisfies ComponentMeta;
