# UI Next

This package turns the Figma token exports into an agent-ready design-system foundation.

## Component Catalog

The public component API now comes from Material UI. Import any MUI component from
`packages/ui-next/src` through the package entry point:

```tsx
import { Button, TextField, Stack, MaterialIcons } from "@your-scope/ui-next";
```

Material UI icons are exposed as the `MaterialIcons` namespace to avoid collisions
with component names such as `Menu`, `Radio`, and `Badge`. Roboto weights 300,
400, 500, and 700 are loaded once from Fontsource in `src/index.ts`.

## Token Layers

- `src/tokens/core.css`: primitive colors, spacing, radius, and breakpoints generated from Figma.
- `src/tokens/typography.css`: primitive and semantic type tokens, with mobile overrides.
- `src/tokens/themes/light.css`: semantic light-theme color tokens.
- `src/tokens/themes/dark.css`: semantic dark-theme color tokens.
- `src/tokens/component-tokens.css`: component-scoped tokens consumed by components.
- `src/tokens/index.css`: default import order for the light theme.

## Metadata Layers

- `src/meta.types.ts`: the source TypeScript contract for component metadata.
- `src/components/Button/Button.meta.ts`: canonical worked example.
- `src/patterns/composition-patterns.ts`: reusable AI-readable composition patterns.
- `explorer/index.html`: Storybook-like static system explorer for components, tokens, metadata, and patterns.

## Rules Captured

- Interaction states are encoded as token suffixes.
- Variants are declared as axes with invalid combinations.
- Accessibility is folded into component relationships.
- Anti-patterns use structured `scenario`, `reason`, and `alternative` triples.
