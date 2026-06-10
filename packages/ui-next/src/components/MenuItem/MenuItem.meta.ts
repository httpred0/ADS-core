import type { ComponentMeta } from "../../meta.types";

export const menuItemMeta = {
  component: {
    name: "MenuItem",
    category: "atoms",
    type: "interactive",
    description:
      "A single selectable option in a Menu or Autocomplete dropdown. 36px default height (32px dense), 16px horizontal gutters, body1 typography. Renders as a list item with hover and selected states.",
    path: "packages/ui-next/src/components/MenuItem/MenuItem.tsx",
    figma: { nodeId: "6576-50735" },
  },
  props: {
    children: {
      type: "React.ReactNode",
      description: "The label or content of the menu item.",
    },
    selected: {
      type: "boolean",
      default: false,
      description:
        "Highlights the item as the currently active selection with a primary-tinted background.",
    },
    disabled: {
      type: "boolean",
      default: false,
      description:
        "Renders at 38% opacity, removes pointer-events and interactivity.",
    },
    dense: {
      type: "boolean",
      default: false,
      description:
        "Reduces min-height to 32px and font-size to 0.875rem for compact dropdowns.",
    },
    divider: {
      type: "boolean",
      default: false,
      description:
        "Adds a 1px bottom border (var(--color-divider)) after the item.",
    },
    disableGutters: {
      type: "boolean",
      default: false,
      description:
        "Removes left/right padding. Use when a parent container already provides horizontal spacing.",
    },
    leftIcon: {
      type: "React.ReactNode",
      description:
        "Icon element shown before the label in a 36px min-width slot. Aligns labels across mixed icon/no-icon rows. Icon should be 20px. Color inherits from text-secondary.",
    },
    rightText: {
      type: "React.ReactNode",
      description:
        "Secondary text shown after the label, pushed to the far right. Used for keyboard shortcuts (e.g. '⌘C') or secondary counts. Caption size (12px), secondary color.",
    },
    onClick: {
      type: "React.MouseEventHandler<HTMLLIElement>",
      description: "Selection handler — called when the user clicks the item.",
    },
  },
  variants: {
    axes: {
      dense: [false, true],
      selected: [false, true],
      disabled: [false, true],
    },
    purpose: {
      "dense:true":
        "Use in compact dropdowns or when showing many options in limited space.",
      "selected:true":
        "Marks the currently active option (e.g. current value in a Select-like dropdown).",
      "disabled:true":
        "Shows an unavailable option without removing it from view.",
      "divider:true":
        "Groups items — add to the last item in a group, not the first.",
    },
    invalidCombinations: [],
  },
  relationships: {
    mustBeInsideOne: ["Menu", "Autocomplete dropdown (ul.ui-autocomplete__dropdown)"],
    role: "option",
    keyboardSupport:
      "Arrow Up/Down navigates between items. Enter selects the focused item. Escape closes the menu.",
    screenReader:
      "Announces role=option, accessible name (children text), aria-selected, and aria-disabled.",
  },
  tokens: {
    spacing: {
      "menu-item-px": "16px horizontal padding (gutters)",
      "menu-item-py": "6px vertical padding (4px dense)",
      "min-height": "36px (32px dense)",
    },
    typography: {
      "font-size": "1rem (0.875rem dense)",
      "line-height": "1.5 (24px dense)",
      "letter-spacing": "0.15px (0.17px dense)",
    },
    color: {
      "selected-bg":
        "rgba(25,118,210,0.04) when selected (Figma: var(--primary/_states/hover))",
      "hover-bg": "rgba(0,0,0,0.04) on hover",
      "divider-color":
        "var(--color-divider, rgba(0,0,0,0.12)) when divider=true",
    },
  },
  aiHints: {
    priority: "medium",
    keywords: [
      "menu",
      "item",
      "option",
      "list item",
      "dropdown option",
      "select option",
      "menu entry",
    ],
    selectionCriteria: {
      default:
        "Use inside a Menu or Autocomplete dropdown to represent a selectable option.",
    },
    usage: {
      useCases: [
        "Options inside a dropdown/select menu",
        "Autocomplete suggestion items",
        "Context menu actions (right-click)",
        "Select-replacement option lists",
      ],
      commonPatterns: [
        {
          name: "Basic dropdown option",
          composition:
            '<MenuItem onClick={() => selectValue("Option 1")}>Option 1</MenuItem>',
        },
        {
          name: "Selected option with checkmark",
          composition:
            '<MenuItem selected={value === "Option 1"}>Option 1</MenuItem>',
        },
      ],
      antiPatterns: [
        {
          scenario: "Using MenuItem outside of a Menu or listbox container",
          reason:
            "Incorrect semantic structure — list items require a parent list element.",
          alternative:
            "Always wrap MenuItems inside a <ul role='listbox'> or an Autocomplete dropdown.",
        },
        {
          scenario: "Using MenuItem for navigation links",
          reason:
            "MenuItems are for actions and selections, not route changes. Screen readers announce them differently.",
          alternative: "Use Link or anchor tags for navigation.",
        },
      ],
    },
  },
} satisfies ComponentMeta;
