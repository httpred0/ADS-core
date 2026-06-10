import type { ComponentMeta } from "../../meta.types";

export const fabMeta = {
  component: {
    name: "Fab",
    category: "atoms",
    type: "action",
    description:
      "A Floating Action Button (FAB) represents the primary, most common action on a screen. It floats above the UI and is always visible. Two variants exist: Round (icon-only circle, 40–56 px) and Extended (pill shape with icon + uppercase label).",
    path: "packages/ui-next/src/components/Fab/Fab.tsx",
    figma: { nodeId: "6556-38264" },
  },
  props: {
    variant: {
      type: '"round" | "extended"',
      default: '"round"',
      description:
        "Round = circular icon-only button. Extended = pill-shaped button with icon and label text.",
    },
    size: {
      type: '"small" | "medium" | "large"',
      default: '"large"',
      description:
        "Controls the FAB dimensions. Round: large=56px, medium=48px, small=40px. Extended: large=50px, medium=40px, small=34px height.",
    },
    color: {
      type: '"default" | "primary" | "secondary" | "inherit"',
      default: '"default"',
      description:
        "Palette role. default=grey/300 background with text-primary. primary/secondary use their respective main+contrast token pair.",
    },
    disabled: {
      type: "boolean",
      default: false,
      description: "Renders at 38% opacity, removes shadow, prevents pointer events.",
    },
    children: {
      type: "React.ReactNode",
      description:
        "Round: a single icon element. Extended: <span className='ui-fab__icon'> + <span className='ui-fab__label'>.",
    },
    "aria-label": {
      type: "string",
      description:
        "Required for Round FABs — screen readers need a text alternative for the icon.",
    },
  },
  variants: {
    axes: {
      variant: ["round", "extended"],
      size: ["small", "medium", "large"],
      color: ["default", "primary", "secondary"],
    },
    purpose: {
      "variant:round":
        "Icon-only primary action. Always requires aria-label.",
      "variant:extended":
        "Primary action with label — use when the action needs more context than an icon alone.",
      "color:primary": "Most prominent placement — use for the single most important screen action.",
      "color:secondary": "Alternative accent color for secondary-tier actions.",
      "size:large": "Default. Bottom-right corner on mobile/tablet.",
      "size:small": "Compact contexts — toolbars, card surfaces, sub-actions.",
    },
    invalidCombinations: [
      {
        combo: "variant:round + no aria-label",
        reason: "Icon-only buttons have no visible text; screen readers need aria-label.",
      },
    ],
  },
  relationships: {
    standalone: true,
    composedWith: ["Portal", "Zoom (animation)"],
    note:
      "FAB is typically absolutely or fixed positioned on the screen. Positioning is handled by the parent layout, not this component.",
    keyboardSupport: "Tab to focus. Enter or Space to activate.",
    screenReader:
      'Rendered as <button type="button">. Round FAB requires aria-label. Extended FAB derives its name from the visible label text.',
  },
  tokens: {
    shadow: {
      "elevation-6 (resting)":
        "0px 3px 5px -1px rgba(0,0,0,.2), 0px 6px 10px 0px rgba(0,0,0,.14), 0px 1px 18px 0px rgba(0,0,0,.12)",
      "elevation-8 (hover)":
        "0px 5px 5px -3px rgba(0,0,0,.2), 0px 8px 10px 1px rgba(0,0,0,.14), 0px 3px 14px 2px rgba(0,0,0,.12)",
    },
    geometry: {
      "round/large": "56×56px",
      "round/medium": "48×48px",
      "round/small": "40×40px",
      "extended/large": "height 50px, padding 12px 16px",
      "extended/medium": "height 40px, padding 7px 16px",
      "extended/small": "height 34px, padding 4px 16px",
      "border-radius/round": "50%",
      "border-radius/extended": "100px",
    },
    typography: {
      label: "Roboto Medium 500, 0.9375rem / 26px, letter-spacing 0.46px, uppercase",
    },
  },
  aiHints: {
    priority: "high",
    keywords: [
      "fab",
      "floating action button",
      "primary action",
      "add button",
      "create button",
      "compose button",
      "fixed action",
    ],
    selectionCriteria: {
      default:
        "Use for the single primary action of a screen that users perform most often.",
      "vs Button":
        "Button is inline in a layout. FAB floats above content and represents a screen-level primary action.",
      "vs IconButton":
        "IconButton is for inline icon actions. FAB is for the dominant, screen-wide primary action.",
    },
    usage: {
      useCases: [
        "Create a new item (compose email, new note, new event)",
        "Open a navigation drawer or action sheet",
        "Scroll to top on long pages",
        "Start a call or recording",
      ],
      commonPatterns: [
        {
          name: "Round primary FAB (most common)",
          composition:
            `<Fab color="primary" aria-label="Add">\n  <AddIcon />\n</Fab>`,
        },
        {
          name: "Extended FAB with label",
          composition:
            `<Fab variant="extended" color="primary">\n  <span className="ui-fab__icon"><AddIcon /></span>\n  <span className="ui-fab__label">New item</span>\n</Fab>`,
        },
      ],
      antiPatterns: [
        {
          scenario: "Multiple FABs on the same screen",
          reason: "The FAB represents the one primary action. Having several dilutes its purpose.",
          alternative: "Use a single FAB for the most important action; use regular Buttons or IconButtons for secondary actions.",
        },
        {
          scenario: "Round FAB without aria-label",
          reason: "Screen readers cannot announce the action when there is no visible label.",
          alternative: "Always pass aria-label to Round FABs.",
        },
        {
          scenario: "FAB for destructive or rarely-used actions",
          reason: "FAB prominence implies it will be triggered often. Destructive actions should not be so prominent.",
          alternative: "Use a regular Button or place the action behind a confirmation dialog.",
        },
      ],
    },
  },
} satisfies ComponentMeta;
