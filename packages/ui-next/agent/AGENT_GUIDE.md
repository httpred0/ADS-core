
# Agentic Design System — Agent Guide

## What is this?
A machine-readable MUI v6 component library for AI-assisted UI generation.
Read `components.json` to select and configure components.

## How to use components.json

Each entry has:
- `name` — exact MUI import name
- `description` — what the component is
- `whenToUse` — when to pick this over alternatives
- `neverUseFor` — antipatterns
- `variants` / `states` / `keyProps` — supported values
- `examples` — copy-pasteable JSX snippets

## Import pattern
```jsx
import { Button, TextField, Chip } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
```

## Decision tree

**Need text input?**
→ Labeled, floating label → `TextField`
→ Multi-line → `TextField multiline`
→ Custom wrapper → `FormControl` + `OutlinedInput`/`FilledInput`/`Input`
→ Unstyled → `InputBase`
→ Multi-line auto-resize → `TextareaAutosize`

**Need to pick from options?**
→ Few options, one choice → `RadioGroup`
→ Few options, multi-choice → `Checkbox` group in `FormGroup`
→ Many options, searchable → `Autocomplete`
→ Compact dropdown → `Select`
→ Binary on/off → `Switch`
→ Small filter set → `ToggleButtonGroup`

**Need an action?**
→ Primary action → `Button variant="contained"`
→ Secondary action → `Button variant="outlined"`
→ Tertiary/link-like → `Button variant="text"`
→ Icon only → `IconButton`
→ Floating persistent → `Fab`
→ Grouped actions → `ButtonGroup`

**Need to show feedback?**
→ Inline status → `Alert`
→ Temporary toast → `Snackbar`
→ Blocking modal → `Dialog`
→ Loading (spin) → `CircularProgress`
→ Loading (bar) → `LinearProgress`
→ Content placeholder → `Skeleton`

**Need to display content?**
→ Text → `Typography`
→ Tags/filters → `Chip`
→ User avatar → `Avatar`
→ Notification count → `Badge`
→ Flat clickable list → `List` + `ListItemButton`
→ Data table → `Table` family

**Need navigation?**
→ View switching → `Tabs`
→ Multi-step flow → `Stepper`
→ Side nav → `Drawer`
→ Context menu → `Menu` + `MenuItem`
→ Page numbers → `Pagination`
→ Location trail → `Breadcrumbs`

## Key conventions
- Use `sx` prop for one-off layout tweaks
- Use semantic colors: `primary`, `error`, `success`, `warning`, `info`
- `size="small"` for dense UIs; omit for standard (medium default)
- Always wrap inputs in `FormControl` when combining label + helper text
- `disabled` prop — never fake it with CSS
- MUI Button has a `loading` prop (MUI v6+)
