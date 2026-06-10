import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const paths = {
  core: join(root, "packages/ui-next/src/tokens/core.css"),
  typography: join(root, "packages/ui-next/src/tokens/typography.css"),
  light: join(root, "packages/ui-next/src/tokens/themes/light.css"),
  dark: join(root, "packages/ui-next/src/tokens/themes/dark.css"),
  components: join(root, "packages/ui-next/src/tokens/component-tokens.css"),
};

function read(path) {
  return readFileSync(path, "utf8");
}

function parseVars(css) {
  const vars = {};
  const re = /--([a-zA-Z0-9-]+):\s*([^;]+);/g;
  let match;
  while ((match = re.exec(css))) {
    vars[match[1]] = match[2].trim();
  }
  return vars;
}

function parseMobileVars(css) {
  const mobile = css.match(/@media\s*\(max-width:\s*599px\)\s*\{[\s\S]*?:root\s*\{([\s\S]*?)\n\s*\}\s*\}/);
  return mobile ? parseVars(mobile[1]) : {};
}

function resolveValue(value, dictionaries, depth = 0) {
  if (!value || depth > 8) return value;
  return value.replace(/var\(--([^)]+)\)/g, (_, name) => {
    for (const dictionary of dictionaries) {
      if (dictionary[name]) {
        return resolveValue(dictionary[name], dictionaries, depth + 1);
      }
    }
    return `var(--${name})`;
  });
}

