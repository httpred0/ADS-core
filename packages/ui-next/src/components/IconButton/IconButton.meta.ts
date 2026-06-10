import type { ComponentMeta } from "../../meta.types";

export const iconButtonMeta = {
  component: {
    name: "IconButton",
    category: "atoms",
    type: "interactive",
    description: "MUI-aligned icon-only action component. A circular button that wraps a single icon and communicates actions without a text label.",
    path: "packages/ui-next/src/components/IconButton/IconButton.tsx",
    figma: { nodeId: "6557-38545" },
  },
  props: {
    variant: {
      type: '"contained" | "outlined" | "standard"',
      default: "standard",
      description: "Visual treatment. Contained has the strongest emphasis with a solid circle background, outlined adds a circular border, standard is the minimal icon-only appearance.",
      values: ["contained", "outlined", "standard"],
    },
    color: {
      type: '"primary" | "secondary" | "error" | "success" | "warning" | "info" | "inherit" | "inheritWhite"',
      default: "primary",
      description: "Semantic palette role applied to the icon and interactive states.",
      values: ["primary", "secondary", "error", "success", "warning", "info", "inherit", "inheritWhite"],
    },
    size: {
      type: '"small" | "medium" | "large"',
      default: "medium",
      description: "Sets the button diameter and icon size.",
      values: ["small", "medium", "large"],
    },
    edge: {
      type: '"start" | "end" | false',
      default: false,
      description: "Applies a negative margin to compensate for the button padding when placed at the start or end edge of a container.",
      values: ["start", "end"],
    },
    loading: {
      type: "boolean",
      default: false,
      description: "Shows a spinner and blocks interaction while an async action is pending.",
    },
    disabled: {
      type: "boolean",
      default: false,
      description: "Removes the button from interaction when the action is unavailable.",
    },
    children: {
      type: "ReactNode",
      required: true,
      description: "The icon to render inside the button. Expects a single SVG icon element.",
    },
  },
  variants: {
    axes: {
      variant: ["contained", "outlined", "standard"],
      color: ["primary", "secondary", "error", "success", "warning", "info", "inherit", "inheritWhite"],
      size: ["small", "medium", "large"],
    },
    purpose: {
      "variant:contained": "Highest emphasis icon action, used when the action needs strong visual affordance.",
      "variant:outlined": "Medium emphasis icon action that still needs visible affordance without a filled background.",
      "variant:standard": "Low emphasis icon action for toolbars, dense UI, and secondary flows.",
      "color:primary": "Default forward action or main brand action.",
      "color:secondary": "Alternate branded action or supporting action.",
      "color:error": "Destructive, dangerous, or irreversible action.",
      "color:success": "Positive confirmation or completion action.",
      "color:warning": "Risky but not destructive action that needs caution.",
      "color:info": "Informational or assistive action.",
      "color:inherit": "Inherits surrounding text color, useful inside colored containers.",
      "color:inheritWhite": "White icon for dark or image-backed surfaces.",
      "size:small": "Compact lists, table rows, and narrow toolbars.",
      "size:medium": "Default toolbars, dialogs, and page sections.",
      "size:large": "High-visibility page actions or touch-first layouts.",
      "edge:start": "Removes extra space on the inline-start when the button is at a container edge.",
      "edge:end": "Removes extra space on the inline-end when the button is at a container edge.",
    },
    invalidCombinations: [
      {
        axes: { color: "error", variant: "standard", size: "small" },
        reason: "Destructive icon actions need enough visual weight to avoid accidental activation.",
      },
    ],
  },
  relationships: {
    optionalSibling: ["Tooltip", "Badge"],
    commonPartners: ["Toolbar", "AppBar", "Card", "Dialog"],
    triggers: ["dialog-open", "dialog-close", "menu-action", "navigation", "toggle"],
    blocksWhen: [
      {
        when: "loading=true",
        effect: "Disables pointer and keyboard activation until the pending action resolves.",
      },
    ],
    exposesState: ["disabled", "loading", "hovered", "focused", "pressed"],
    role: "button",
    keyboardSupport: "Tab moves focus to the button. Enter and Space activate it when enabled.",
    screenReader: "Announces the accessible name (from aria-label or title), role, and disabled state. Always provide an aria-label since there is no visible text.",
  },
  tokens: {
    color: {
      "button-contained-primary-bg": "var(--button-contained-primary-bg)",
      "button-contained-primary-bg-hover": "var(--button-contained-primary-bg-hover)",
      "button-outlined-primary-border": "var(--button-outlined-primary-border)",
      "button-text-primary-fg": "var(--button-text-primary-fg)",
      "button-focus-ring": "var(--button-focus-ring)",
    },
    spacing: {
      "button-height-sm": "var(--button-height-sm)",
      "button-height-md": "var(--button-height-md)",
      "button-height-lg": "var(--button-height-lg)",
    },
    border: {
      "icon-button-radius": "var(--icon-button-radius)",
    },
    motion: {
      "motion-duration-slow": "var(--motion-duration-slow)",
      "motion-ease-hover": "var(--motion-ease-hover)",
    },
  },
  aiHints: {
    priority: "high",
    keywords: ["icon button", "icon action", "toolbar action", "close", "delete", "edit", "menu", "search", "add", "favourite", "bookmark"],
    selectionCriteria: {
      contained: "Use when the icon action is the primary action in a surface and needs maximum visibility.",
      outlined: "Use when the icon action needs to be visible alongside other content without a filled background.",
      standard: "Default for toolbar icons, navigation icons, and contextual actions in dense UI.",
      error: "Use only when the icon action deletes, removes, or causes irreversible change.",
    },
    usage: {
      useCases: [
        "Close a dialog or drawer",
        "Delete a list item",
        "Toggle a bookmark or favourite",
        "Trigger a menu",
        "Navigate back",
        "Open a search panel",
      ],
      commonPatterns: [
        {
          name: "Toolbar actions",
          composition: '<IconButton aria-label="Search"><SearchIcon /></IconButton><IconButton aria-label="More options"><MoreVertIcon /></IconButton>',
        },
        {
          name: "Dialog close button",
          composition: '<IconButton aria-label="Close dialog" edge="end"><CloseIcon /></IconButton>',
        },
        {
          name: "Destructive row action",
          composition: '<IconButton aria-label="Delete item" color="error" size="small"><DeleteIcon /></IconButton>',
        },
      ],
      antiPatterns: [
        {
          scenario: "Icon button without aria-label",
          reason: "Screen reader users cannot identify the action from a visual icon alone.",
          alternative: "Always provide aria-label describing the action, e.g. aria-label=\"Close dialog\".",
        },
        {
          scenario: "Using icon button for navigation that changes the route",
          reason: "Buttons are for actions, not navigation. Screen readers announce them differently.",
          alternative: "Use an anchor or Link component for route changes.",
        },
        {
          scenario: "Multiple contained icon buttons of the same color in a toolbar",
          reason: "Flattens the action hierarchy — all actions appear equally important.",
          alternative: "Use standard variant for secondary toolbar actions and reserve contained for the primary action.",
        },
      ],
    },
  },
} satisfies ComponentMeta;
