import type { ComponentMeta } from "../../meta.types";

export const switchFormControlLabelMeta = {
  component: {
    name: "SwitchFormControlLabel",
    category: "molecules",
    type: "input",
    description:
      "SwitchFormControlLabel pairs a Switch with a text label in one of four placements: end (label right), start (label left), top (label above), bottom (label below). It mirrors FormControlLabel for Checkbox but uses Switch semantics — the label describes an immediate-effect toggle, not a form selection.",
    path: "packages/ui-next/src/components/SwitchFormControlLabel/SwitchFormControlLabel.tsx",
    figma: { nodeId: "642-114423" },
  },

  props: {
    label: {
      type: "string",
      default: '"Label"',
      description: "Text displayed next to the switch.",
    },
    placement: {
      type: '"end" | "start" | "top" | "bottom"',
      default: '"end"',
      description:
        "end: switch then label (row). start: label then switch (row). top: label above switch (column). bottom: switch above label (column).",
    },
    checked: {
      type: "boolean",
      default: false,
      description: "Checked state of the inner Switch.",
    },
    color: {
      type: '"default" | "primary" | "secondary" | "error" | "warning" | "info" | "success"',
      default: '"primary"',
      description: "Forwarded to the inner Switch.",
    },
    size: {
      type: '"small" | "medium"',
      default: '"medium"',
      description: "Forwarded to the inner Switch.",
    },
    disabled: {
      type: "boolean",
      default: false,
      description: "Disables both the switch and greys out the label.",
    },
  },

  variants: {
    axes: {
      placement: ["end", "start", "top", "bottom"],
      disabled:  [false, true],
    },
    purpose: {
      "placement:end":    "Default — label to the right, most common in lists and settings panels.",
      "placement:start":  "Label to the left — use when aligning labels in a grid/form.",
      "placement:top":    "Label above — use in card-based or icon-forward layouts.",
      "placement:bottom": "Switch above label — use when the toggle is the primary element.",
    },
  },

  relationships: {
    uses: ["Switch", "FormLabel"],
    usedBy: ["SwitchGroup"],
    equivalents: {
      "FormControlLabel (Checkbox)": "Same layout, different control type.",
    },
    screenReader:
      "Wraps in a <label> element so clicking the label text also activates the switch.",
  },

  aiHints: {
    priority: "high",
    keywords: [
      "switch label", "toggle label", "labeled switch", "settings item",
      "form control label", "switch placement",
    ],
    selectionCriteria: {
      default: "Always use SwitchFormControlLabel instead of a bare Switch to ensure the label is accessible.",
      "vs FormControlLabel (Checkbox)": "Use SwitchFormControlLabel for immediate-effect toggles, FormControlLabel for form selections.",
    },
    usage: {
      antiPatterns: [
        {
          scenario: "Using placement='top' or 'bottom' in a long vertical list",
          reason:   "Column layout creates excessive vertical space for each list item.",
          alternative: "Use placement='end' or 'start' in list/settings contexts.",
        },
      ],
    },
  },
} satisfies ComponentMeta;
