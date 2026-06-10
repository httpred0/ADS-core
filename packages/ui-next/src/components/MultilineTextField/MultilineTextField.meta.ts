import type { ComponentMeta } from "../../meta.types";

export const multilineTextFieldMeta = {
  component: {
    name: "MultilineTextField",
    category: "molecules",
    type: "input",
    description:
      "Multi-line text input sharing the same three-variant (outlined/filled/standard) structure as TextField. Supports flexible height, fixed rows, minRows (grows from minimum), and maxRows (scrolls after maximum).",
    path: "packages/ui-next/src/components/MultilineTextField/MultilineTextField.tsx",
    figma: { nodeId: "7551:51690" },
  },
  props: {
    variant: {
      type: '"outlined" | "filled" | "standard"',
      default: '"outlined"',
      description: "Visual variant — same as TextField.",
      values: ["outlined", "filled", "standard"],
    },
    size: {
      type: '"medium" | "small"',
      default: '"medium"',
      description: "medium = 56 px base. small = shorter base height.",
      values: ["medium", "small"],
    },
    state: {
      type: '"enabled" | "hovered" | "focused" | "error" | "disabled"',
      default: '"enabled"',
      description: "Explicit state for design exploration.",
    },
    label: {
      type: "string",
      default: '"Label"',
      description: "Floating label above the content area.",
    },
    value: {
      type: "string",
      description: "Current multi-line string value.",
    },
    placeholder: {
      type: "string",
      description: "Hint text when value is empty.",
    },
    helperText: {
      type: "string",
      description: "Support or validation text below the field.",
    },
    rowMode: {
      type: '"flexible" | "rows" | "minRows" | "maxRows"',
      default: '"flexible"',
      description: "Height behaviour: flexible = auto-grows; rows = fixed height; minRows = grows from minimum; maxRows = scrolls after maximum.",
      values: ["flexible", "rows", "minRows", "maxRows"],
    },
    rowCount: {
      type: "4 | 6 | 8",
      default: "4",
      description: "Number of rows used by the rows / minRows / maxRows modes.",
      values: [4, 6, 8],
    },
    onChange: {
      type: "(value: string) => void",
      description: "Called with the new string value on change.",
    },
  },
  variants: {
    axes: {
      variant: ["outlined", "filled", "standard"],
      rowMode: ["flexible", "rows", "minRows", "maxRows"],
      rowCount: [4, 6, 8],
      state: ["enabled", "hovered", "focused", "error", "disabled"],
    },
    purpose: {
      "rowMode:flexible": "Comments, short notes — grows naturally with content.",
      "rowMode:rows": "Fixed-height text areas — always exactly N rows tall.",
      "rowMode:minRows": "Grows from N rows; use for descriptions that can be long.",
      "rowMode:maxRows": "Capped at N rows; scrollable when content overflows.",
    },
  },
  relationships: {
    relatedTo: ["TextField"],
    note: "MultilineTextField shares TextField.tokens.css (.ui-text-field classes). The only difference is .ui-text-field--multiline and row-mode modifiers.",
    commonPartners: ["FormGroup", "FormHelperText"],
    role: "textbox (multiline)",
    keyboardSupport: "Tab focuses. Enter inserts newline. Shift+Tab moves focus out.",
  },
  tokens: {
    css: [
      "--color-primary-main (focus border / label color)",
      "--color-error-main (error state)",
      "--color-text-primary (value text)",
      "--color-text-secondary (label, placeholder, helper)",
      "--color-background-paper (label notch background in outlined)",
    ],
  },
  aiHints: {
    priority: "high",
    keywords: ["multiline", "textarea", "text area", "multi-line input", "description", "notes", "rows"],
    selectionCriteria: {
      default: "Use MultilineTextField when the value is expected to span more than one line.",
      vsSingleLine: "Use TextField for single-line entries (name, email, URL).",
    },
    usage: {
      useCases: [
        "Comment / message composition",
        "Bio or description fields in profile forms",
        "Code snippet or notes input",
        "Ticket / issue description",
      ],
      commonPatterns: [
        {
          name: "Fixed 4-row outlined",
          composition: '<MultilineTextField label="Description" rowMode="rows" rowCount={4} />',
        },
        {
          name: "Grows from 4 rows",
          composition: '<MultilineTextField label="Notes" rowMode="minRows" rowCount={4} />',
        },
        {
          name: "Scrolls after 6 rows",
          composition: '<MultilineTextField label="Bio" rowMode="maxRows" rowCount={6} />',
        },
        {
          name: "Error state",
          composition: '<MultilineTextField label="Description" state="error" helperText="Required field" />',
        },
      ],
      antiPatterns: [
        {
          scenario: "MultilineTextField for single-line entry",
          reason: "Extra height wastes space and users expect single-line behavior.",
          alternative: "Use TextField.",
        },
        {
          scenario: "No rowMode with long content",
          reason: "Flexible mode with no cap can grow infinitely, pushing page content.",
          alternative: "Use maxRows to cap growth.",
        },
      ],
    },
  },
} satisfies ComponentMeta;
