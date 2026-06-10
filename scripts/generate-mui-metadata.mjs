import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const appPath = "packages/ui-next/mui-explorer/src/App.jsx";
const apiDir = "material-ui/docs/pages/material-ui/api";
const outPath = "packages/ui-next/src/mui.generated-meta.ts";

const groupDescriptions = {
  Inputs: "Controls values, choices, forms, and direct user input.",
  "Data display": "Displays lists, tables, type, icons, media, and compact values.",
  Feedback: "Communicates system responses, progress, blocking states, dialogs, and transient messages.",
  Surfaces: "Structures content and actions with Material surfaces.",
  Navigation: "Supports wayfinding, menus, tabs, paging, drawers, and step-based flows.",
  Layout: "Provides layout, spacing, responsive structure, and app composition primitives.",
  Utilities: "Provides behavior helpers, transitions, portals, baselines, and styling infrastructure.",
};

const typeByGroup = {
  Inputs: "input",
  "Data display": "display",
  Feedback: "interactive",
  Surfaces: "container",
  Navigation: "navigation",
  Layout: "container",
  Utilities: "interactive",
};

const categoryByGroup = {
  Inputs: "atoms",
  "Data display": "atoms",
  Feedback: "molecules",
  Surfaces: "molecules",
  Navigation: "molecules",
  Layout: "atoms",
  Utilities: "atoms",
};

const highPriority = new Set([
  "Button",
  "ButtonGroup",
  "Checkbox",
  "Fab",
  "IconButton",
  "Radio",
  "Select",
  "Slider",
  "Switch",
  "TextField",
  "Autocomplete",
  "Dialog",
  "Menu",
  "Tabs",
  "Card",
  "Table",
]);

const interactiveComponents = new Set([
  "Button",
  "ButtonBase",
  "ButtonGroup",
  "Fab",
  "IconButton",
  "ToggleButton",
  "ToggleButtonGroup",
  "Chip",
  "Accordion",
  "CardActionArea",
  "Dialog",
  "Modal",
  "Snackbar",
  "Backdrop",
  "ClickAwayListener",
  "DefaultPropsProvider",
  "Unstable_TrapFocus",
]);

const inputComponents = new Set([
  "Autocomplete",
  "Checkbox",
  "FilledInput",
  "FormControl",
  "FormControlLabel",
  "FormGroup",
  "FormHelperText",
  "FormLabel",
  "Input",
  "InputAdornment",
  "InputBase",
  "InputLabel",
  "NativeSelect",
  "OutlinedInput",
  "Radio",
  "RadioGroup",
  "Rating",
  "Select",
  "Slider",
  "Switch",
  "TextareaAutosize",
  "TextField",
]);

const manualApi = {
  DefaultPropsProvider: {
    name: "DefaultPropsProvider",
    props: {
      children: { type: { name: "node" } },
      value: { type: { name: "object" } },
    },
  },
  Unstable_TrapFocus: {
    name: "Unstable_TrapFocus",
    props: {
      children: { type: { name: "element" } },
      open: { type: { name: "bool" }, default: "false" },
      disableAutoFocus: { type: { name: "bool" }, default: "false" },
      disableEnforceFocus: { type: { name: "bool" }, default: "false" },
      disableRestoreFocus: { type: { name: "bool" }, default: "false" },
    },
  },
  useMediaQuery: {
    name: "useMediaQuery",
    props: {
      query: { type: { name: "string" } },
      defaultMatches: { type: { name: "bool" }, default: "false" },
      noSsr: { type: { name: "bool" }, default: "false" },
      matchMedia: { type: { name: "func" } },
    },
  },
};

function parseCatalog() {
  const app = readFileSync(appPath, "utf8");
  const block = app.match(/const catalog = \{([\s\S]*?)\n\};/)?.[1];
  if (!block) throw new Error("Could not find explorer catalog");

  const groups = [];
  const groupRegex = /(?:^|\n)\s*(?:"([^"]+)"|([A-Za-z]+)):\s*\[([\s\S]*?)\]/g;
  let match;
  while ((match = groupRegex.exec(block))) {
    const group = match[1] || match[2];
    const names = [...match[3].matchAll(/"([^"]+)"/g)].map((item) => item[1]);
    groups.push({ group, names });
  }

  return groups;
}

function kebab(name) {
  return name
    .replace(/^Unstable_/, "unstable-")
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/_/g, "-")
    .toLowerCase();
}

