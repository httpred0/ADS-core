import type { ComponentMeta } from "../../meta.types";

export const buttonGroupMeta = {
  component: {
    name: "ButtonGroup",
    category: "atoms",
    type: "interactive",
    description:
      "Groups related Button children into a cohesive horizontal or vertical unit. Shares variant, color, and size across all children and renders dividers between them.",
    path: "packages/ui-next/src/components/ButtonGroup/ButtonGroup.tsx",
    figma: { nodeId: "6543-39843" },
  },
  props: {
    variant: {
      type: '"contained" | "outlined" | "text"',
      default: "outlined",
      description:
        "Visual treatment applied uniformly across all child buttons. Contained has the strongest emphasis; text has the least.",
      values: ["contained", "outlined", "text"],
    },
    color: {
      type: '"primary" | "secondary" | "error" | "success" | "warning" | "info" | "inherit"',
      default: "primary",
      description:
        "Semantic palette role. Sets the divider and border color for the group and the foreground/background of child buttons.",
      values: ["primary", "secondary", "error", "success", "warning", "info", "inherit"],
    },
    size: {
      type: '"small" | "medium" | "large"',
      default: "medium",
      description: "Sets button height and padding. Applied to all children via their own size classes.",
      values: ["small", "medium", "large"],
    },
    orientation: {
      type: '"horizontal" | "vertical"',
      default: "horizontal",
      description:
        "Horizontal lays buttons in a row with vertical dividers. Vertical stacks buttons in a column with horizontal dividers.",
      values: ["horizontal", "vertical"],
    },
    disabled: {
      type: "boolean",
      default: false,
      description: "Blocks all child button interactions when set.",
    },
    children: {
      type: "ReactNode",
      required: true,
      description:
        "Button elements. Each child should carry the same variant, color, and size modifier classes as the group.",
    },
  },
  variants: {
    axes: {
      variant: ["contained", "outlined", "text"],
      color: ["primary", "secondary", "error", "success", "warning", "info", "inherit"],
      orientation: ["horizontal", "vertical"],
      size: ["small", "medium", "large"],
    },
    purpose: {
      "variant:contained": "Highest emphasis group — for mutually exclusive primary actions.",
      "variant:outlined": "Default group — clear affordance without the weight of a filled background.",
      "variant:text": "Low emphasis group — for secondary or tertiary related actions in toolbars.",
      "orientation:horizontal": "Default row layout for compact inline action clusters.",
      "orientation:vertical": "Column layout for stacked option sets or side panels.",
    },
    invalidCombinations: [
      {
        axes: { variant: "contained", color: "inherit" },
        reason: "Inherit contained has no clear hover treatment in dark surfaces.",
      },
    ],
  },
  relationships: {
    contains: ["Button"],
    commonPartners: ["Toolbar", "AppBar", "Card", "Pagination"],
    triggers: ["filter-toggle", "view-switch", "bulk-action"],
    role: "group",
    keyboardSupport: "Tab moves focus between child buttons. Enter and Space activate the focused button.",
    screenReader:
      "The group role is announced. Each button's label and state are announced individually.",
  },
  tokens: {
    shape: {
      "button-group-radius": "var(--button-group-radius)",
    },
    color: {
      "button-group-border": "var(--button-group-border)",
      "button-group-divider-contained": "var(--button-group-divider-contained)",
    },
    motion: {
      "motion-duration-slow": "var(--motion-duration-slow)",
      "motion-ease-hover": "var(--motion-ease-hover)",
    },
  },
  aiHints: {
    priority: "high",
    keywords: [
      "button group",
      "split button",
      "toggle group",
      "segmented control",
      "grouped actions",
      "view switcher",
      "filter buttons",
    ],
    selectionCriteria: {
      contained:
        "Use when the group of actions is the primary call-to-action and needs maximum emphasis.",
      outlined:
        "Default for most grouped actions. Gives clear structure without overwhelming the page.",
      text:
        "Use inside toolbars, cards, or dialogs where a lighter treatment is needed.",
      horizontal:
        "Default. Use when actions read left-to-right and space allows.",
      vertical:
        "Use in side panels, narrow columns, or when actions stack naturally top-to-bottom.",
    },
    usage: {
      useCases: [
        "List/Grid view switcher",
        "Text alignment controls (left, center, right, justify)",
        "Day/Week/Month calendar selector",
        "Filter chips with mutually exclusive options",
        "Bold/Italic/Underline formatting controls",
      ],
      commonPatterns: [
        {
          name: "View toggle",
          composition:
            '<ButtonGroup variant="outlined" color="primary"><Button>List</Button><Button>Grid</Button></ButtonGroup>',
        },
        {
          name: "Contained primary actions",
          composition:
            '<ButtonGroup variant="contained" color="primary"><Button>Save</Button><Button>Save & Close</Button></ButtonGroup>',
        },
        {
          name: "Vertical option set",
          composition:
            '<ButtonGroup variant="outlined" orientation="vertical"><Button>Day</Button><Button>Week</Button><Button>Month</Button></ButtonGroup>',
        },
      ],
      antiPatterns: [
        {
          scenario: "Buttons in the group perform unrelated actions",
          reason:
            "Groups imply the actions are related. Unrelated actions confuse the visual hierarchy.",
          alternative: "Use separate Button components placed near each other.",
        },
        {
          scenario: "More than 5 buttons in a group",
          reason: "Diminishing readability and touch target size. The group loses its scannable shape.",
          alternative:
            "Use a ToggleButtonGroup, tabs, or a select/dropdown for more than 5 options.",
        },
        {
          scenario: "Mixing variants or colors within the group",
          reason: "The group is a single component — visual inconsistency breaks the affordance.",
          alternative:
            "Give all children the same variant and color as the ButtonGroup.",
        },
      ],
    },
  },
} satisfies ComponentMeta;
