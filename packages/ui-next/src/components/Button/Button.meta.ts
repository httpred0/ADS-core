import type { ComponentMeta } from "../../meta.types";

export const buttonMeta = {
  component: {
    name: "Button",
    category: "atoms",
    type: "interactive",
    description: "MUI-aligned action component for triggering a single immediate action in a form, toolbar, dialog, or page section.",
    path: "packages/ui-next/src/components/Button/Button.tsx",
    figma: { nodeId: "6543:36744" },
  },
  props: {
    variant: {
      type: '"contained" | "outlined" | "text"',
      default: "contained",
      description: "MUI visual treatment. Contained has the strongest emphasis, outlined is medium emphasis, text is low emphasis.",
      values: ["contained", "outlined", "text"],
    },
    color: {
      type: '"primary" | "secondary" | "error" | "success" | "warning" | "info" | "inherit" | "inheritWhite"',
      default: "primary",
      description: "Semantic palette role used by the button tokens. inheritWhite maps to the Figma color named Inherit (white).",
      values: ["primary", "secondary", "error", "success", "warning", "info", "inherit", "inheritWhite"],
    },
    size: {
      type: '"small" | "medium" | "large"',
      default: "medium",
      description: "Sets button height and horizontal padding.",
      values: ["small", "medium", "large"],
    },
    density: {
      type: '"comfortable" | "compact"',
      default: "comfortable",
      description: "Adjusts horizontal spacing without changing the semantic size.",
      values: ["comfortable", "compact"],
    },
    loading: {
      type: "boolean",
      default: false,
      description: "Blocks duplicate submission while the action is in progress.",
    },
    disabled: {
      type: "boolean",
      default: false,
      description: "Removes the button from interaction when the action is unavailable.",
    },
    leadingIcon: {
      type: "ReactNode",
      description: "Optional icon before the label.",
    },
    trailingIcon: {
      type: "ReactNode",
      description: "Optional icon after the label.",
    },
    children: {
      type: "ReactNode",
      required: true,
      description: "Visible action label.",
    },
  },
  variants: {
    axes: {
      variant: ["contained", "outlined", "text"],
      color: ["primary", "secondary", "error", "success", "warning", "info", "inherit", "inheritWhite"],
      size: ["small", "medium", "large"],
      density: ["comfortable", "compact"],
    },
    purpose: {
      "variant:contained": "Highest emphasis action, typically the canonical action in a local decision area.",
      "variant:outlined": "Medium emphasis action that still needs visible affordance.",
      "variant:text": "Low emphasis action in dense UI, toolbars, or secondary flows.",
      "color:primary": "Default forward action or main brand action.",
      "color:secondary": "Alternate branded action or supporting action.",
      "color:error": "Destructive, dangerous, or irreversible action.",
      "color:success": "Positive confirmation or completion action.",
      "color:warning": "Risky but not destructive action that needs caution.",
      "color:info": "Informational or assistive action.",
      "color:inherit": "Inherit surrounding text hierarchy while keeping MUI button affordance.",
      "color:inheritWhite": "White inherit treatment for dark or image-backed surfaces.",
      "size:small": "Compact lists, table rows, and narrow toolbars.",
      "size:medium": "Default forms, dialogs, and page sections.",
      "size:large": "High-visibility page actions.",
      "density:comfortable": "Default spacing for most product surfaces.",
      "density:compact": "Dense operational UI where horizontal space is constrained.",
    },
    invalidCombinations: [
      {
        axes: { color: "error", density: "compact", size: "small" },
        reason: "Destructive actions need enough visual weight to avoid accidental activation.",
      },
      {
        axes: { variant: "text", color: "warning" },
        reason: "Low-emphasis warning actions are easy to miss; use outlined when caution matters.",
      },
    ],
  },
  relationships: {
    optionalSibling: ["Icon", "Tooltip", "Spinner"],
    commonPartners: ["ButtonGroup", "Dialog", "FormField", "Toolbar"],
    triggers: ["form-submit", "dialog-open", "dialog-close", "menu-action", "navigation"],
    blocksWhen: [
      {
        when: "loading=true",
        effect: "Disables pointer and keyboard activation until the pending action resolves.",
      },
    ],
    exposesState: ["disabled", "loading", "hovered", "focused", "pressed"],
    role: "button",
    keyboardSupport: "Tab moves focus to the button. Enter and Space activate it when enabled.",
    screenReader: "Announces the accessible name, role, disabled state, and busy state when loading.",
  },
  tokens: {
    color: {
      "button-contained-primary-bg": "var(--button-contained-primary-bg)",
      "button-contained-primary-bg-hover": "var(--button-contained-primary-bg-hover)",
      "button-contained-primary-bg-pressed": "var(--button-contained-primary-bg-pressed)",
      "button-contained-primary-bg-disabled": "var(--button-contained-primary-bg-disabled)",
      "button-outlined-primary-border": "var(--button-outlined-primary-border)",
      "button-text-primary-fg": "var(--button-text-primary-fg)",
      "button-contained-error-bg": "var(--button-contained-error-bg)",
      "button-contained-inherit-bg": "var(--button-contained-inherit-bg)",
      "button-contained-inherit-white-fg": "var(--button-contained-inherit-white-fg)",
      "button-focus-ring": "var(--button-focus-ring)",
    },
    spacing: {
      "button-gap": "var(--button-gap)",
      "button-padding-x-sm": "var(--button-padding-x-sm)",
      "button-padding-x-md": "var(--button-padding-x-md)",
      "button-padding-x-lg": "var(--button-padding-x-lg)",
    },
    typography: {
      "button-font-family": "var(--button-font-family)",
      "button-font-weight": "var(--button-font-weight)",
    },
    border: {
      "button-radius": "var(--button-radius)",
      "button-primary-border": "var(--button-primary-border)",
    },
    motion: {
      "motion-duration-fast": "var(--motion-duration-fast)",
      "motion-ease-standard": "var(--motion-ease-standard)",
    },
  },
  aiHints: {
    priority: "high",
    keywords: ["mui button", "material ui", "action", "submit", "save", "continue", "cancel", "delete", "toolbar action"],
    selectionCriteria: {
      contained: "Use for the single canonical action in a section, form, or dialog.",
      outlined: "Use for alternate actions that should remain visible beside a contained action.",
      text: "Use for quiet actions in dense layouts, rows, and toolbars.",
      error: "Use only when the action deletes, removes, resets, or causes irreversible change.",
    },
    usage: {
      useCases: [
        "Submit a form",
        "Confirm or cancel a dialog",
        "Trigger a toolbar command",
        "Start a primary page workflow",
      ],
      commonPatterns: [
        {
          name: "Dialog actions",
          composition: "<Button variant=\"text\">Cancel</Button><Button variant=\"contained\" color=\"primary\">Save</Button>",
        },
        {
          name: "Destructive confirmation",
          composition: "<Button variant=\"outlined\">Cancel</Button><Button variant=\"contained\" color=\"error\">Delete</Button>",
        },
      ],
      antiPatterns: [
        {
          scenario: "Two variant='contained' color='primary' buttons in the same section",
          reason: "Flattens hierarchy because the user cannot tell which action is canonical.",
          alternative: "Use one contained primary button and make the other actions outlined or text.",
        },
        {
          scenario: "color='error' for non-destructive navigation",
          reason: "Teaches users that normal navigation has destructive risk.",
          alternative: "Use color='primary' for forward movement or color='secondary' for alternate navigation.",
        },
        {
          scenario: "Icon-only button without an accessible name",
          reason: "Screen reader users cannot identify the action.",
          alternative: "Provide visible text or an aria-label through the underlying button props.",
        },
      ],
    },
  },
} satisfies ComponentMeta;
