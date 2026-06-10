import type { ComponentMeta } from "../../meta.types";

export const menuListMeta = {
  component: {
    name: "MenuList",
    category: "molecules",
    type: "layout",
    description:
      "The semantic list container for MenuItem rows. Renders as a <ul> with 8px vertical padding. Has no inherent background or shadow — those come from Paper or Menu. Provides CSS context for dense and disableGutters so child MenuItems don't need individual modifiers.",
    path: "packages/ui-next/src/components/MenuList/MenuList.tsx",
    figma: { nodeId: "11404-174321" },
  },
  props: {
    children: {
      type: "React.ReactNode",
      description: "MenuItem elements. Renders as <li> children inside the <ul>.",
    },
    dense: {
      type: "boolean",
      default: false,
      description:
        "Propagates dense styling to all child MenuItems via CSS context: min-height 32px, font-size 0.875rem, 4px vertical padding. No need to set dense on individual items.",
    },
    disableGutters: {
      type: "boolean",
      default: false,
      description:
        "Removes horizontal padding from all child MenuItems via CSS context. Use when a parent container provides horizontal spacing.",
    },
    role: {
      type: "string",
      default: '"menu"',
      description:
        'ARIA role. Use "menu" for action/command lists, "listbox" for selection lists (e.g. inside Select/Autocomplete).',
    },
  },
  variants: {
    axes: {
      dense: [false, true],
      disableGutters: [false, true],
    },
    purpose: {
      "dense:true": "Compact dropdowns, context menus in tight spaces.",
      "disableGutters:true": "When placed inside a container that already handles horizontal spacing.",
    },
    invalidCombinations: [],
  },
  relationships: {
    contains: ["MenuItem"],
    optionalParent: ["Menu", "Paper", "Popover"],
    role: "list container",
    note: "MenuList is not Menu. Menu = Popover + MenuList. MenuList is the naked list.",
    keyboardSupport:
      "Arrow Up/Down moves between enabled items. Home/End jumps to first/last.",
    screenReader:
      'Announces role="menu" or "listbox". Each MenuItem is announced with its accessible name and state.',
  },
  tokens: {
    spacing: {
      padding: "8px 0 — vertical breathing room above and below the item list",
    },
  },
  aiHints: {
    priority: "medium",
    keywords: [
      "menu list",
      "menulist",
      "dropdown list",
      "list container",
      "option list",
      "command list",
    ],
    selectionCriteria: {
      default:
        "Use to wrap a set of MenuItems into a semantic list. Do not use a raw <ul> — MenuList provides the correct role and padding.",
    },
    usage: {
      useCases: [
        "Dropdown option list inside a Select or Autocomplete",
        "Context menu (right-click) option list",
        "Action sheet / command palette list",
        "Navigation flyout menu",
      ],
      commonPatterns: [
        {
          name: "Standard dropdown list",
          composition:
            `<MenuList>\n  <MenuItem onClick={() => {}}>Cut</MenuItem>\n  <MenuItem onClick={() => {}}>Copy</MenuItem>\n  <MenuItem onClick={() => {}}>Paste</MenuItem>\n</MenuList>`,
        },
        {
          name: "Dense list inside a compact popover",
          composition:
            `<MenuList dense>\n  <MenuItem>Option A</MenuItem>\n  <MenuItem>Option B</MenuItem>\n</MenuList>`,
        },
      ],
      antiPatterns: [
        {
          scenario: "Using MenuList with shadow and background applied to it",
          reason: "MenuList is not Paper. Adding elevation to the list itself breaks the composability model.",
          alternative: "Wrap MenuList in a Paper component or let Menu handle the surface.",
        },
        {
          scenario: "Using a raw <ul> instead of MenuList inside a dropdown",
          reason: "Missing role, padding, and keyboard navigation context.",
          alternative: "Always use MenuList as the <ul> replacement in menus.",
        },
      ],
    },
  },
} satisfies ComponentMeta;
