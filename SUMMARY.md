# Agentic Design System — Complete Reference

---

## What we built and why

This is not a component library you publish or install. It is a **design system toolkit that
makes Claude significantly better at building UI** — faster, more accurate, and visually verified
before you see it.

The core problem it solves: Claude knows MUI from training data, but training data is generic,
slightly outdated, and has no knowledge of your client's brand. Without this system, Claude
guesses component names, guesses prop values, and delivers code you have to run to see if it
looks right. With this system, Claude searches a live spec, reads the exact props, writes code
against the client's real visual, renders a screenshot, and verifies before delivering.

---

## How the full loop works

```
You describe what to build
    ↓
Claude calls search_components / get_component
    → reads variants, states, props, whenToUse, neverUseFor from components.json
    ↓
Claude writes JSX
    → follows the client's theme rules from client-theme.json
    ↓
Claude calls render_code(jsx)
    → MCP server transpiles JSX with esbuild (2ms)
    → builds URL: localhost:4173/?mode=sandbox&code=<base64>
    → Playwright opens the URL
    → Explorer decodes + runs code with all MUI components pre-loaded
    → All components render in the client's theme (ThemeProvider)
    → Playwright screenshots the canvas
    → base64 image returned to Claude
    ↓
Claude sees the visual
    → if something is wrong, adjusts and renders again
    → if correct, delivers the final code
    ↓
You receive code that has already been visually verified
```

The key is the **render loop**. Claude is not guessing what it looks like. It sees it.

---

## What's in the box

### Files

| File | What it does |
|---|---|
| `packages/ui-next/mui-explorer/src/App.jsx` | 135 MUI components with interactive controls and sandbox renderer |
| `packages/ui-next/mui-explorer/src/client-theme.json` | Active client brand tokens — the only file that changes per client |
| `packages/ui-next/agent/components.json` | 121 component specs: variants, states, props, examples, whenToUse |
| `packages/ui-next/agent/AGENT_GUIDE.md` | Decision trees for component selection |
| `packages/ui-next/agent/mcp-server/index.js` | MCP server — 9 tools |
| `CLAUDE.md` | Always-on instructions — Claude reads this every session |
| `.claude/commands/new-client.md` | `/new-client` slash command |
| `.claude/commands/build-ui.md` | `/build-ui` slash command |
| `.mcp.json` | Registers the MCP server with Claude Code |

### The 9 MCP tools

| Tool | Purpose |
|---|---|
| `list_components` | Browse by category |
| `get_component` | Full spec for one component |
| `search_components` | Find by use-case keyword |
| `render_component` | Screenshot a known component with explorer controls |
| `render_code` | Screenshot arbitrary JSX — no imports needed |
| `get_theme` | Read active client theme |
| `set_theme` | Update theme + auto-rebuild explorer |
| `add_component` | Add custom/proprietary component to spec |
| `update_component` | Patch existing component spec |

---

## Adapting to a client

### What client-theme.json handles (automated)

```json
{
  "palette":    { "primary", "secondary", "error", "warning", "info", "success", "background", "paper" },
  "typography": { "fontFamily", "fontUrl", "buttonTransform", "headingWeight" },
  "shape":      { "borderRadius" },
  "overrides":  { "buttonElevation", "cardVariant", "inputVariant" },
  "brand":      { "ctaLabels", "avoidPatterns", "notes" }
}
```

Use `set_theme(...)` and the explorer rebuilds. All screenshots use the new visual.

### What client-theme.json does NOT handle (needs manual work)

These are cases where Figma designs differ from MUI defaults in ways that go beyond basic tokens:

**Typography scale**
- Custom line heights, letter spacing, font sizes per heading level
- Multiple font weights used across the system
- Responsive typography

