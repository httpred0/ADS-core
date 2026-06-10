# MUI Agentic Design System

This is an AI-first design system toolkit built on MUI v9. It gives Claude the ability to
query component specs, render visual previews, and verify UI before delivering code.

---

## What this project is

| Layer | What it does |
|---|---|
| **Visual explorer** | 135 MUI components with interactive controls, live at `localhost:4173` |
| **`components.json`** | Machine-readable specs for every component (variants, states, props, examples) |
| **`client-theme.json`** | Active client's brand tokens — the only file that changes per client |
| **MCP server** | 9 tools that connect Claude to the explorer, specs, and theme |

---

## MCP Tools

### Query — always start here before picking a component

| Tool | When to use |
|---|---|
| `search_components(query)` | You know the use-case but not the component name. E.g. "dropdown", "loading spinner", "error message" |
| `get_component(name)` | You know the component. Returns variants, states, keyProps, whenToUse, neverUseFor, JSX examples |
| `list_components(category?)` | Browse everything in a category: inputs, data-display, feedback, navigation, surfaces, layout, utils |

### Render — always verify before delivering code

| Tool | When to use |
|---|---|
| `render_code(jsx)` | Render arbitrary JSX. No imports needed — all MUI components are pre-loaded. Use this for new components or compositions you've written |
| `render_component(name, props)` | Screenshot a known component with specific control values from the explorer sidebar, e.g. `render_component("Button", { variant: "Contained", color: "Error", state: "Disabled" })` |

### Theme — run at the start of every client session

| Tool | When to use |
|---|---|
| `get_theme()` | Read the active client's brand config. Call this first in any session to understand their visual rules before writing code |
| `set_theme(config)` | Update the client theme and rebuild the explorer. All subsequent screenshots will use the new theme |

### Spec — extend the design system

| Tool | When to use |
|---|---|
| `add_component(spec)` | Add a custom, proprietary, or client-specific component to the spec |
| `update_component(name, updates)` | Patch an existing component with client-specific notes, overrides, or additional examples |

---

## Rules for UI work

**1. Search before guessing**
Never pick a component from memory. Call `search_components` or `get_component` first.
The spec has the correct variants, the right props, and the antipatterns to avoid.

**2. Render before delivering**
After writing JSX, call `render_code(jsx)` and inspect the screenshot.
If something looks wrong, fix it and render again. Only deliver code that has been visually verified.

**3. Read the theme first**
At the start of a session, call `get_theme()`. The client's brand rules live there:
which colors mean what, whether buttons are all-caps or not, card style, border radius.
Write code that matches — don't use MUI defaults if the client has overrides.

**4. No imports in `render_code`**
All MUI components (Button, Stack, TextField, Dialog, etc.) and icons (Add, Search, Close, Star, etc.)
are already in scope. Write JSX directly:
```jsx
// ✓ correct
render_code('<Button variant="contained">Save</Button>')

// ✗ wrong — imports will break the sandbox
render_code('import { Button } from "@mui/material"; ...')
```

**5. Use `sx` for one-off layout, theme tokens for color**
```jsx
// ✓
<Box sx={{ mt: 2, display: "flex", gap: 1 }}>
<Typography color="text.secondary">

// ✗ — hardcoded values break when the theme changes
<Box style={{ marginTop: "16px" }}>
<Typography style={{ color: "#666" }}>
```

---

## Client project workflow

Each client gets a **git branch**. The theme file is the only thing that changes.

### Onboarding a new client

```bash
git checkout -b client/<client-name>
```

Then ask the client (or read their brand guide) for:
- Primary and secondary colors (hex)
- Font family (and Google Fonts URL if not Roboto)
- Border radius (4 = sharp MUI default, 8 = rounded, 16 = pill)
- Button style (uppercase or normal case)
- Button shadows (yes/no)
- Card style (elevation with shadow, or outlined with border)

Call `set_theme(...)` with those values. The explorer rebuilds in ~2s.
From this point, every screenshot is their visual.

### Adding proprietary components

If the client has custom components their team built:
```
add_component({
  name: "MetricsCard",
  category: "data-display",
  description: "Shows a KPI with title, value, trend, and sparkline",
  whenToUse: "Dashboard tiles — any single metric with trend data",
  examples: ['<MetricsCard title="Revenue" value="$42k" trend={+12} />']
})
```

### Building UI

1. `get_theme()` — understand the client's rules
2. Describe what to build
3. Claude searches specs, writes JSX, renders screenshot, verifies, delivers
4. You paste the component into the client's repo

### Committing the client setup

```bash
git add packages/ui-next/mui-explorer/src/client-theme.json
git add packages/ui-next/agent/components.json   # if custom components were added
git commit -m "feat: <client-name> theme and component spec"
```

---

## Explorer URL patterns

The explorer accepts URL params to pre-configure component previews:

```
?component=Button
?component=Button&variant=Contained&color=Success&state=Disabled
?component=TextField&variant=Filled&formState=Error
?mode=sandbox&code=<base64>    ← used internally by render_code
```

Navigate to `http://localhost:4173/?component=<Name>` to preview any component visually.

---

## File map

```
packages/ui-next/
  agent/
    components.json           ← 121 component specs (source of truth for query tools)
    AGENT_GUIDE.md            ← decision trees for component selection
    mcp-server/
      index.js                ← MCP server — 9 tools
  mui-explorer/
    src/
      App.jsx                 ← explorer app (135 components, sandbox mode)
      client-theme.json       ← active client theme ← this is what set_theme writes
      token-data.js           ← design token reference
    dist/                     ← production build (served by vite preview on port 4173)

.mcp.json                     ← registers the MCP server with Claude Code
```

---

## Starting the explorer manually

The explorer auto-starts when you first call a render tool. To start it manually:

```bash
npm run explorer
# → http://localhost:4173
```

Or in dev mode (live reload while editing):
```bash
npm run mui:explorer
# → http://localhost:5173
```