function words(value) {
  return value
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function sortByStep(a, b) {
  const order = ["50", "100", "200", "300", "400", "500", "600", "700", "800", "900", "a100", "a200", "a400", "a700"];
  return order.indexOf(a.step) - order.indexOf(b.step);
}

function paletteUsage(family, step) {
  const base = {
    grey: "Neutral UI surfaces, disabled states, borders, and text support.",
    "blue-grey": "Cool neutrals for structural surfaces and secondary UI.",
    blue: "Primary MUI action color and informational accents.",
    "light-blue": "Light informational accents and selected surfaces.",
    cyan: "Informational accents and bright supporting states.",
    teal: "Calm secondary accents and success-adjacent UI.",
    green: "Success, positive states, and confirmed actions.",
    "light-green": "Soft success and positive highlight surfaces.",
    lime: "High-visibility accent use, sparingly.",
    yellow: "Caution highlights and attention surfaces.",
    amber: "Warning accents and attention states.",
    orange: "Warning and energetic accent states.",
    "deep-orange": "Strong warning, destructive-adjacent emphasis, and heat accents.",
    red: "Error, destructive actions, and urgent states.",
    pink: "Expressive secondary accents.",
    purple: "Secondary brand accents and expressive highlights.",
    "deep-purple": "Deep secondary accents and emphasis.",
    indigo: "Structured brand accent and selected navigation states.",
  };
  if (step.startsWith("a")) return `${base[family] ?? "Accent palette color."} Accent step for high-emphasis UI.`;
  if (Number(step) <= 200) return `${base[family] ?? "Palette color."} Use this light step for backgrounds and subtle fills.`;
  if (Number(step) >= 700) return `${base[family] ?? "Palette color."} Use this dark step for emphasis and contrast.`;
  return `${base[family] ?? "Palette color."} Mid step for icons, fills, and interactive accents.`;
}

function semanticUsage(name) {
  if (name.includes("background-default")) return "Default app background.";
  if (name.includes("background-paper")) return "Raised surfaces, cards, menus, and dialogs.";
  if (name.includes("divider")) return "Hairline dividers and low-emphasis borders.";
  if (name.includes("text-primary")) return "Primary body text and main labels.";
  if (name.includes("text-secondary")) return "Secondary text, helper copy, and muted labels.";
  if (name.includes("text-disabled")) return "Disabled text and inactive labels.";
  if (name.includes("contrast-text")) return "Readable foreground on the matching color.";
  if (name.includes("main")) return "Default color for this semantic role.";
  if (name.includes("light")) return "Subtle fills, lower-emphasis color, or light theme contrast.";
  if (name.includes("dark")) return "Pressed, active, or high-emphasis color.";
  if (name.includes("hover")) return "Hover state overlay.";
  if (name.includes("selected")) return "Selected state overlay.";
  if (name.includes("focus-visible")) return "Keyboard focus indicator.";
  if (name.includes("focus")) return "Focus state overlay.";
  if (name.includes("disabled-background")) return "Disabled component background.";
  if (name.includes("disabled")) return "Disabled foreground or icon state.";
  if (name.includes("outlined-border")) return "Outline border for outlined variants.";
  if (name.includes("active")) return "Active icon or action foreground.";
  return "Semantic color consumed by Material UI components.";
}

function componentUsage(name) {
  if (name.includes("height")) return "Fixed component height.";
  if (name.includes("padding")) return "Internal component spacing.";
  if (name.includes("radius")) return "Component corner shape.";
  if (name.includes("gap")) return "Internal gap between content and icons.";
  if (name.includes("font")) return "Component typography.";
  if (name.includes("border")) return "Component border styling.";
  if (name.includes("hover")) return "Hover state styling.";
  if (name.includes("pressed")) return "Pressed or active state styling.";
  if (name.includes("disabled")) return "Disabled state styling.";
  if (name.includes("focus")) return "Focus state styling.";
  if (name.includes("shadow")) return "Overlay or surface shadow.";
  if (name.includes("motion-duration")) return "Animation duration token.";
  if (name.includes("motion-ease")) return "Animation easing token.";
  if (name.includes("elevation")) return "Surface elevation shadow.";
  return "Component-scoped implementation token.";
}

function typographyUsage(name) {
  if (name === "h1") return "Largest display heading for major page titles.";
  if (name === "h2") return "High-emphasis page and section title.";
  if (name === "h3") return "Large section title.";
  if (name === "h4") return "Medium section title and dense page heading.";
  if (name === "h5") return "Card, panel, and compact section heading.";
  if (name === "h6") return "Small section heading and toolbar title.";
  if (name.startsWith("subtitle")) return "Supporting titles and emphasized labels.";
  if (name.startsWith("body")) return "Primary reading text and UI copy.";
  if (name.startsWith("button")) return "Button labels and compact command text.";
  if (name === "caption") return "Metadata, helper text, and secondary details.";
  if (name === "overline") return "Small uppercase category labels.";
  if (name === "table-header") return "Dense table headers.";
  return "Typography style.";
}

const coreCss = read(paths.core);
const typographyCss = read(paths.typography);
const lightCss = read(paths.light);
const darkCss = read(paths.dark);
const componentCss = read(paths.components);

const core = parseVars(coreCss);
const typography = parseVars(typographyCss);
const mobileTypography = parseMobileVars(typographyCss);
const light = parseVars(lightCss);
const dark = parseVars(darkCss);
const components = parseVars(componentCss);
const dictionaries = [components, light, core, typography];

const primitiveColors = Object.entries(core)
  .map(([name, value]) => {
    const match = name.match(/^color-(.+)-([a-z0-9]+)$/);
    if (!match) return null;
    return {
      name,
      value,
      family: match[1],
      step: match[2],
      usage: paletteUsage(match[1], match[2]),
    };
  })
  .filter(Boolean)
  .sort((a, b) => a.family.localeCompare(b.family) || sortByStep(a, b));

function semanticTokens(source, mode) {
  return Object.entries(source)
    .filter(([name]) => name.startsWith("color-") && !name.startsWith("component-"))
    .map(([name, value]) => {
      const group = name.replace(/^color-/, "").split("-")[0];
      return { name, value, group, mode, usage: semanticUsage(name) };
    });
}

function themeComponentColors(source, mode) {
  return Object.entries(source)
    .filter(([name]) => name.startsWith("component-") || name.startsWith("native-"))
    .map(([name, value]) => {
      const normalized = name.replace(/^component-components-/, "");
      const component = normalized.split("-")[0] ?? "component";
      return { name, value, component, mode, usage: "Theme-level component color token." };
    });
}

const typeVariants = [
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "subtitle1",
  "subtitle2",
  "body1",
  "body2",
  "button-large",
  "button-medium",
  "button-small",
  "caption",
  "overline",
  "table-header",
];

const typographyTokens = typeVariants.map((name) => {
  const desktopSize = resolveValue(typography[`typography-${name}-font-size`] ?? typography[`font-size-${name}`], [typography, core]);
  const mobileVars = { ...typography, ...mobileTypography };
  const mobileSize = resolveValue(mobileVars[`typography-${name}-font-size`] ?? mobileVars[`font-size-${name}`], [mobileVars, core]);
  return {
    name,
    usage: typographyUsage(name),
    desktop: {
      family: resolveValue(typography[`typography-${name}-font-family`] ?? "var(--font-family-base)", [typography, core]),
      size: desktopSize,
      weight: resolveValue(typography[`typography-${name}-font-weight`], [typography, core]),
      lineHeight: resolveValue(typography[`typography-${name}-line-height`], [typography, core]),
      letterSpacing: resolveValue(typography[`typography-${name}-letter-spacing`] ?? "0", [typography, core]),
    },
    mobile: {
      family: resolveValue(mobileVars[`typography-${name}-font-family`] ?? "var(--font-family-base)", [mobileVars, core]),
      size: mobileSize,
      weight: resolveValue(mobileVars[`typography-${name}-font-weight`], [mobileVars, core]),
      lineHeight: resolveValue(mobileVars[`typography-${name}-line-height`], [mobileVars, core]),
      letterSpacing: resolveValue(mobileVars[`typography-${name}-letter-spacing`] ?? "0", [mobileVars, core]),
    },
  };
});

function scaleTokens(prefix, usage) {
  return Object.entries(core)
    .filter(([name]) => name.startsWith(prefix))
    .map(([name, value]) => ({ name, value, usage: usage(name, value) }));
}

const spacing = scaleTokens("space-", (name) => `Spacing step ${name.replace("space-", "")} for layout gaps and component padding.`);
const radius = scaleTokens("radius-", (name) => `Corner radius token for ${name === "radius-base" ? "default Material UI shape" : "rounded surfaces and controls"}.`);
const breakpoints = scaleTokens("breakpoint-", (name) => `Responsive breakpoint for ${name.replace("breakpoint-", "").toUpperCase()} layouts.`);

const motion = Object.entries(components)
  .filter(([name]) => name.startsWith("motion-"))
  .map(([name, value]) => ({ name, value, usage: componentUsage(name) }));

const elevation = Object.entries(components)
  .filter(([name]) => name.startsWith("elevation-"))
  .map(([name, value]) => ({ name, value, usage: componentUsage(name) }));

const componentTokens = Object.entries(components)
  .filter(([name]) => !name.startsWith("motion-") && !name.startsWith("elevation-"))
  .map(([name, value]) => {
    const component = name.split("-")[0];
    return {
      name,
      component,
      value,
      resolvedValue: resolveValue(value, dictionaries),
      usage: componentUsage(name),
    };
  });

const data = {
  counts: {
    primitiveColors: primitiveColors.length,
    lightSemanticColors: semanticTokens(light, "light").length,
    darkSemanticColors: semanticTokens(dark, "dark").length,
    typography: typographyTokens.length,
    spacing: spacing.length,
    radius: radius.length,
    breakpoints: breakpoints.length,
    motion: motion.length,
    elevation: elevation.length,
    componentTokens: componentTokens.length,
  },
  primitiveColors,
  semanticColors: {
    light: semanticTokens(light, "light"),
    dark: semanticTokens(dark, "dark"),
  },
  themeComponentColors: {
    light: themeComponentColors(light, "light"),
    dark: themeComponentColors(dark, "dark"),
  },
  typography: typographyTokens,
  spacing,
  radius,
  breakpoints,
  motion,
  elevation,
  componentTokens,
};

const output = `// Generated by scripts/generate-token-explorer-data.mjs. Do not edit by hand.\nexport const tokenData = ${JSON.stringify(data, null, 2)};\n`;
writeFileSync(join(root, "packages/ui-next/mui-explorer/src/token-data.js"), output);
console.log(`Generated token explorer data: ${Object.values(data.counts).reduce((sum, count) => sum + count, 0)} token records`);