**Component-level overrides**
- Custom hover/focus/active states (e.g. button that changes background on hover to a specific hex)
- Custom disabled styling (e.g. client wants disabled to be grey-200 instead of MUI's default)
- Custom input underline/border behavior
- Icon sizes tied to button sizes

**Extended color palette**
- Client-specific semantic colors beyond primary/secondary (e.g. "brandGold", "surfaceVariant")
- Surface tiers (surface, surface-1, surface-2)
- Custom text colors beyond primary/secondary/disabled

**Shadow system**
- MUI has a 25-level shadow scale; clients often want 2-3 custom shadows
- Card shadows, dropdown shadows, modal shadows are often brand-specific

**Custom variants**
- Clients sometimes want a "ghost" button (transparent with border) or a "brand" chip
- These require MUI's `addVariant` API

**For all of the above**: you extend the `buildMuiTheme()` function in `App.jsx` and the
`createTheme()` call directly. Add raw MUI theme config beyond what client-theme.json exposes.

---

## Getting components to match Figma exactly

### What needs manual work

Even with the theme set correctly, some components will not match Figma pixel-for-pixel
because Figma designs often deviate from MUI's structure in small ways:

1. **Spacing inside components** — Figma button padding may differ from MUI's default
2. **Icon sizes** — Figma may use 20px icons where MUI defaults to 24px
3. **Border widths** — Figma outlines are often 1.5px; MUI uses 1px or 2px
4. **Corner radius per component** — Figma may have 8px for buttons but 4px for inputs
5. **Typography pairing** — a specific font-size/weight/line-height combo inside a Card
6. **Color on hover/focus** — Figma overlay colors may not match MUI's ripple/hover logic

### The manual process (without Figma MCP)

1. Open the Figma file side-by-side with the explorer
2. For each component that doesn't match, inspect the Figma values
3. Add `styleOverrides` to `buildMuiTheme()` in App.jsx:

```js
components: {
  MuiButton: {
    styleOverrides: {
      root: {
        padding: "10px 24px",      // matches Figma's button padding
        borderRadius: 8,           // matches Figma button radius
      },
      sizeSmall: { padding: "6px 16px" },
    },
    defaultProps: { disableElevation: true },
  },
  MuiOutlinedInput: {
    styleOverrides: {
      notchedOutline: { borderWidth: 1.5 },  // matches Figma's 1.5px borders
    },
  },
  MuiChip: {
    styleOverrides: {
      root: { borderRadius: 6 },   // Figma chips are less round than buttons
    },
  },
}
```

4. Rebuild the explorer: `npx vite build packages/ui-next/mui-explorer`
5. Use `render_component` to screenshot and compare against Figma

Repeat until the explorer previews are indistinguishable from the Figma components.
**This is the most important manual step** — once done, every AI-generated component
will match the Figma design automatically.

### Using Figma MCP to accelerate this (automated)

Figma has an official MCP server (available in Dev Mode). When connected to Claude Code,
it exposes the Figma file as queryable data. You can use it to extract values directly
instead of inspecting by hand.

**Connecting Figma MCP:**
Add to your Claude Code MCP settings (or `.mcp.json`):
```json
{
  "mcpServers": {
    "figma": {
      "command": "npx",
      "args": ["-y", "figma-developer-mcp", "--figma-api-key", "<YOUR_KEY>"]
    }
  }
}
```

**What you can do with it:**

*Extract design tokens automatically:*
Ask Claude: "Read the color styles from this Figma file and call set_theme with the values."
Claude uses the Figma MCP to read the file's color variables, maps them to MUI palette tokens,
and calls set_theme — no manual copy-pasting of hex codes.

*Match component spacing:*
Ask Claude: "Inspect the Button component in Figma and update the MUI styleOverrides to match
its padding, border radius, and font size."
Claude reads the Figma node, extracts the values, and writes the correct theme override.

*Sync component specs:*
Ask Claude: "Read the variants of the Card component in Figma and update_component('Card')
with the correct variants and examples matching the Figma structure."
Claude calls Figma MCP to read the component's variants, then calls update_component to keep
the design system spec in sync with Figma.

*Catch drift:*
Ask Claude: "Compare the Button as rendered in the explorer against the Figma Button component
and list any differences."
Claude uses render_component to screenshot the explorer, reads the Figma node for the Button,
and reports discrepancies — a Figma-to-code audit.

---

## Design tokens

### The current state

`client-theme.json` covers the **surface layer** of tokens — the values a designer would
set in a brand guide. These map directly to MUI's top-level theme object.

The explorer has a **Design Tokens page** (click "Design Tokens" in the sidebar) that shows
the full MUI token system: color palette, typography scale, spacing, shadows, z-index, and
breakpoints. This is useful for understanding what MUI tokens exist and how they map.

### Token layers

Proper design token systems have 3 layers:

```
Primitive tokens    →  Raw values
  #1B4FD8              (blue-600)

Semantic tokens     →  Meaning
  color.action.primary = blue-600
  color.feedback.error = red-500

Component tokens    →  Usage
  button.background.default = color.action.primary
  button.background.hover   = blue-700
```

client-theme.json handles **semantic tokens** (primary, error, etc.).
**Primitive** and **component** tokens need manual theme extension.

### What to do for a token-precise client

1. **Get the token export from Figma**
   Use Figma Variables (the native token system) or a plugin like Tokens Studio.
   Export as JSON. You'll get something like:
   ```json
   { "color": { "brand": { "500": "#1B4FD8", "600": "#1740C8" } },
     "spacing": { "xs": 4, "sm": 8, "md": 16, "lg": 24 } }
   ```

2. **Map to MUI with Claude**
   Give Claude the token JSON and ask:
   "Map these design tokens to a MUI createTheme() call. Use the brand.500 as primary.main,
   brand.600 as primary.dark, etc."

3. **Write to buildMuiTheme()**
   The result extends the existing buildMuiTheme() function with the full token map.
   Check into git — this becomes the client's theme file.

4. **For Figma MCP:**
   Ask Claude: "Read all color variables from this Figma file and generate a complete
   MUI createTheme() palette section." Claude reads the variables, maps them, writes the
   theme — the whole token pipeline in one conversation.

### What the Design Tokens page in the explorer shows

The Design Tokens page visualizes the **current active theme's** resolved token values:
- Color palette (all semantic colors + their light/dark variants)
- Typography scale (all variants rendered)
- Spacing scale
- Shadow levels
- Border radius values

Use it to **verify** that the theme you've applied resolves to the values you expect.
After calling set_theme, open Design Tokens to confirm the palette looks right.

---

## Recommended workflow per client (complete picture)

### Week 1 — Setup (1–2 hours)

1. `git checkout -b client/<name>`
2. Get Figma access. Connect Figma MCP if available.
3. Run `/new-client` in Claude Code — Claude asks for brand info, calls set_theme
4. Open Design Tokens page — confirm palette looks right
5. For each core component (Button, TextField, Card, Chip, Alert):
   - Compare explorer render against Figma
   - Note any differences
   - Add styleOverrides to buildMuiTheme()
   - Rebuild and compare again
6. If using Figma MCP: ask Claude to audit each component automatically
7. Commit the theme file

### Ongoing — Building (every session)

1. Open client project in Claude Code (`.mcp.json` registered)
2. Claude reads CLAUDE.md, knows all 9 tools
3. Run `/build-ui` → describe what to build
4. Claude searches spec → writes JSX → renders → verifies → delivers
5. You paste into the client repo

### When Figma changes

Designer updates a component variant in Figma.
Ask Claude: "The designer updated the Card component in Figma — read it and call
update_component('Card') with the new variants and notes."
Claude reads the Figma node, diffs against the current spec, updates components.json.
The design system stays in sync with Figma.

---

## What is NOT automated (honest gaps)

| Gap | Why | Workaround |
|---|---|---|
| Deep styleOverrides | client-theme.json only covers top-level tokens | Manual buildMuiTheme() extension |
| Custom MUI variants | Requires addVariant API calls | Manual code in App.jsx theme |
| Figma token pipeline | Requires Figma MCP + token export | Manual mapping, or Figma MCP with Claude |
| Multi-brand / dark mode | client-theme.json is single-mode | Extend to support mode: "light"/"dark" |
| Animation / motion tokens | Not in client-theme.json | Manual transitions in styleOverrides |
| Component render in explorer | Some complex components need custom render code | Manual case in App.jsx switch |

---

## Quick reference

```bash
# Start the explorer
npm run explorer              # production build at :4173
npm run mui:explorer          # dev mode at :5173 (live reload)

# Build after theme/component changes
npx vite build packages/ui-next/mui-explorer

# Start a new client
# → run /new-client in Claude Code

# Build a component
# → run /build-ui in Claude Code

# Update theme manually
# → edit packages/ui-next/mui-explorer/src/client-theme.json
# → rebuild

# Add a custom component
# → ask Claude: "add_component({ name: ..., category: ..., description: ... })"
# → or ask Claude to read it from Figma and add it automatically
```
