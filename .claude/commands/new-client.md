# New Client Onboarding

Sets up the design system for a new client project. Run this at the start of every engagement.

## Steps

1. **Ask the user for brand information** if not already provided:
   - Client name
   - Primary color (hex)
   - Secondary color (hex, optional)
   - Font family (and Google Fonts URL if not a system font)
   - Border radius preference: sharp (4), standard (8), rounded (12), pill (20)
   - Button style: ALL CAPS or normal case
   - Button shadows: yes or no
   - Card style: elevation (shadow) or outlined (border)
   - Any brand usage notes (e.g. "don't use red except for errors")

2. **Check for an existing branch**
   ```bash
   git branch --list "client/*"
   ```
   If a branch already exists for this client, check it out. Otherwise create one:
   ```bash
   git checkout -b client/<client-name-kebab-case>
   ```

3. **Apply the theme** using `set_theme` with the collected values.
   The tool writes `client-theme.json` and rebuilds the explorer automatically.

4. **Confirm the visual** by calling `render_component("Button", { variant: "Contained" })`
   and `render_component("Card")` — show the screenshots to the user to confirm they look right.

5. **Ask about custom components**
   "Does this client have any proprietary or custom components not in MUI?"
   If yes, collect name, description, and usage for each and call `add_component`.

6. **Summarise what was set up** — client name, primary color, font, key overrides, any custom components added.

## After running this command

The design system is ready. All render_code screenshots will use the client's visual.
Tell the user they can now open their client project repo in Claude Code and start building —
the MCP tools will be available there if `.mcp.json` is present.
