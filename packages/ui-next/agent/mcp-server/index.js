/**
 * MUI Design System — MCP Server
 *
 * Tools:
 *   list_components   — list all components (optionally by category)
 *   get_component     — full spec for one component
 *   search_components — keyword search across specs
 *   render_component  — screenshot a known component with given prop values
 *   render_code       — screenshot arbitrary JSX code (all MUI components in scope)
 *   get_theme         — read the current client theme configuration
 *   set_theme         — update client theme + rebuild explorer
 *   add_component     — add a custom component to the spec
 *   update_component  — patch an existing component spec
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { readFileSync, writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { chromium } from "playwright";
import { spawn, exec } from "child_process";
import { promisify } from "util";
import * as esbuild from "esbuild";

const execAsync = promisify(exec);

const __dirname = dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = join(__dirname, "../../../..");
const COMPONENTS_PATH = join(__dirname, "../components.json");
const THEME_PATH = join(__dirname, "../../mui-explorer/src/client-theme.json");
const EXPLORER_DIST = join(__dirname, "../../mui-explorer/dist");
const PREVIEW_PORT = 4173;
const PREVIEW_BASE = `http://localhost:${PREVIEW_PORT}`;
const IS_WIN = process.platform === "win32";

// ── Helpers ───────────────────────────────────────────────────────────────────
function loadComponents() {
  const raw = readFileSync(COMPONENTS_PATH, "utf8").replace(/^﻿/, "");
  const parsed = JSON.parse(raw);
  // Support both plain array and { components: [...] } envelope
  return Array.isArray(parsed) ? parsed : (parsed.components ?? []);
}

function saveComponents(list) {
  const raw = readFileSync(COMPONENTS_PATH, "utf8").replace(/^﻿/, "");
  const parsed = JSON.parse(raw);
  if (Array.isArray(parsed)) {
    writeFileSync(COMPONENTS_PATH, JSON.stringify(list, null, 2), "utf8");
  } else {
    writeFileSync(COMPONENTS_PATH, JSON.stringify({ ...parsed, components: list }, null, 2), "utf8");
  }
}

function loadTheme() {
  const raw = readFileSync(THEME_PATH, "utf8").replace(/^﻿/, "");
  return JSON.parse(raw);
}

function saveTheme(cfg) {
  writeFileSync(THEME_PATH, JSON.stringify(cfg, null, 2), "utf8");
}

async function rebuildExplorer() {
  const cmd = IS_WIN ? "npx.cmd" : "npx";
  await execAsync(
    `${cmd} vite build packages/ui-next/mui-explorer`,
    { cwd: PROJECT_ROOT, timeout: 60_000 }
  );
}

// ── Load component specs ──────────────────────────────────────────────────────
let components = loadComponents();

// ── Preview server management ─────────────────────────────────────────────────
let previewProc = null;

async function ensurePreview() {
  try {
    const r = await fetch(PREVIEW_BASE, { signal: AbortSignal.timeout(1000) });
    if (r.ok) return;
  } catch {}

  // Start vite preview serving the built dist
  const cmd = IS_WIN ? "npx.cmd" : "npx";
  previewProc = spawn(
    cmd,
    ["vite", "preview", "packages/ui-next/mui-explorer", "--port", String(PREVIEW_PORT)],
    { cwd: PROJECT_ROOT, stdio: "ignore", shell: false }
  );

  // Wait up to 10s for the server to be ready
  for (let i = 0; i < 20; i++) {
    await new Promise((r) => setTimeout(r, 500));
    try {
      const r = await fetch(PREVIEW_BASE, { signal: AbortSignal.timeout(800) });
      if (r.ok) return;
    } catch {}
  }
  throw new Error(
    `Explorer preview server did not start on port ${PREVIEW_PORT}. ` +
    `Run 'npm run explorer' in the project root to start it manually.`
  );
}

// ── Playwright browser (singleton) ────────────────────────────────────────────
let browser = null;
async function getBrowser() {
  if (!browser || !browser.isConnected()) {
    browser = await chromium.launch();
  }
  return browser;
}

async function screenshotUrl(url, selector) {
  await ensurePreview();
  const br = await getBrowser();
  const page = await br.newPage();
  try {
    await page.setViewportSize({ width: 960, height: 680 });
    await page.goto(url, { waitUntil: "networkidle", timeout: 15_000 });
    await page.waitForTimeout(500);
    const el = selector ? await page.$(selector) : null;
    return el
      ? await el.screenshot({ encoding: "base64" })
      : await page.screenshot({ encoding: "base64" });
  } finally {
    await page.close();
  }
}

// ── MCP Server ────────────────────────────────────────────────────────────────
const server = new McpServer({ name: "mui-design-system", version: "1.0.0" });

// ── Tool: list_components ─────────────────────────────────────────────────────
server.tool(
  "list_components",
  "List all MUI components in the design system. Optionally filter by category.",
  {
    category: z
      .string()
      .optional()
      .describe(
        "Category to filter: buttons, inputs, data-display, selection, feedback, navigation, surfaces, layout, utils"
      ),
  },
  async ({ category }) => {
    const list = (category
      ? components.filter((c) => c.category === category)
      : components
    ).map((c) => ({ name: c.name, category: c.category, description: c.description }));

    return { content: [{ type: "text", text: JSON.stringify(list, null, 2) }] };
  }
);

// ── Tool: get_component ───────────────────────────────────────────────────────
server.tool(
  "get_component",
  "Get the full spec for a MUI component: variants, states, key props, whenToUse, examples.",
  {
    name: z.string().describe("Component name, e.g. Button, TextField, Dialog"),
  },
  async ({ name }) => {
    const comp = components.find(
      (c) => c.name.toLowerCase() === name.toLowerCase()
    );
    if (!comp) {
      const similar = components
        .filter((c) => c.name.toLowerCase().includes(name.toLowerCase()))
        .map((c) => c.name);
      return {
        content: [
          {
            type: "text",
            text: `Component "${name}" not found. Similar: ${similar.join(", ") || "none"}`,
          },
        ],
      };
    }
    return { content: [{ type: "text", text: JSON.stringify(comp, null, 2) }] };
  }
);

// ── Tool: search_components ───────────────────────────────────────────────────
server.tool(
  "search_components",
  "Search MUI components by use-case keyword. Returns ranked matches.",
  {
    query: z
      .string()
      .describe(
        "Use-case keyword, e.g. 'dropdown', 'file upload', 'loading', 'error message', 'navigation'"
      ),
  },
  async ({ query }) => {
    const q = query.toLowerCase();
    const hits = components
      .map((c) => {
        let score = 0;
        if (c.name.toLowerCase().includes(q)) score += 10;
        if (c.description?.toLowerCase().includes(q)) score += 6;
        if (c.whenToUse?.toLowerCase().includes(q)) score += 4;
        if (c.neverUseFor?.toLowerCase().includes(q)) score -= 3;
        if (c.variants?.some?.((v) => typeof v === "string" && v.toLowerCase().includes(q)))
          score += 2;
        return { ...c, _score: score };
      })
      .filter((c) => c._score > 0)
      .sort((a, b) => b._score - a._score)
      .slice(0, 6)
      .map(({ name, category, description, whenToUse, neverUseFor, relatedComponents }) => ({
        name,
        category,
        description,
        whenToUse,
        neverUseFor,
        relatedComponents,
      }));

    return {
      content: [
        {
          type: "text",
          text: hits.length
            ? JSON.stringify(hits, null, 2)
            : `No components found matching "${query}"`,
        },
      ],
    };
  }
);

// ── Tool: render_component ────────────────────────────────────────────────────
server.tool(
  "render_component",
  [
    "Render a known MUI component from the design system explorer and return a screenshot.",
    "Pass control values exactly as they appear in the sidebar (case-sensitive option strings).",
    "Example: render_component('Button', { variant: 'Contained', color: 'Success', state: 'Disabled' })",
    "Use get_component first to learn which control values are available.",
  ].join(" "),
  {
    component: z.string().describe("Component name, e.g. Button"),
    props: z
      .record(z.string())
      .optional()
      .describe(
        "Control values matching the explorer sidebar. Keys and values are case-sensitive option strings, e.g. { variant: 'Contained', color: 'Success' }"
      ),
  },
  async ({ component, props = {} }) => {
    const params = new URLSearchParams({ component, ...props });
    const url = `${PREVIEW_BASE}/?${params}`;
    const data = await screenshotUrl(url, ".clean-preview-canvas");
    return { content: [{ type: "image", data, mimeType: "image/png" }] };
  }
);

// ── Tool: render_code ─────────────────────────────────────────────────────────
server.tool(
  "render_code",
  [
    "Render arbitrary JSX code using MUI components and return a screenshot.",
    "All MUI components are pre-imported — do NOT write import statements.",
    "Write a JSX expression, e.g. '<Button variant=\"contained\">Save</Button>'",
    "Or a multi-element fragment, e.g. '<Stack spacing={2}><Button>A</Button><Button>B</Button></Stack>'",
    "Icons available: Add, Archive, ArrowDropDown, Check, CheckCircle, Close, Delete, Edit, ErrorIcon, Favorite, Help, Home, Info, Mail, Notifications, Person, Save, Search, Settings, Share, Star, Warning",
  ].join(" "),
  {
    code: z.string().describe(
      "JSX expression to render. No imports needed. Example: '<Alert severity=\"success\">Saved!</Alert>'"
    ),
  },
  async ({ code }) => {
    // Detect if code is already a component definition or a bare expression
    const trimmed = code.trim();
    let wrapperCode;
    if (/^\s*(function\s+\w|const\s+\w.*=\s*(function|\().*=>)/m.test(trimmed)) {
      // Looks like a component definition — expect it exports/defines Preview
      wrapperCode = trimmed + "\nconst __Preview = typeof Preview !== 'undefined' ? Preview : () => null;";
    } else {
      // Bare JSX expression
      wrapperCode = `const __Preview = () => (\n${trimmed}\n);`;
    }

    // Transpile JSX → JS using esbuild
    let transformed;
    try {
      const result = await esbuild.transform(wrapperCode, {
        loader: "jsx",
        jsx: "transform",
        jsxFactory: "React.createElement",
        jsxFragment: "React.Fragment",
      });
      transformed = result.code;
    } catch (err) {
      return {
        content: [{ type: "text", text: `JSX transform error: ${err.message}` }],
      };
    }

    // Base64-encode and hand to the explorer sandbox
    const encoded = Buffer.from(transformed).toString("base64");
    const params = new URLSearchParams({ mode: "sandbox", code: encoded });
    const url = `${PREVIEW_BASE}/?${params}`;
    const data = await screenshotUrl(url, ".sandbox-canvas");
    return { content: [{ type: "image", data, mimeType: "image/png" }] };
  }
);

// ── Tool: get_theme ───────────────────────────────────────────────────────────
server.tool(
  "get_theme",
  "Read the current client theme configuration (colors, typography, shape, overrides, brand notes).",
  {},
  async () => {
    const cfg = loadTheme();
    const summary = [
      `Client: ${cfg.client || "Default"}`,
      `Primary: ${cfg.palette?.primary}`,
      `Secondary: ${cfg.palette?.secondary}`,
      `Font: ${cfg.typography?.fontFamily}`,
      `Border radius: ${cfg.shape?.borderRadius}px`,
      `Button transform: ${cfg.typography?.buttonTransform}`,
      `Button elevation: ${cfg.overrides?.buttonElevation !== false}`,
      `Card variant: ${cfg.overrides?.cardVariant}`,
      cfg.brand?.notes ? `Brand notes: ${cfg.brand.notes}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    return {
      content: [
        { type: "text", text: summary },
        { type: "text", text: "\n\nFull config:\n" + JSON.stringify(cfg, null, 2) },
      ],
    };
  }
);

// ── Tool: set_theme ───────────────────────────────────────────────────────────
server.tool(
  "set_theme",
  [
    "Update the client theme. Merges your changes into the existing config — only provide what you want to change.",
    "After updating, rebuilds the explorer so all screenshots reflect the new theme (~2s).",
    "Palette values are hex colors. borderRadius is a number (px). buttonTransform is 'uppercase' or 'none'.",
    "Example: set_theme({ client: 'Acme', palette: { primary: '#1B4FD8' }, typography: { fontFamily: '\"Inter\", sans-serif', buttonTransform: 'none' }, shape: { borderRadius: 8 } })",
  ].join(" "),
  {
    client:     z.string().optional().describe("Client or project name"),
    palette: z.object({
      primary:    z.string().optional(),
      secondary:  z.string().optional(),
      error:      z.string().optional(),
      warning:    z.string().optional(),
      info:       z.string().optional(),
      success:    z.string().optional(),
      background: z.string().optional(),
      paper:      z.string().optional(),
    }).optional(),
    typography: z.object({
      fontFamily:      z.string().optional(),
      fontUrl:         z.string().optional().describe("Google Fonts or CDN URL to inject"),
      buttonTransform: z.enum(["uppercase", "none", "capitalize", "lowercase"]).optional(),
      headingWeight:   z.number().optional(),
    }).optional(),
    shape: z.object({
      borderRadius: z.number().optional(),
    }).optional(),
    overrides: z.object({
      buttonElevation: z.boolean().optional(),
      cardVariant:     z.enum(["elevation", "outlined"]).optional(),
      inputVariant:    z.enum(["outlined", "filled", "standard"]).optional(),
    }).optional(),
    brand: z.object({
      ctaLabels:     z.array(z.string()).optional(),
      avoidPatterns: z.array(z.string()).optional(),
      notes:         z.string().optional(),
    }).optional(),
  },
  async (updates) => {
    const current = loadTheme();

    // Deep merge
    const next = {
      ...current,
      ...(updates.client    ? { client: updates.client }       : {}),
      palette:    { ...current.palette,    ...updates.palette    },
      typography: { ...current.typography, ...updates.typography },
      shape:      { ...current.shape,      ...updates.shape      },
      overrides:  { ...current.overrides,  ...updates.overrides  },
      brand:      { ...current.brand,      ...updates.brand      },
    };

    saveTheme(next);

    // Rebuild so screenshots reflect the new theme
    try {
      await rebuildExplorer();
    } catch (err) {
      return {
        content: [{
          type: "text",
          text: `Theme saved but rebuild failed: ${err.message}\nRun 'npx vite build packages/ui-next/mui-explorer' manually.`,
        }],
      };
    }

    const lines = [
      `✓ Theme updated for "${next.client}"`,
      `  Primary:       ${next.palette.primary}`,
      `  Secondary:     ${next.palette.secondary}`,
      `  Font:          ${next.typography.fontFamily}`,
      `  Border radius: ${next.shape.borderRadius}px`,
      `  Button caps:   ${next.typography.buttonTransform}`,
      `✓ Explorer rebuilt — screenshots now use new theme`,
    ];

    return { content: [{ type: "text", text: lines.join("\n") }] };
  }
);

// ── Tool: add_component ───────────────────────────────────────────────────────
server.tool(
  "add_component",
  [
    "Add a custom or client-specific component to the design system spec.",
    "Use this for proprietary components, compound patterns, or wrappers that extend MUI.",
    "The component will be available to search_components and get_component immediately.",
  ].join(" "),
  {
    name:               z.string().describe("PascalCase component name, e.g. DataTable, UserCard"),
    category:           z.string().describe("Category: inputs, data-display, feedback, navigation, surfaces, layout, utils, or a custom string"),
    description:        z.string().describe("What the component is and renders"),
    whenToUse:          z.string().optional(),
    neverUseFor:        z.string().optional(),
    variants:           z.array(z.string()).optional(),
    states:             z.array(z.string()).optional(),
    keyProps:           z.array(z.object({ name: z.string(), type: z.string(), description: z.string() })).optional(),
    examples:           z.array(z.string()).optional().describe("JSX string examples"),
    relatedComponents:  z.array(z.string()).optional(),
  },
  async (spec) => {
    components = loadComponents();

    const exists = components.find((c) => c.name.toLowerCase() === spec.name.toLowerCase());
    if (exists) {
      return {
        content: [{
          type: "text",
          text: `Component "${spec.name}" already exists. Use update_component to modify it.`,
        }],
      };
    }

    const entry = {
      name:              spec.name,
      category:          spec.category,
      description:       spec.description,
      whenToUse:         spec.whenToUse         ?? "",
      neverUseFor:       spec.neverUseFor        ?? "",
      variants:          spec.variants           ?? [],
      states:            spec.states             ?? [],
      keyProps:          spec.keyProps           ?? [],
      examples:          spec.examples           ?? [],
      relatedComponents: spec.relatedComponents  ?? [],
    };

    components.push(entry);
    saveComponents(components);

    return {
      content: [{
        type: "text",
        text: `✓ Added "${spec.name}" to components.json (${components.length} total)`,
      }],
    };
  }
);

// ── Tool: update_component ────────────────────────────────────────────────────
server.tool(
  "update_component",
  "Update fields on an existing component spec. Merges arrays (variants, states, examples) rather than replacing them unless replace_arrays is true.",
  {
    name:             z.string().describe("Name of the component to update"),
    replace_arrays:   z.boolean().optional().describe("If true, replace array fields instead of merging. Default false."),
    description:      z.string().optional(),
    whenToUse:        z.string().optional(),
    neverUseFor:      z.string().optional(),
    variants:         z.array(z.string()).optional(),
    states:           z.array(z.string()).optional(),
    keyProps:         z.array(z.object({ name: z.string(), type: z.string(), description: z.string() })).optional(),
    examples:         z.array(z.string()).optional(),
    relatedComponents: z.array(z.string()).optional(),
  },
  async ({ name, replace_arrays = false, ...updates }) => {
    components = loadComponents();

    const idx = components.findIndex((c) => c.name.toLowerCase() === name.toLowerCase());
    if (idx === -1) {
      const similar = components.filter((c) => c.name.toLowerCase().includes(name.toLowerCase())).map((c) => c.name);
      return {
        content: [{
          type: "text",
          text: `Component "${name}" not found. Similar: ${similar.join(", ") || "none"}`,
        }],
      };
    }

    const current = components[idx];
    const arrayFields = ["variants", "states", "keyProps", "examples", "relatedComponents"];

    const merged = { ...current };
    for (const [key, val] of Object.entries(updates)) {
      if (val === undefined) continue;
      if (arrayFields.includes(key) && Array.isArray(val) && !replace_arrays) {
        const existing = Array.isArray(current[key]) ? current[key] : [];
        // Merge by string value / name field (dedupe)
        const combined = [...existing];
        for (const item of val) {
          const id = typeof item === "string" ? item : item.name;
          const already = combined.some((c) => (typeof c === "string" ? c : c.name) === id);
          if (!already) combined.push(item);
        }
        merged[key] = combined;
      } else {
        merged[key] = val;
      }
    }

    components[idx] = merged;
    saveComponents(components);

    return {
      content: [{
        type: "text",
        text: `✓ Updated "${name}" in components.json`,
      }],
    };
  }
);

// ── Cleanup ───────────────────────────────────────────────────────────────────
process.on("exit", () => {
  if (previewProc) previewProc.kill();
  if (browser) browser.close().catch(() => {});
});
["SIGINT", "SIGTERM"].forEach((sig) =>
  process.on(sig, () => {
    if (previewProc) previewProc.kill();
    browser?.close().catch(() => {}).finally(() => process.exit(0));
  })
);

// ── Connect ───────────────────────────────────────────────────────────────────
const transport = new StdioServerTransport();
await server.connect(transport);