function stripHtml(value = "") {
  return String(value)
    .replace(/<br\s*\/?>/g, " | ")
    .replace(/&#124;&nbsp;/g, "| ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/<\/?[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function loadApi() {
  const byName = new Map();
  for (const file of readdirSync(apiDir).filter((name) => name.endsWith(".json"))) {
    const api = JSON.parse(readFileSync(join(apiDir, file), "utf8"));
    byName.set(api.name, api);
    byName.set(file.replace(/\.json$/, ""), api);
  }
  return byName;
}

function propType(prop = {}) {
  const type = prop.type || {};
  const description = stripHtml(type.description);
  if (description) return description.replace(/\s*\|\s*/g, " | ");
  return type.name || "unknown";
}

function parseDefault(value) {
  if (value === undefined) return undefined;
  const text = String(value).trim();
  if (text === "true") return true;
  if (text === "false") return false;
  if (text === "null") return null;
  if (/^-?\d+(\.\d+)?$/.test(text)) return Number(text);
  return text.replace(/^'|'$/g, "");
}

function enumValues(prop = {}) {
  const description = stripHtml(prop.type?.description);
  const values = [...description.matchAll(/'([^']+)'/g)].map((item) => item[1]).filter((item) => item !== "string");
  return [...new Set(values)];
}

function propDescription(component, propName, prop) {
  const values = enumValues(prop);
  if (values.length) return `MUI ${component} ${propName} prop. Supported documented values: ${values.join(", ")}.`;
  return `MUI ${component} ${propName} prop.`;
}

function buildProps(component, api) {
  const result = {};
  for (const [name, prop] of Object.entries(api.props || {})) {
    const def = {
      type: propType(prop),
      description: propDescription(component, name, prop),
    };
    const defaultValue = parseDefault(prop.default);
    if (defaultValue !== undefined) def.default = defaultValue;
    const values = enumValues(prop);
    if (values.length) def.values = values;
    result[name] = def;
  }
  return result;
}

function buildAxes(props, component) {
  const axes = {};
  for (const [name, prop] of Object.entries(props)) {
    if (prop.values?.length && ["variant", "color", "size", "orientation", "severity", "placement", "direction", "position", "animation"].includes(name)) {
      axes[name] = prop.values;
    }
  }

  if (props.disabled) axes.state = ["enabled", "disabled"];
  if (props.open) axes.open = ["open", "closed"];
  if (props.checked) axes.checked = ["checked", "unchecked"];
  if (props.selected) axes.selected = ["selected", "unselected"];
  if (props.loading) axes.loading = ["loading", "idle"];
  if (component === "Button") axes.variant = ["text", "outlined", "contained"];
  if (component === "Fab") axes.variant = ["circular", "extended"];
  if (component === "Skeleton") axes.variant = ["text", "circular", "rectangular", "rounded"];
  return axes;
}

function buildPurpose(axes, component) {
  const purpose = {};
  for (const [axis, values] of Object.entries(axes)) {
    for (const value of values) {
      purpose[`${axis}:${value}`] = `${component} ${axis}=${value} variant/state from MUI metadata.`;
    }
  }
  return purpose;
}

function relationshipFor(group, component, props) {
  const commonPartners = {
    Inputs: ["FormControl", "FormHelperText", "FormLabel"],
    "Data display": ["Tooltip", "Typography", "Stack"],
    Feedback: ["Button", "DialogActions", "Snackbar"],
    Surfaces: ["CardContent", "CardActions", "Typography"],
    Navigation: ["IconButton", "ListItemIcon", "Typography"],
    Layout: ["Box", "Stack", "Container"],
    Utilities: ["Box", "Paper"],
  }[group] || [];

  const triggers = typeByGroup[group] === "input" ? ["change", "focus", "blur"] : typeByGroup[group] === "navigation" ? ["navigate", "select"] : ["render"];
  const exposesState = ["disabled", "open", "checked", "selected", "loading"].filter((key) => props[key]);

  return {
    commonPartners,
    triggers,
    exposesState,
    role: roleFor(component, group),
    keyboardSupport: keyboardFor(component, group),
    screenReader: screenReaderFor(component, group),
  };
}

function roleFor(component, group) {
  if (component.includes("Button") || component === "Fab") return "button";
  if (component.includes("TextField") || component.endsWith("Input") || component === "TextareaAutosize") return "textbox";
  if (component.includes("Select") || component === "Autocomplete") return "combobox";
  if (component === "Checkbox") return "checkbox";
  if (component === "Radio" || component === "RadioGroup") return "radio/radiogroup";
  if (component === "Switch") return "switch";
  if (component === "Slider") return "slider";
  if (component.includes("Tab")) return "tab/tablist";
  if (component.includes("Table")) return "table";
  if (component.includes("Dialog") || component === "Modal") return "dialog";
  if (group === "Navigation") return "navigation";
  return "generic";
}

function keyboardFor(component, group) {
  if (component.includes("Button") || component === "Fab") return "Tab focuses; Enter and Space activate when enabled.";
  if (component.includes("TextField") || component.endsWith("Input")) return "Tab focuses; typing edits the value; Escape behavior belongs to the host app.";
  if (["Checkbox", "Switch", "Radio"].includes(component)) return "Tab focuses; Space toggles or selects.";
  if (component.includes("Menu")) return "Arrow keys move between menu items; Enter selects; Escape closes.";
  if (component.includes("Tab")) return "Arrow keys move between tabs; Enter or Space selects depending on activation mode.";
  if (component.includes("Dialog") || component === "Modal") return "Focus moves into the overlay and should return to the opener when closed.";
  if (group === "Navigation") return "Tab and arrow-key behavior follows the underlying MUI component.";
  return "Keyboard behavior follows MUI defaults for this component.";
}

function screenReaderFor(component, group) {
  if (group === "Inputs") return `${component} must expose a stable accessible label and announce disabled, error, checked, selected, or value state when applicable.`;
  if (group === "Feedback") return `${component} should announce status, alert, progress, or dialog semantics according to its MUI role.`;
  if (group === "Navigation") return `${component} should expose destination/selection text and current state where applicable.`;
  return `${component} should expose meaningful text, role, and state through MUI's built-in accessibility behavior.`;
}

function tokensFor(component, group) {
  return {
    color: {
      "mui-palette-primary": "theme.palette.primary",
      "mui-palette-secondary": "theme.palette.secondary",
      "mui-palette-error": "theme.palette.error",
      "mui-text-primary": "theme.palette.text.primary",
    },
    spacing: {
      "mui-spacing": "theme.spacing",
    },
    typography: {
      "mui-typography": "theme.typography",
    },
    border: {
      "mui-shape-border-radius": "theme.shape.borderRadius",
    },
    elevation: group === "Surfaces" ? { "mui-shadows": "theme.shadows" } : {},
  };
}

function usageFor(component, group) {
  const composition = component === "useMediaQuery"
    ? `const matches = useMediaQuery(theme.breakpoints.up("sm"));`
    : `<${component} />`;

  return {
    useCases: [
      `Use ${component} when a Material UI ${component} best matches the requested ${group.toLowerCase()} pattern.`,
      groupDescriptions[group],
    ],
    commonPatterns: [
      {
        name: "Default MUI import",
        composition,
      },
    ],
    antiPatterns: [
      {
        scenario: `Recreating ${component} with custom divs or ad hoc CSS.`,
        reason: "Bypasses MUI behavior, accessibility, theme integration, and variant semantics.",
        alternative: `Use the exported MUI ${component} component and configure it through documented props.`,
      },
    ],
  };
}

function componentType(component, group) {
  if (interactiveComponents.has(component)) return "interactive";
  if (inputComponents.has(component)) return "input";
  return typeByGroup[group];
}

function buildMeta(component, group, api) {
  const props = buildProps(component, api);
  const axes = buildAxes(props, component);
  const purpose = buildPurpose(axes, component);
  return {
    component: {
      name: component,
      category: categoryByGroup[group],
      type: componentType(component, group),
      description: `${component} from MUI Material. ${groupDescriptions[group]}`,
      path: `@mui/material/${component}`,
      figma: { nodeId: null },
    },
    props,
    variants: {
      axes,
      purpose,
    },
    relationships: relationshipFor(group, component, props),
    tokens: tokensFor(component, group),
    aiHints: {
      priority: highPriority.has(component) ? "high" : group === "Utilities" ? "low" : "medium",
      keywords: [
        "mui",
        "material ui",
        component,
        group.toLowerCase(),
        kebab(component),
      ],
      selectionCriteria: {
        default: `Choose ${component} for ${group.toLowerCase()} UI when the requested behavior matches MUI ${component}.`,
        avoidCustom: `Prefer ${component} over custom markup when its documented props cover the requirement.`,
      },
      usage: usageFor(component, group),
    },
  };
}

function toTs(value) {
  return JSON.stringify(value, null, 2)
    .replace(/"category": "([^"]+)"/g, '"category": "$1"')
    .replace(/"type": "([^"]+)"/g, '"type": "$1"')
    .replace(/"priority": "([^"]+)"/g, '"priority": "$1"');
}

const apiByName = loadApi();
const groups = parseCatalog();
const allMetadata = {};

for (const { group, names } of groups) {
  for (const component of names) {
    const api = apiByName.get(component) || apiByName.get(kebab(component)) || manualApi[component];
    if (!api) throw new Error(`Missing API metadata for ${component}`);
    allMetadata[component] = buildMeta(component, group, api);
  }
}

mkdirSync(join(outPath, ".."), { recursive: true });
writeFileSync(
  outPath,
  `import type { ComponentMeta } from "./meta.types";\n\n` +
    `// Generated by scripts/generate-mui-metadata.mjs from the local MUI API docs clone.\n` +
    `// Do not edit individual entries by hand; update the generator or source docs instead.\n\n` +
    `export const muiComponentMetadata = ${toTs(allMetadata)} satisfies Record<string, ComponentMeta>;\n\n` +
    `export const muiComponentMetadataList = Object.values(muiComponentMetadata);\n` +
    `export type MuiComponentName = keyof typeof muiComponentMetadata;\n`,
);

console.log(`Generated ${Object.keys(allMetadata).length} MUI component metadata entries at ${outPath}`);
