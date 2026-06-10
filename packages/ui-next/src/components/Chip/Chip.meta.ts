import type { ComponentMeta } from "../../meta.types";

export const chipMeta = {
  component: {
    name: "Chip",
    category: "atoms",
    type: "interactive",
    description:
      "Compact elements representing an input, attribute, or action. Pill-shaped container with a text label and an optional cancel icon. Supports filled and outlined variants in all semantic colors, two sizes.",
    path: "packages/ui-next/src/components/Chip/Chip.tsx",
    figma: { nodeId: "6588-47683" },
  },
  props: {
    label: {
      type: "React.ReactNode",
      description: "The text or content shown inside the chip.",
    },
    size: {
      type: '"small" | "medium"',
      default: "medium",
      values: ["small", "medium"],
      description:
        "Small = 24px height (13px text, 16px delete icon) — used inside Autocomplete. Medium = 32px height (13px text, 24px delete icon) — standalone chip groups.",
    },
    color: {
      type: '"default" | "primary" | "secondary" | "error" | "success" | "warning" | "info"',
      default: "default",
      values: [
        "default",
        "primary",
        "secondary",
        "error",
        "success",
        "warning",
        "info",
      ],
      description:
        "Semantic palette role. 'default' uses rgba(0,0,0,0.08) gray. Colored variants use the main palette token as fill.",
    },
    variant: {
      type: '"filled" | "outlined"',
      default: "filled",
      values: ["filled", "outlined"],
      description:
        "Filled = solid background (default). Outlined = transparent background with border.",
    },
    disabled: {
      type: "boolean",
      default: false,
      description: "Renders at 38% opacity and removes interactivity.",
    },
    onDelete: {
      type: "() => void",
      description:
        "If provided, shows a cancel icon (CancelFilled, opacity 26%) at the chip's end. Clicking removes the chip.",
    },
    onClick: {
      type: "React.MouseEventHandler<HTMLDivElement>",
      description:
        "Makes the chip clickable (role='button', cursor pointer). Hover changes background.",
    },
    avatar: {
      type: "React.ReactNode",
      description:
        "Optional circular avatar/thumbnail shown before the label. 24px (medium) or 16px (small). Pass a string for initials, an <img> for a photo, or any SVG icon. Background defaults to #bdbdbd (Figma avatar fill).",
    },
  },
  variants: {
    axes: {
      size: ["small", "medium"],
      color: [
        "default",
        "primary",
        "secondary",
        "error",
        "success",
        "warning",
        "info",
      ],
      variant: ["filled", "outlined"],
    },
    purpose: {
      "variant:filled":
        "Default — solid background. Use for most chip scenarios.",
      "variant:outlined":
        "Lighter treatment — transparent background with border. Use on colored surfaces.",
      "size:small":
        "Inside text fields (Autocomplete), dense lists, compact tables.",
      "size:medium": "Standalone filter bars, tag lists, input groups.",
      "color:default":
        "Neutral selection. The standard for Autocomplete input chips.",
      "color:primary": "Active filter or selected category chip.",
    },
    invalidCombinations: [],
  },
  relationships: {
    optionalParent: ["Autocomplete"],
    commonPartners: ["Autocomplete", "TextField"],
    triggers: ["filter", "tag-selection", "multi-value-input"],
    exposesState: ["disabled"],
    role: "option (inside Autocomplete listbox), button (when onClick provided), presentation (static)",
    keyboardSupport:
      "When inside Autocomplete: Backspace removes last chip. Delete removes focused chip.",
    screenReader:
      "Label is announced. Cancel button has aria-label='Remove'. Chip role depends on context.",
  },
  tokens: {
    color: {
      "chip-bg": "var(--chip-bg) — per color+variant modifier",
      "chip-bg-hover": "var(--chip-bg-hover) — hover state background",
      "chip-label-color": "var(--chip-label-color) — text and delete icon color",
    },
    spacing: {
      "chip-icon-size":
        "var(--chip-icon-size) — delete icon size: 16px small, 24px medium",
    },
  },
  aiHints: {
    priority: "medium",
    keywords: [
      "chip",
      "tag",
      "badge",
      "pill",
      "label",
      "filter",
      "multi-select",
      "token",
      "removable",
      "input chip",
    ],
    selectionCriteria: {
      default:
        "Use for neutral tags or input values with no semantic meaning.",
      primary:
        "Use for selected/active filter chips or highlighted category tags.",
      "with onDelete":
        "Use when the chip represents a removable input value, e.g. inside Autocomplete.",
    },
    usage: {
      useCases: [
        "Multi-value input chips inside Autocomplete",
        "Filter bar with toggleable category chips",
        "Tag lists on data cards or content items",
        "User/team member token in a recipient field",
        "Status badges (read-only chips without onClick)",
      ],
      commonPatterns: [
        {
          name: "Autocomplete value chip",
          composition:
            '<Chip size="small" label="React" onDelete={() => removeTag("React")} />',
        },
        {
          name: "Toggleable filter chip",
          composition:
            '<Chip label="Active" color="primary" onClick={() => toggleFilter("active")} />',
        },
        {
          name: "Status tag (read-only)",
          composition: '<Chip label="Published" color="success" variant="outlined" />',
        },
      ],
      antiPatterns: [
        {
          scenario: "Chip used as a primary call-to-action button",
          reason:
            "Chips represent values or filters, not primary actions. They lack button affordance.",
          alternative: "Use Button for actions. Use Chip only for input tokens or filter toggles.",
        },
        {
          scenario: "Chip without visible label",
          reason: "Screen readers need a text label to announce the chip's meaning.",
          alternative: "Always provide a non-empty label prop or an aria-label.",
        },
      ],
    },
  },
} satisfies ComponentMeta;
