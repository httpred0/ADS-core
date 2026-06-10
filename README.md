# MUI Agentic Design System

An **AI-first design system toolkit** built on [MUI v9](https://mui.com/). It gives Claude the
ability to query component specs, render live visual previews, and verify UI *before* handing you
code — so you get components that already match your client's brand and have been seen, not guessed.

This is **not** a component library you publish or install. It's a toolkit that makes Claude
dramatically better at building MUI UI.

---

## Why it exists

Claude knows MUI from training data — but that data is generic, slightly outdated, and knows
nothing about your client's brand. Without this system, Claude guesses component names, guesses
prop values, and hands you code you have to run to find out if it looks right.

With this system, Claude:

1. **Searches a live spec** for the right component, variants, and props
2. **Writes JSX** against the active client's real theme
3. **Renders a screenshot** and inspects it
4. **Fixes and re-renders** until it's correct
5. **Delivers code that has already been visually verified**

---

## Prerequisites

- **Node.js 20+**
- **[Claude Code](https://claude.com/claude-code)** (the MCP server is wired up for it via `.mcp.json`)

---

## Quick start

```bash
git clone https://github.com/httpred0/ADS-core.git
cd ADS-core
npm install
```

Open the visual explorer:

```bash
npm run explorer
# → http://localhost:4173
```

You'll see 135 MUI components with interactive controls. Jump straight to one with URL params:

```
http://localhost:4173/?component=Button
http://localhost:4173/?component=Button&variant=Contained&color=Success&state=Disabled
```

> Editing the explorer's own source? Use `npm run mui:explorer` for a Vite dev server with live
> reload on port 5173 instead.

---

## Using it with Claude

Open this folder in Claude Code. The MCP server registers automatically. Then just **ask for UI** —
Claude opens the explorer on its own and runs the full search → write → render → verify loop.

Prompts to try:

```
Open the explorer
```
```
Render a contained primary button and show me
```
```
Build a login form with email, password, and a submit button
```

### The 9 MCP tools

| Category | Tool | Use it to… |
|---|---|---|
| **Query** | `search_components(query)` | Find a component by use-case ("dropdown", "loading spinner") |
| | `get_component(name)` | Get variants, states, props, and antipatterns for a known component |
| | `list_components(category?)` | Browse a category (inputs, data-display, feedback, …) |
| **Render** | `render_code(jsx)` | Screenshot arbitrary JSX (no imports needed — MUI is pre-loaded) |
| | `render_component(name, props)` | Screenshot a known component with specific control values |
| **Theme** | `get_theme()` | Read the active client's brand config — run first each session |
| | `set_theme(config)` | Update the client theme and rebuild the explorer |
| **Spec** | `add_component(spec)` | Add a custom/proprietary component to the spec |
| | `update_component(name, updates)` | Patch an existing component with client notes or overrides |

---

## Per-client workflow

Each client gets a **git branch**; the theme file is the only thing that changes.

```bash
git checkout -b client/<client-name>
```

Then set their brand tokens (primary/secondary colors, font, border radius, button style) with
`set_theme(...)`. The explorer rebuilds in ~2s, and every screenshot from then on is their visual.
Commit the result:

```bash
git add packages/ui-next/mui-explorer/src/client-theme.json
git commit -m "feat: <client-name> theme"
```

---

## File map

```
packages/ui-next/
  agent/
    components.json           # 121 component specs (source of truth for query tools)
    AGENT_GUIDE.md            # decision trees for component selection
    mcp-server/index.js       # MCP server — 9 tools
  mui-explorer/
    src/
      App.jsx                 # explorer app (135 components, sandbox mode)
      client-theme.json       # active client theme — what set_theme writes
      token-data.js           # design token reference
    dist/                     # prebuilt explorer (served on port 4173)
scripts/
  serve-explorer.mjs          # static server for the explorer
.mcp.json                     # registers the MCP server with Claude Code
CLAUDE.md                     # full instructions Claude follows in this repo
```

For the complete reference — including how the render loop works end to end — see
[`SUMMARY.md`](SUMMARY.md) and [`CLAUDE.md`](CLAUDE.md).
