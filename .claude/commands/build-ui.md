# Build UI Component

Guided workflow for building a UI component or screen using the design system.
Ensures the right component is chosen, the theme is respected, and the output is visually verified.

## Steps

1. **Read the active theme**
   Call `get_theme()` to understand the client's brand rules before writing any code.

2. **Understand what to build**
   If the user's request is vague, ask:
   - What is this component for? (page, modal, card, form, etc.)
   - What actions can the user take?
   - What data does it display?
   - Any states to handle? (loading, empty, error)

3. **Find the right components**
   Call `search_components` with the use-case, then `get_component` on the top candidates.
   Read `whenToUse` and `neverUseFor` carefully.

4. **Write the JSX**
   Follow the theme's rules:
   - Use the client's input variant (get from theme overrides.inputVariant)
   - Match button style (uppercase or not, elevation or not)
   - Use `sx` prop for layout, semantic color names for color
   - Use theme tokens, never hardcoded hex values

5. **Render and verify**
   Call `render_code(jsx)` with the full component.
   Inspect the screenshot — check:
   - Visual matches the theme (colors, font, radius, button style)
   - Layout makes sense
   - States are handled (if the component has loading/error/empty states, render each)

6. **Iterate if needed**
   If the screenshot reveals issues, fix the JSX and render again.
   Do not deliver code that hasn't been visually verified.

7. **Deliver**
   Provide the final JSX with:
   - Clear prop types / TypeScript interface if the project uses TypeScript
   - Brief comment explaining any non-obvious decisions
   - Note any MUI imports the client project will need

## Render checklist before delivering

- [ ] Component renders without errors in sandbox
- [ ] Colors match client theme (not MUI defaults)
- [ ] Font is correct
- [ ] Border radius matches
- [ ] Button style (case, elevation) matches
- [ ] Loading state rendered (if applicable)
- [ ] Error state rendered (if applicable)
- [ ] Empty state rendered (if applicable)
