# Onboarding WHEN Justice on ADS Core

## (read this first)

ADS Core is a toolkit that makes Claude build UI in a client's brand and verify it visually before
handing it over. Two things matter:

- **The theme** = a small set of brand values (colors, font, corner radius, button style). This is
  the only thing that changes per client.
- **The components** = a visual *source of truth*. Since ADS Core is built on Material UI and
  **WHEN's frontend is not MUI**, you don't copy its code verbatim — you use it as the *target look*
  and match your own components to it.

So onboarding WHEN = make a branch, fill in WHEN's brand values, then use the explorer as the
reference your components should match.

---

## Step 1 — Get the ADS Core repo

It's public, so you'll have access to it. Clone it locally.

## Step 2 — Create the WHEN Justice branch

One branch per client; the theme file is the only thing that changes between them. Use the
`client/<name>` convention so branches stay consistent across clients:

```bash
git checkout -b client/when-justice
```

## Step 3 — Pull WHEN's brand values out of Figma

ADS Core only needs these few values:

- Primary + secondary color (hex)
- Status colors (error / warning / info / success)
- Font family
- Corner radius — sharp (4), rounded (8), or pill (16)
- Buttons UPPERCASE or normal case
- Button shadows — yes / no
- Cards — drop-shadow or outlined border

**How to get them:** export the Figma variables as JSON using the *Export/Import Variables* plugin
(or any similar one). You're not importing the whole Figma file — just these values.

## Step 4 — Apply the theme

Send the JSON to ADS Core and ask Claude to pull WHEN's values from it.

> ⚠️ Every variable-export plugin produces a *different* JSON shape, and ADS Core's theme only has
> specific slots (the colors above, font, radius, button case, card/input style). So don't just
> drop the file and expect magic — **tell Claude which values are the brand colors / font / radius**,
> and it maps them into the theme. Naming the key ones up front saves a round trip.

The explorer rebuilds itself with these values. Ask Claude to open the explorer so you can see
everything rendered just like in WHEN. These same brand values can also feed your real frontend's
theming (CSS variables / Tailwind config / theme object), even though it's not MUI.

## Step 5 — Add or adjust components in the spec

Add any custom components WHEN's team has, change current ones that don't match, or add new ones you
need — so the system knows about them and how they're used.

## Step 6 — Use the explorer as your visual target, and match your components

This is the key step given you're **not on MUI**:

Go component by component. Where your component already matches the ADS Core look in WHEN's theme,
leave it. Where it doesn't match, it's just a quick **review-and-adjust pass** — compare against the
explorer and tweak your own component until it looks **just like in WHEN**. You're not rebuilding
anything from scratch and you're not migrating to MUI — only aligning the ones that differ.

With all of this done… go to Step 7.

## Step 7 — Build UI & verify

First, connect the two sides so Claude can actually use ADS Core's tools while building. **Just
opening both folders is not enough** — the ADS Core MCP server has to be reachable from the session.
Pick one:

- **Simple:** do the UI work *inside the ADS Core folder* (where the server is already wired up),
  then copy the result into the WHEN repo.
- **Integrated:** add ADS Core's MCP server to the WHEN repo's `.mcp.json` once, so Claude can
  query and verify from inside WHEN directly.

Then, with the `client/when-justice` branch checked out and the theme applied, ask Claude for
something specific — *"add a secondary button to this form"* or any other UI task.

> Because WHEN isn't MUI, Claude won't drop raw MUI code into your frontend. It builds to the ADS
> Core look as the **target**, then expresses it using **WHEN's own components** — the ones you
> aligned in Step 6. So "add a secondary button" produces WHEN's button styled to match the
> ADS Core / WHEN target, not a raw MUI `<Button>`.

From here, everything you build uses ADS Core (WHEN version) as the source of truth for how
components should look.

---

## Quick summary

| Step | What you do |
|---|---|
| 1 | Clone the public ADS Core repo |
| 2 | `git checkout -b client/when-justice` |
| 3 | Export WHEN's Figma variables as JSON |
| 4 | Send the JSON to Claude, name the key values → theme rebuilds; open the explorer to check |
| 5 | Add / adjust components in the spec as needed |
| 6 | **Review your components, align the ones that differ to WHEN** |
| 7 | Connect the MCP server, then build UI against the WHEN-themed target and verify |

**The one caveat to keep front of mind:** ADS Core is the *visual target*, not drop-in code (since
you're not on MUI). Matching is a per-component review — only the ones that don't already match, and
only to make them look like WHEN.
