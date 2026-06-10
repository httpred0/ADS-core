import type { ComponentMeta } from "../../meta.types";

export const menuMeta = {
  component: {
    name: "Menu",
    category: "molecules",
    type: "overlay",
    description:
      "A temporary surface that appears over UI content to display a list of choices. Composed of a Paper (elevation-8 shadow + white background + 4px radius) wrapping a MenuList. Normally positioned relative to an anchor element via a Popover — in the design system this component is the visual surface itself.",
    path: "packages/ui-next/src/components/Menu/Menu.tsx",
    figma: { nodeId: "11402-158079" },
  },
  props: {
    children: {
      type: "React.ReactNode",
      description: "MenuItem elements rendered inside the inner MenuList.",
    },
    maxHeight: {
      type: "boolean | number",
      default: false,
      description:
        "Limits list height and enables scrolling. true = 176px cap (~4.5 items). Pass a number for a custom px value.",
    },
    autoWidth: {
      type: "boolean",
      default: false,
      description:
        "Shrinks the menu to the widest item's width. When false a min-width of 112px applies; set a fixed width via style.",
    },
    dense: {
      type: "boolean",
      default: false,
      description:
        "Propagates dense styling to all child MenuItems: 32px height, 0.875rem font.",
    },
    disableGutters: {
      type: "boolean",
      default: false,
      description:
        "Removes horizontal padding from all child MenuItems.",
    },
    listRole: {
      type: "string",
      default: '"menu"',
      description:
        'ARIA role for the inner list. Use "menu" for action lists, "listbox" for selection lists.',
    },
  },
  variants: {
    axes: {
      autoWidth: [false, true],
      maxHeight: [false, true],
      dense: [false, true],
    },
    purpose: {
      "maxHeight:true": "Long option lists that need vertical scrolling.",
      "autoWidth:true": "Compact menus that should hug their content width.",
      "dense:true": "Action menus in toolbars or data tables with limited space.",
    },
    invalidCombinations: [],
  },
  relationships: {
    contains: ["MenuList", "MenuItem"],
    composedWith: ["Popover", "Portal"],
    note: "Menu = Paper + MenuList. It does not manage positioning — pair with a Popover for anchored placement.",
    keyboardSupport:
      "Arrow Up/Down moves between items. Enter activates. Escape closes. Home/End jumps to first/last.",
    screenReader:
      'role="menu" is announced on open. Each MenuItem is announced with its accessible name. Focus is trapped inside the menu while open.',
  },
  tokens: {
    shadow: {
      "elevation-8":
        "0px 5px 5px -3px rgba(0,0,0,.2), 0px 8px 10px 1px rgba(0,0,0,.14), 0px 3px 14px 2px rgba(0,0,0,.12)",
    },
    geometry: {
      "border-radius": "4px",
      "min-width": "112px",
      "max-height": "176px when maxHeight=true (~4.5 default items)",
    },
  },
  aiHints: {
    priority: "high",
    keywords: [
      "menu",
      "dropdown",
      "context menu",
      "action menu",
      "popup menu",
      "right-click menu",
      "overflow menu",
    ],
    selectionCriteria: {
      default: "Use for action lists that appear temporarily over content.",
      "vs Select":
        "Select is for form value selection and stays inline. Menu is for commands/actions and appears as an overlay.",
      "vs Autocomplete":
        "Autocomplete filters options while typing. Menu is for static command/action lists.",
    },
    usage: {
      useCases: [
        "Right-click context menus",
        "Overflow/more-actions (⋯) menus",
        "Navigation flyout menus",
        "Toolbar action menus",
      ],
      commonPatterns: [
        {
          name: "Simple action menu",
          composition:
            `<Menu>\n  <MenuItem onClick={cut}>Cut</MenuItem>\n  <MenuItem onClick={copy}>Copy</MenuItem>\n  <MenuItem onClick={paste}>Paste</MenuItem>\n</Menu>`,
        },
        {
          name: "Scrollable menu with dense items",
          composition:
            `<Menu maxHeight dense>\n  {options.map(o => <MenuItem key={o} onClick={() => pick(o)}>{o}</MenuItem>)}\n</Menu>`,
        },
      ],
      antiPatterns: [
        {
          scenario: "Using Menu as a form input",
          reason: "Menu is transient — it has no stable value binding.",
          alternative: "Use Select for form value selection.",
        },
        {
          scenario: "Menu without keyboard dismiss (Escape)",
          reason: "Keyboard users have no way to close the menu.",
          alternative: "Always wire onClose to Escape keydown on the menu container.",
        },
      ],
    },
  },
} satisfies ComponentMeta;
