const chipMeta = {
  axes: {
    size: ["small", "medium"],
    color: ["default", "primary", "secondary", "error", "success", "warning", "info"],
    variant: ["filled", "outlined"],
  },
  props: {
    label: "Text or content shown inside the chip.",
    size: "small=24px, medium=32px height. Small used in Autocomplete.",
    color: "Palette role. default=gray bg, colored=solid fill.",
    variant: "filled=solid background, outlined=border only.",
    disabled: "Renders at 38% opacity, removes interactivity.",
    onDelete: "If provided, shows a cancel icon at the end.",
    onClick: "Makes the chip clickable with cursor pointer.",
  },
  relationships: {
    role: "option (inside Autocomplete), button (when clickable)",
    optionalParent: "Autocomplete",
    keyboardSupport: "Backspace removes last chip in Autocomplete. Delete removes focused chip.",
  },
  antiPatterns: [
    {
      scenario: "Chip as primary call-to-action",
      reason: "Chips represent values or filters, not primary actions.",
      alternative: "Use Button for actions. Use Chip for input tokens or filter toggles.",
    },
    {
      scenario: "Chip without visible label",
      reason: "Screen readers need a text label to announce the chip's meaning.",
      alternative: "Always provide a non-empty label prop.",
    },
  ],
};

const menuItemMeta = {
  axes: {
    dense: [false, true],
    selected: [false, true],
    disabled: [false, true],
  },
  props: {
    children: "The label or content of the menu item.",
    selected: "Highlights as current selection with primary-tinted background.",
    disabled: "38% opacity, removes pointer-events.",
    dense: "Reduces min-height to 32px, font-size to 0.875rem.",
    divider: "Adds a 1px bottom border after the item.",
    onClick: "Selection handler.",
  },
  relationships: {
    role: "option",
    mustBeInsideOne: "Menu or Autocomplete dropdown (ul.ui-autocomplete__dropdown)",
    keyboardSupport: "Arrow keys navigate, Enter selects, Escape closes.",
  },
  antiPatterns: [
    {
      scenario: "MenuItem outside a Menu container",
      reason: "Incorrect semantic structure — list items require a parent list.",
      alternative: "Always wrap in a <ul role='listbox'> or Autocomplete dropdown.",
    },
  ],
};

const autocompleteMeta = {
  axes: {
    multiple: [false, true],
    size: ["small", "medium"],
    open: [false, true],
    disabled: [false, true],
  },
  props: {
    options: "Array of option strings for the dropdown.",
    value: "Controlled value: string (single) or string[] (multiple).",
    multiple: "Enables multi-value. Selected values become removable Chips.",
    size: "Controls field height: medium=56px, small=40px.",
    open: "Controls dropdown. true=2px primary border, floating label, dropdown visible.",
    disabled: "Prevents all interaction.",
    label: "Floating label — rests inside when empty/closed, floats above at 75% scale when active.",
    inputValue: "Controlled filter text in the input.",
    onChange: "Called on selection change. Returns string, string[], or null.",
  },
  relationships: {
    role: "combobox",
    contains: "Chip (multiple mode), MenuItem (dropdown)",
    keyboardSupport: "Type to filter. Arrow keys navigate. Enter selects. Escape closes. Backspace removes last chip.",
  },
  antiPatterns: [
    {
      scenario: "Autocomplete for fewer than 5 options",
      reason: "Dropdown overhead isn't worth it for short lists.",
      alternative: "Use Select for ≤8 options, RadioGroup for ≤5 exclusive choices.",
    },
    {
      scenario: "Autocomplete without a label",
      reason: "Screen reader users have no context for the field.",
      alternative: "Always provide a label prop.",
    },
  ],
};

const selectMeta = {
  axes: {
    variant: ["standard", "filled", "outlined"],
    size: ["small", "medium"],
    state: ["enabled", "hovered", "focused", "error", "disabled"],
    active: [false, true],
    hasValue: [false, true],
  },
  props: {
    variant: "MUI input treatment: standard, filled, or outlined.",
    size: "Figma heights: standard 48/45, filled 56/48, outlined 56/40.",
    state: "Visual state: enabled, hovered, focused, error, or disabled.",
    value: "Selected option value. Empty value renders placeholder.",
    open: "Shows listbox and active styling.",
    helperText: "Optional support or validation text.",
    startAdornment: "Optional leading icon before the value.",
  },
  relationships: {
    role: "combobox with listbox popup",
    requires: "MenuItem",
    keyboardSupport: "Tab focuses. Enter/Space/ArrowDown opens. Arrows move options. Enter selects. Escape closes.",
  },
  antiPatterns: [
    {
      scenario: "Select with dozens of options",
      reason: "Long menus are hard to scan and keyboard navigation becomes tedious.",
      alternative: "Use Autocomplete for long or searchable option sets.",
    },
    {
      scenario: "Select without a label",
      reason: "Users and assistive technology need a stable field name.",
      alternative: "Always provide a visible label or aria-labelledby.",
    },
  ],
};

const buttonMeta = {
  axes: {
    variant: ["contained", "outlined", "text"],
    color: ["primary", "secondary", "error", "success", "warning", "info", "inherit", "inheritWhite"],
    size: ["small", "medium", "large"],
    density: ["comfortable", "compact"],
  },
  props: {
    variant: "MUI visual treatment: contained, outlined, or text.",
    color: "Semantic palette role: primary, secondary, error, success, warning, info, inherit, or inheritWhite.",
    size: "Sets button height and horizontal padding.",
    density: "Adjusts horizontal spacing without changing the semantic size.",
    loading: "Blocks duplicate submission while the action is in progress.",
    disabled: "Removes the button from interaction when the action is unavailable.",
    leadingIcon: "Optional icon before the label.",
    trailingIcon: "Optional icon after the label.",
  },
  relationships: {
    role: "button",
    keyboardSupport: "Tab moves focus to the button. Enter and Space activate it when enabled.",
    screenReader: "Announces the accessible name, role, disabled state, and busy state when loading.",
  },
  antiPatterns: [
    {
      scenario: "Two variant='contained' color='primary' buttons in the same section",
      reason: "Flattens hierarchy because the user cannot tell which action is canonical.",
      alternative: "Use one contained primary button and make the other actions outlined or text.",
    },
    {
      scenario: "color='error' for non-destructive navigation",
      reason: "Teaches users that normal navigation has destructive risk.",
      alternative: "Use color='primary' for forward movement or color='secondary' for alternate navigation.",
    },
    {
      scenario: "Icon-only button without an accessible name",
      reason: "Screen reader users cannot identify the action.",
      alternative: "Provide visible text or an aria-label through the underlying button props.",
    },
  ],
};

const patterns = [
  {
    name: "Dialog Actions",
    composition: '<Button variant="text">Cancel</Button><Button variant="contained" color="primary">Save</Button>',
    rules: ["Use exactly one contained primary action.", "Place destructive confirmation last and use color='error'."],
  },
  {
    name: "Form Footer",
    composition: '<Button variant="outlined">Cancel</Button><Button variant="contained" color="primary" type="submit">Submit</Button>',
    rules: ["Use contained primary for submit.", "Use loading=true while async submission is pending."],
  },
  {
    name: "Table Row Actions",
    composition: '<Button variant="text" size="small" density="compact">Edit</Button>',
    rules: ["Prefer text variant for repeated row-level actions.", "Escalate to color='error' only for destructive row actions."],
  },
  {
    name: "Empty State Action",
    composition: '<Button variant="contained" color="primary" size="large">Create item</Button>',
    rules: ["Use contained primary when the action resolves the empty state.", "Use outlined for optional import or dismiss actions."],
  },
];

const tokenGroups = [
  {
    title: "Brand and semantic colors",
    tokens: ["--color-primary-main", "--color-primary-dark", "--color-secondary-main", "--color-error-main", "--color-success-main", "--color-warning-main"],
    swatch: true,
  },
  {
    title: "Text and surfaces",
    tokens: ["--color-text-primary", "--color-text-secondary", "--color-text-disabled", "--color-background-default", "--color-background-paper", "--color-divider"],
    swatch: true,
  },
  {
    title: "Button tokens",
    tokens: ["--button-contained-primary-bg", "--button-contained-primary-bg-hover", "--button-outlined-primary-border", "--button-text-primary-fg", "--button-contained-inherit-bg", "--button-contained-inherit-white-fg"],
    swatch: true,
  },
  {
    title: "Button geometry",
    tokens: ["--button-height-sm", "--button-height-md", "--button-height-lg", "--button-padding-y-sm", "--button-padding-y-md", "--button-padding-y-lg", "--button-icon-size-sm", "--button-icon-size-md", "--button-icon-size-lg", "--button-label-offset-y"],
  },
  {
    title: "Spacing and shape",
    tokens: ["--space-0-5", "--space-1", "--space-2", "--space-3", "--space-4", "--radius-base", "--radius-8", "--radius-12", "--radius-16", "--radius-20", "--radius-24", "--radius-32", "--radius-36", "--radius-40", "--radius-48", "--radius-56"],
  },
  {
    title: "Typography",
    tokens: ["--font-family-base", "--font-size-h1", "--font-size-h2", "--font-size-h3", "--font-size-h4", "--font-size-h5", "--font-size-h6", "--font-size-body1", "--font-size-body2", "--font-size-caption", "--font-size-overline"],
  },
  {
    title: "Typography details",
    tokens: ["--line-height-h1", "--line-height-h2", "--line-height-body1", "--line-height-body2", "--letter-spacing-h1", "--letter-spacing-h2", "--letter-spacing-body1", "--letter-spacing-caption", "--font-weight-light", "--font-weight-regular", "--font-weight-medium"],
  },
  {
    title: "Component typography",
    tokens: ["--typography-button-large-font-size", "--typography-button-large-line-height", "--typography-button-medium-font-size", "--typography-button-medium-line-height", "--typography-button-small-font-size", "--typography-button-small-line-height", "--typography-table-header-font-size", "--typography-table-header-line-height"],
  },
  {
    title: "Select tokens",
    tokens: ["--select-width", "--select-standard-height-md", "--select-standard-height-sm", "--select-standard-label-gap-md", "--select-standard-label-gap-sm", "--select-standard-padding-bottom-md", "--select-standard-padding-bottom-sm", "--select-filled-height-md", "--select-outlined-height-md", "--select-outlined-height-sm", "--select-value-line-height", "--select-label-line-height", "--select-filled-bg", "--select-outlined-border", "--select-focus-fg", "--select-menu-shadow"],
  },
  {
    title: "Motion and elevation",
    tokens: ["--motion-duration-fast", "--motion-duration-normal", "--motion-ease-standard", "--elevation-2", "--elevation-4", "--elevation-6"],
  },
];

const typographySpecimens = [
  { name: "h1", className: "type-h1", sample: "Heading 1", token: "--typography-h1-font-size" },
  { name: "h2", className: "type-h2", sample: "Heading 2", token: "--typography-h2-font-size" },
  { name: "h3", className: "type-h3", sample: "Heading 3", token: "--typography-h3-font-size" },
  { name: "h4", className: "type-h4", sample: "Heading 4", token: "--typography-h4-font-size" },
  { name: "h5", className: "type-h5", sample: "Heading 5", token: "--typography-h5-font-size" },
  { name: "h6", className: "type-h6", sample: "Heading 6", token: "--typography-h6-font-size" },
  { name: "subtitle1", className: "type-subtitle1", sample: "Subtitle 1", token: "--typography-subtitle1-font-size" },
  { name: "subtitle2", className: "type-subtitle2", sample: "Subtitle 2", token: "--typography-subtitle2-font-size" },
  { name: "body1", className: "type-body1", sample: "Body 1 text follows the default reading rhythm.", token: "--typography-body1-font-size" },
  { name: "body2", className: "type-body2", sample: "Body 2 text is used for dense secondary content.", token: "--typography-body2-font-size" },
  { name: "caption", className: "type-caption", sample: "Caption text", token: "--typography-caption-font-size" },
  { name: "overline", className: "type-overline", sample: "Overline text", token: "--typography-overline-font-size" },
  { name: "button large", className: "type-button type-button-large", sample: "Button Large", token: "--typography-button-large-font-size" },
  { name: "button medium", className: "type-button type-button-medium", sample: "Button Medium", token: "--typography-button-medium-font-size" },
  { name: "button small", className: "type-button type-button-small", sample: "Button Small", token: "--typography-button-small-font-size" },
  { name: "table header", className: "type-table-header", sample: "Table header", token: "--typography-table-header-font-size" },
];

const checkboxMeta = {
  axes: {
    color: ["default", "primary", "secondary", "error", "success", "warning", "info"],
    size: ["small", "medium", "large"],
    checked: [false, true],
    indeterminate: [false, true],
  },
  props: {
    color: "Palette role. Sets the border (unchecked) and fill (checked/indeterminate) color.",
    size: "Touch target diameter: small=38px, medium=42px, large=46px. Icon box is always 24px.",
    checked: "Whether the checkbox is checked.",
    indeterminate: "Shows a dash icon — used for partially selected groups. Overrides checked visually.",
    disabled: "Prevents interaction and renders in the disabled palette color.",
    onChange: "Change handler (ChangeEventHandler<HTMLInputElement>).",
  },
  relationships: {
    role: "checkbox",
    optionalParent: "FormControlLabel, FormGroup",
    keyboardSupport: "Tab moves focus. Space toggles.",
    screenReader: "Announces role, accessible name, checked/mixed state, and disabled state.",
  },
  antiPatterns: [
    {
      scenario: "Checkbox for a single binary toggle",
      reason: "Checkboxes are for multi-selection. A lone toggle is better served by a Switch.",
      alternative: "Use Switch for a single on/off setting.",
    },
    {
      scenario: "Checkbox without a visible or screen-reader label",
      reason: "Screen reader users cannot identify the meaning of an unlabeled checkbox.",
      alternative: "Wrap in FormControlLabel or provide aria-label.",
    },
    {
      scenario: "Permanently indeterminate checkbox",
      reason: "Indeterminate is a transitional state — never a permanent one.",
      alternative: "Derive indeterminate from selection state: true only when 0 < selected < total.",
    },
  ],
};

const buttonGroupMeta = {
  axes: {
    variant: ["contained", "outlined", "text"],
    color: ["primary", "secondary", "error", "success", "warning", "info", "inherit"],
    orientation: ["horizontal", "vertical"],
    size: ["small", "medium", "large"],
  },
  props: {
    variant: "Visual treatment applied uniformly across all child buttons.",
    color: "Semantic palette role. Sets divider/border color and child button appearance.",
    orientation: "Horizontal (row) or vertical (column) layout with dividers.",
    size: "Sets button height and padding for all children.",
    disabled: "Blocks all child button interactions.",
    children: "Button elements — each child should carry matching variant, color, and size classes.",
  },
  relationships: {
    role: "group",
    contains: "Button",
    keyboardSupport: "Tab moves focus between child buttons. Enter and Space activate the focused button.",
    screenReader: "Group role is announced. Each button's label and state are announced individually.",
  },
  antiPatterns: [
    {
      scenario: "Buttons in the group perform unrelated actions",
      reason: "Groups imply the actions are related. Unrelated actions confuse hierarchy.",
      alternative: "Use separate Button components placed near each other.",
    },
    {
      scenario: "More than 5 buttons in a group",
      reason: "Diminishing readability and touch target size.",
      alternative: "Use ToggleButtonGroup, tabs, or a select/dropdown for more than 5 options.",
    },
    {
      scenario: "Mixing variants or colors within the group",
      reason: "Visual inconsistency breaks the affordance of the group as a unit.",
      alternative: "Give all children the same variant and color as the ButtonGroup.",
    },
  ],
};

const iconButtonMeta = {
  axes: {
    variant: ["contained", "outlined", "standard"],
    color: ["primary", "secondary", "error", "success", "warning", "info", "inherit", "inheritWhite"],
    size: ["small", "medium", "large"],
  },
  props: {
    variant: "Visual treatment: contained (solid circle), outlined (circle border), or standard (minimal).",
    color: "Semantic palette role applied to the icon and interactive states.",
    size: "Sets the button diameter and icon size.",
    edge: "Applies negative margin when placed at the start or end edge of a container.",
    loading: "Shows a spinner and blocks interaction while an async action is pending.",
    disabled: "Removes the button from interaction when the action is unavailable.",
    children: "The icon to render inside the button. Always provide an aria-label.",
  },
  relationships: {
    role: "button",
    keyboardSupport: "Tab moves focus to the button. Enter and Space activate it when enabled.",
    screenReader: "Always provide aria-label — there is no visible text label.",
  },
  antiPatterns: [
    {
      scenario: "Icon button without aria-label",
      reason: "Screen reader users cannot identify the action from a visual icon alone.",
      alternative: "Always provide aria-label describing the action, e.g. aria-label=\"Close dialog\".",
    },
    {
      scenario: "Using icon button for route navigation",
      reason: "Buttons are for actions, not navigation. Screen readers announce them differently.",
      alternative: "Use an anchor or Link component for route changes.",
    },
    {
      scenario: "Multiple contained icon buttons of the same color in a toolbar",
      reason: "Flattens the action hierarchy — all actions appear equally important.",
      alternative: "Use standard variant for secondary actions and reserve contained for the primary action.",
    },
  ],
};

const updates = [
  {
    title: "Next components",
    items: ["Radio", "Switch", "Input", "Select", "Dialog", "Toolbar", "Card"],
  },
  {
    title: "Metadata expansion",
    items: ["Props", "variant axes", "relationships", "tokens", "aiHints", "anti-pattern triples"],
  },
  {
    title: "Token improvements",
    items: ["Component-scoped tokens", "state suffixes", "motion presets", "elevation levels", "theme swaps"],
  },
  {
    title: "Automation targets",
    items: ["Generate docs", "generate controls", "audit missing metadata", "validate invalid combinations"],
  },
];

const originalFigmaComponents = new Set([
  "Autocomplete", "Button", "ButtonGroup", "Checkbox", "Chip", "Fab",
  "FormControlLabel", "FormGroup", "FormHelperText", "FormLabel", "IconButton",
  "InputLabel", "Menu", "MenuItem", "MenuList", "Radio", "RadioGroup", "Rating",
  "Select", "Slider", "Switch", "TextField",
]);

const muiComponentCatalog = [
  {
    group: "Inputs",
    description: "Controls for values, choices, forms, and direct user input.",
    items: [
      "Autocomplete", "Button", "ButtonBase", "ButtonGroup", "Checkbox", "Fab",
      "FilledInput", "FormControl", "FormControlLabel", "FormGroup", "FormHelperText",
      "FormLabel", "IconButton", "Input", "InputAdornment", "InputBase", "InputLabel",
      "NativeSelect", "OutlinedInput", "Radio", "RadioGroup", "Rating", "Select",
      "Slider", "Switch", "TextareaAutosize", "TextField", "ToggleButton",
      "ToggleButtonGroup",
    ],
  },
  {
    group: "Data display",
    description: "Components for lists, tables, type, icons, media grids, and compact values.",
    items: [
      "Avatar", "AvatarGroup", "Badge", "Chip", "Divider", "Icon", "ImageList",
      "ImageListItem", "ImageListItemBar", "List", "ListItem", "ListItemAvatar",
      "ListItemButton", "ListItemIcon", "ListItemSecondaryAction", "ListItemText",
      "ListSubheader", "SvgIcon", "Table", "TableBody", "TableCell", "TableContainer",
      "TableFooter", "TableHead", "TablePagination", "TablePaginationActions",
      "TableRow", "TableSortLabel", "Tooltip", "Typography",
    ],
  },
  {
    group: "Feedback",
    description: "System responses, progress, blocking states, dialogs, and transient messages.",
    items: [
      "Alert", "AlertTitle", "Backdrop", "CircularProgress", "Dialog", "DialogActions",
      "DialogContent", "DialogContentText", "DialogTitle", "LinearProgress", "Modal",
      "Skeleton", "Snackbar", "SnackbarContent",
    ],
  },
  {
    group: "Surfaces",
    description: "Material surfaces and containers that structure content and actions.",
    items: [
      "Accordion", "AccordionActions", "AccordionDetails", "AccordionSummary", "AppBar",
      "Card", "CardActionArea", "CardActions", "CardContent", "CardHeader",
      "CardMedia", "Paper",
    ],
  },
  {
    group: "Navigation",
    description: "Wayfinding, menus, tabs, paging, drawers, and step-based flows.",
    items: [
      "BottomNavigation", "BottomNavigationAction", "Breadcrumbs", "Drawer", "Link",
      "Menu", "MenuItem", "MenuList", "MobileStepper", "Pagination", "PaginationItem",
      "Popover", "Popper", "SpeedDial", "SpeedDialAction", "SpeedDialIcon", "Step",
      "StepButton", "StepConnector", "StepContent", "StepIcon", "StepLabel", "Stepper",
      "SwipeableDrawer", "Tab", "Tabs", "TabScrollButton", "Toolbar",
    ],
  },
  {
    group: "Layout",
    description: "Primitives for layout, spacing, responsive structure, and app composition.",
    items: ["Box", "Container", "Grid", "PigmentContainer", "PigmentGrid", "PigmentStack", "Stack"],
  },
  {
    group: "Utilities",
    description: "Behavior helpers, transitions, baselines, portals, and styling infrastructure.",
    items: [
      "ClickAwayListener", "Collapse", "CssBaseline", "DefaultPropsProvider", "Fade",
      "GlobalStyles", "Grow", "InitColorSchemeScript", "NoSsr", "Portal",
      "ScopedCssBaseline", "Slide", "Unstable_TrapFocus", "Zoom", "useMediaQuery",
    ],
  },
];

function muiSectionId(name) {
  return `mui-${name.replace(/_/g, "-").replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()}`;
}

function muiControlDefs(name) {
  const controls = [
    { key: "state", label: "State", type: "select", options: ["Enabled", "Hovered", "Focused", "Disabled"] },
  ];

  if (["Button", "ButtonBase"].includes(name)) {
    return [
      { key: "variant", label: "Variant", type: "select", options: ["Contained", "Outlined", "Text"] },
      { key: "color", label: "Color", type: "select", options: ["Primary", "Secondary", "Success", "Warning", "Error", "Info"] },
      { key: "size", label: "Size", type: "select", options: ["Small", "Medium", "Large"] },
      { key: "icon", label: "Icon", type: "select", options: ["None", "Left", "Right"] },
      ...controls,
    ];
  }

  if (["ButtonGroup", "ToggleButtonGroup"].includes(name)) {
    return [
      { key: "variant", label: "Variant", type: "select", options: ["Contained", "Outlined", "Text"] },
      { key: "color", label: "Color", type: "select", options: ["Primary", "Secondary", "Success", "Warning", "Error"] },
      { key: "size", label: "Size", type: "select", options: ["Small", "Medium", "Large"] },
      { key: "orientation", label: "Orientation", type: "select", options: ["Horizontal", "Vertical"] },
      { key: "count", label: "Buttons", type: "select", options: ["2", "3", "4", "5"], value: "3" },
      ...controls,
    ];
  }

  if (["Fab", "IconButton"].includes(name)) {
    return [
      { key: "variant", label: "Variant", type: "select", options: name === "Fab" ? ["Circular", "Extended"] : ["Standard", "Contained", "Outlined"] },
      { key: "color", label: "Color", type: "select", options: ["Primary", "Secondary", "Success", "Warning", "Error", "Info"] },
      { key: "size", label: "Size", type: "select", options: ["Small", "Medium", "Large"] },
      ...controls,
    ];
  }

  if (["Checkbox", "Radio", "Switch"].includes(name)) {
    return [
      { key: "color", label: "Color", type: "select", options: ["Primary", "Secondary", "Success", "Warning", "Error"] },
      { key: "size", label: "Size", type: "select", options: ["Small", "Medium", "Large"] },
      { key: "checked", label: "Checked", type: "checkbox", checked: true },
      ...controls,
    ];
  }

  if (["TextField", "Input", "FilledInput", "OutlinedInput", "InputBase", "Select", "NativeSelect", "Autocomplete", "TextareaAutosize"].includes(name)) {
    return [
      { key: "variant", label: "Variant", type: "select", options: ["Outlined", "Filled", "Standard"] },
      { key: "size", label: "Size", type: "select", options: ["Small", "Medium"] },
      { key: "adornment", label: "Adornment", type: "select", options: ["None", "Start", "End"] },
      { key: "value", label: "Value", type: "text", value: "Value" },
      ...controls,
    ];
  }

  if (["Chip", "Alert", "Badge"].includes(name)) {
    return [
      { key: "variant", label: "Variant", type: "select", options: ["Filled", "Outlined"] },
      { key: "color", label: "Color", type: "select", options: ["Primary", "Secondary", "Success", "Warning", "Error", "Info"] },
      { key: "size", label: "Size", type: "select", options: ["Small", "Medium"] },
      ...controls,
    ];
  }

  if (["Slider", "Rating", "LinearProgress", "CircularProgress", "Pagination", "Stepper", "Tabs", "BottomNavigation"].includes(name)) {
    return [
      { key: "color", label: "Color", type: "select", options: ["Primary", "Secondary", "Success", "Warning", "Error"] },
      { key: "size", label: "Size", type: "select", options: ["Small", "Medium", "Large"] },
      { key: "value", label: "Value", type: "select", options: ["25", "50", "75"] },
      ...controls,
    ];
  }

  if (["Card", "Paper", "Accordion", "Dialog", "Modal", "Drawer", "Popover", "Snackbar"].includes(name)) {
    return [
      { key: "variant", label: "Variant", type: "select", options: ["Elevated", "Outlined", "Filled"] },
      { key: "size", label: "Size", type: "select", options: ["Compact", "Medium", "Large"] },
      ...controls,
    ];
  }

  return [
    { key: "density", label: "Density", type: "select", options: ["Comfortable", "Compact"] },
    ...controls,
  ];
}

function defaultControlValues(name) {
  return Object.fromEntries(
    muiControlDefs(name).map((control) => [
      control.key,
      control.type === "checkbox" ? String(Boolean(control.checked)) : control.value ?? control.options?.[0] ?? "",
    ]),
  );
}

function muiApiFileName(name) {
  return name
    .replace(/^Unstable_/, "")
    .replace(/_/g, "-")
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .toLowerCase();
}

function parseMuiApiOptions(description = "") {
  return Array.from(description.matchAll(/'([^']+)'/g))
    .map((match) => match[1])
    .filter((value) => value !== "string" && value !== "number" && value !== "bool")
    .map((value) => value.charAt(0).toUpperCase() + value.slice(1));
}

function controlFromMuiProp(propName, prop) {
  const typeName = prop?.type?.name;
  const options = parseMuiApiOptions(prop?.type?.description);
  const defaultValue = String(prop?.default ?? "").replaceAll("'", "");

  if (typeName === "bool") {
    return {
      key: propName,
      label: propName,
      type: "checkbox",
      checked: defaultValue === "true",
    };
  }

  if (options.length > 0) {
    return {
      key: propName,
      label: propName,
      type: "select",
      options,
      value: defaultValue ? defaultValue.charAt(0).toUpperCase() + defaultValue.slice(1) : options[0],
    };
  }

  if (["string", "number"].includes(typeName)) {
    return {
      key: propName,
      label: propName,
      type: "text",
      value: defaultValue,
    };
  }

  return null;
}

function controlsMarkup(name, group, controls) {
  return controls
    .map((control) => `
      <label>
        ${escapeHtml(control.label)}
        ${control.type === "checkbox"
          ? `<input class="mui-generated-control" data-component="${escapeHtml(name)}" data-group="${escapeHtml(group)}" data-target="${muiSectionId(name)}" data-control="${control.key}" type="checkbox" ${control.checked ? "checked" : ""} />`
          : control.type === "text"
            ? `<input class="mui-generated-control" data-component="${escapeHtml(name)}" data-group="${escapeHtml(group)}" data-target="${muiSectionId(name)}" data-control="${control.key}" value="${escapeHtml(control.value ?? "")}" />`
            : `<select class="mui-generated-control" data-component="${escapeHtml(name)}" data-group="${escapeHtml(group)}" data-target="${muiSectionId(name)}" data-control="${control.key}">
                ${control.options.map((option) => `<option value="${escapeHtml(option)}" ${option === control.value ? "selected" : ""}>${escapeHtml(option)}</option>`).join("")}
              </select>`
        }
      </label>
    `)
    .join("");
}

function controlSummary(values) {
  return Object.entries(values)
    .filter(([, value]) => value !== "None" && value !== "")
    .map(([, value]) => value)
    .join(" / ");
}

function normalizedControlValue(values, key, fallback = "") {
  const value = values[key] ?? fallback;
  return typeof value === "string" ? value.toLowerCase() : value;
}

function muiPreviewUrl(name, values = defaultControlValues(name)) {
  const params = new URLSearchParams({ component: name });
  Object.entries(values).forEach(([key, value]) => params.set(key, value));
  return `../mui-explorer/dist/index.html?${params.toString()}`;
}

function muiPreviewMarkup(name, group, values = defaultControlValues(name)) {
  const lower = name.toLowerCase();
  const variant = (values.variant ?? "").toLowerCase();
  const color = (values.color ?? "Primary").toLowerCase();
  const size = (values.size ?? "Medium").toLowerCase();
  const state = (values.state ?? "Enabled").toLowerCase();
  const disabled = state === "disabled" ? "disabled" : "";
  const icon = values.icon ?? "None";
  const iconLeft = icon === "Left" ? `<span class="mui-sample-button__icon">◆</span>` : "";
  const iconRight = icon === "Right" ? `<span class="mui-sample-button__icon">◆</span>` : "";
  const classMods = `is-${variant || "default"} is-${color} is-${size} is-${state}`;

  if (name === "ButtonGroup") {
    const bgLabels = ["One", "Two", "Three", "Four", "Five"];
    const bgCount = parseInt(values.count ?? "3", 10);
    const bgButtons = bgLabels.slice(0, bgCount).map((label) => `<button type="button"${disabled ? ` ${disabled}` : ""}>${label}</button>`).join("");
    return `
      <div class="mui-sample-button-group ${classMods} is-${(values.orientation ?? "Horizontal").toLowerCase()}" role="group" aria-label="Button group preview">
        ${bgButtons}
      </div>
    `;
  }

  if (name === "ToggleButtonGroup") {
    return `
      <div class="mui-sample-toggle-group ${classMods} is-${(values.orientation ?? "Horizontal").toLowerCase()}" role="group" aria-label="Toggle button group preview">
        <button class="is-active" type="button">Left</button>
        <button type="button">Center</button>
        <button type="button">Right</button>
      </div>
    `;
  }

  if (name === "BottomNavigation") {
    return `
      <div class="mui-sample-bottom-navigation">
        <span class="is-active">Home</span>
        <span>Saved</span>
        <span>Search</span>
      </div>
    `;
  }

  if (name === "Fab") {
    return `<button class="mui-sample-fab ${classMods} ${variant === "extended" ? "is-extended" : ""}" type="button" aria-label="Add">+${variant === "extended" ? "<span>Create</span>" : ""}</button>`;
  }

  if (name === "IconButton") {
    return `<button class="mui-sample-icon-button ${classMods}" type="button" aria-label="Settings">●</button>`;
  }

  if (["SpeedDial", "SpeedDialIcon", "SpeedDialAction"].includes(name)) {
    return `
      <div class="mui-sample-speed-dial">
        <button type="button">+</button>
        <span></span>
        <span></span>
      </div>
    `;
  }

  if (name === "Badge") {
    return `<div class="mui-sample-badge ${classMods}"><span>Mail</span><strong>7</strong></div>`;
  }

  if (name === "Chip") {
    return `<span class="mui-sample-chip ${classMods}">${escapeHtml(name)}</span>`;
  }

  if (name === "Rating") {
    return `<div class="mui-sample-rating" aria-label="Rating preview"><span>★</span><span>★</span><span>★</span><span>★</span><span>☆</span></div>`;
  }

  if (name === "Slider") {
    return `<div class="mui-sample-slider ${classMods}" style="--mui-sample-value:${values.value ?? 50}%"><span></span><strong></strong></div>`;
  }

  if (name === "CircularProgress") {
    return `<div class="mui-sample-circular-progress" aria-label="Circular progress preview"></div>`;
  }

  if (name === "Skeleton") {
    return `<div class="mui-sample-skeleton"><span></span><span></span><span></span></div>`;
  }

  if (["AppBar", "Toolbar"].includes(name)) {
    return `<div class="mui-sample-appbar"><strong>${escapeHtml(name)}</strong><span>Action</span></div>`;
  }

  if (["Pagination", "PaginationItem"].includes(name)) {
    return `<div class="mui-sample-pagination"><span>1</span><span class="is-active">2</span><span>3</span></div>`;
  }

  if (["Stepper", "Step", "StepButton", "StepConnector", "StepContent", "StepIcon", "StepLabel"].includes(name)) {
    return `<div class="mui-sample-stepper"><span class="is-done">1</span><i></i><span class="is-active">2</span><i></i><span>3</span></div>`;
  }

  if (name === "Breadcrumbs") {
    return `<div class="mui-sample-breadcrumbs"><span>Library</span><span>/</span><strong>${escapeHtml(name)}</strong></div>`;
  }

  if (name === "Link") {
    return `<a class="mui-sample-link" href="#" onclick="return false;">${escapeHtml(name)} preview</a>`;
  }

  if (["ImageList", "ImageListItem", "ImageListItemBar"].includes(name)) {
    return `<div class="mui-sample-image-list"><span></span><span></span><span></span><strong>${escapeHtml(name)}</strong></div>`;
  }

  if (["Avatar", "AvatarGroup"].includes(name)) {
    return `<div class="mui-sample-avatar-row"><span class="mui-sample-avatar">A</span><span class="mui-sample-avatar">B</span><span class="mui-sample-avatar">C</span></div>`;
  }

  if (["Tooltip"].includes(name)) {
    return `<div class="mui-sample-tooltip"><span>Hover target</span><strong>Tooltip</strong></div>`;
  }

  if (["Typography"].includes(name)) {
    return `<div class="mui-sample-type"><strong>Heading</strong><span>Body text preview</span></div>`;
  }

  if (["Icon", "SvgIcon"].includes(name)) {
    return `<div class="mui-sample-icon">★</div>`;
  }

  if (lower.includes("button")) {
    return `<button class="mui-sample mui-sample-button ${classMods}" type="button" ${disabled}>${iconLeft}<span>${escapeHtml(name)}</span>${iconRight}</button>`;
  }

  if (["Checkbox", "Radio", "Switch"].includes(name)) {
    const checked = values.checked === "true" ? "is-checked" : "";
    const knob = name === "Switch" ? `<span class="mui-sample-switch ${checked}"><span></span></span>` : `<span class="mui-sample-choice ${lower} ${checked}"></span>`;
    return `<label class="mui-sample-control ${classMods}">${knob}<span>${escapeHtml(name)}</span></label>`;
  }

  if (lower.includes("input") || ["TextField", "TextareaAutosize", "Select", "NativeSelect", "Autocomplete"].includes(name)) {
    const start = values.adornment === "Start" ? `<em>@</em>` : "";
    const end = values.adornment === "End" ? `<em>⌄</em>` : "";
    return `<div class="mui-sample-field ${classMods}"><span>${escapeHtml(name)}</span><strong>${start}${escapeHtml(values.value ?? "Value")}${end}</strong></div>`;
  }

  if (["Table", "TableBody", "TableCell", "TableContainer", "TableFooter", "TableHead", "TablePagination", "TableRow", "TableSortLabel"].includes(name)) {
    return `<div class="mui-sample-table"><div><strong>Component</strong><strong>Status</strong></div><div><span>${escapeHtml(name)}</span><span>Ready</span></div></div>`;
  }

  if (["List", "ListItem", "ListItemButton", "ListItemText", "ListSubheader", "Menu", "MenuItem", "MenuList"].includes(name)) {
    return `<div class="mui-sample-list"><strong>${escapeHtml(name)}</strong><span>Primary item</span><span>Secondary item</span></div>`;
  }

  if (["Alert", "Snackbar", "SnackbarContent"].includes(name)) {
    return `<div class="mui-sample-alert"><strong>${escapeHtml(name)}</strong><span>System message preview</span></div>`;
  }

  if (lower.includes("dialog") || ["Modal", "Popover", "Popper", "Drawer", "SwipeableDrawer"].includes(name)) {
    return `<div class="mui-sample-overlay"><strong>${escapeHtml(name)}</strong><span>Overlay surface</span><button type="button">Action</button></div>`;
  }

  if (["LinearProgress", "Backdrop"].includes(name)) {
    return `<div class="mui-sample-progress"><span></span><strong>${escapeHtml(name)}</strong></div>`;
  }

  if (["Accordion", "AccordionSummary", "AccordionDetails", "AccordionActions"].includes(name)) {
    return `<div class="mui-sample-accordion"><strong>${escapeHtml(name)}</strong><span>Expandable content region</span></div>`;
  }

  if (["Card", "CardActionArea", "CardActions", "CardContent", "CardHeader", "CardMedia", "Paper"].includes(name)) {
    return `<div class="mui-sample-surface"><strong>${escapeHtml(name)}</strong><span>Material surface preview</span></div>`;
  }

  if (["Tabs", "Tab", "BottomNavigationAction", "MobileStepper"].includes(name)) {
    return `<div class="mui-sample-navigation"><span>One</span><span class="is-active">${escapeHtml(name)}</span><span>Three</span></div>`;
  }

  if (["Grid", "Box", "Container", "Stack", "PigmentContainer", "PigmentGrid", "PigmentStack"].includes(name)) {
    return `<div class="mui-sample-layout"><span></span><span></span><span></span><span></span><strong>${escapeHtml(name)}</strong></div>`;
  }

  if (["TablePaginationActions"].includes(name)) {
    return `<div class="mui-sample-pagination"><span>‹</span><span>1</span><span>›</span></div>`;
  }

  if (["Divider"].includes(name)) {
    return `<div class="mui-sample-divider"><span>Above</span><i></i><span>Below</span></div>`;
  }

  if (["AlertTitle"].includes(name)) {
    return `<div class="mui-sample-alert"><strong>Alert title</strong><span>Supporting message</span></div>`;
  }

  if (["NoSsr", "Portal", "ClickAwayListener", "DefaultPropsProvider", "GlobalStyles", "CssBaseline", "ScopedCssBaseline", "InitColorSchemeScript", "Unstable_TrapFocus", "useMediaQuery"].includes(name)) {
    return `<div class="mui-sample-utility"><strong>${escapeHtml(name)}</strong><span>Behavior utility</span></div>`;
  }

  if (["Collapse", "Fade", "Grow", "Slide", "Zoom"].includes(name)) {
    return `<div class="mui-sample-transition"><strong>${escapeHtml(name)}</strong><span>Transition</span></div>`;
  }

  if (["FormControl", "FormGroup", "FormLabel", "FormHelperText", "InputLabel", "InputAdornment"].includes(name)) {
    return `<div class="mui-sample-form-piece"><strong>${escapeHtml(name)}</strong><span>Form building block</span></div>`;
  }

  if (["ListItemAvatar", "ListItemIcon", "ListItemSecondaryAction"].includes(name)) {
    return `<div class="mui-sample-list"><strong>${escapeHtml(name)}</strong><span>List slot</span><span>Trailing action</span></div>`;
  }

  if (["Typography"].includes(name)) {
    return `<div class="mui-sample-inline"><span>${escapeHtml(name)}</span><strong>Preview</strong></div>`;
  }

  return `<div class="mui-sample-generic"><strong>${escapeHtml(name)}</strong><span>${escapeHtml(group)} export</span></div>`;
}

function renderMuiComponentNavAndSections() {
  const navRoot = $("#muiNavGroups");
  const sectionRoot = $("#muiComponentSections");

  if (!navRoot || !sectionRoot) {
    return;
  }

  navRoot.innerHTML = muiComponentCatalog
    .map((group) => `
      <span class="nav-group-label">MUI ${escapeHtml(group.group)}</span>
      ${group.items
        .map((name) => `
          <button class="nav-item nav-item--mui" type="button" data-section="${muiSectionId(name)}">
            ${escapeHtml(name)}
          </button>
        `)
        .join("")}
    `)
    .join("");

  sectionRoot.innerHTML = muiComponentCatalog
    .flatMap((group) =>
      group.items.map((name) => {
        const isOriginal = originalFigmaComponents.has(name);
        const defaults = defaultControlValues(name);
        return `
          <section id="${muiSectionId(name)}" class="section" aria-labelledby="${muiSectionId(name)}-title">
            <div class="section-heading">
              <div>
                <p class="eyebrow">MUI ${escapeHtml(group.group)}</p>
                <h2 id="${muiSectionId(name)}-title">${escapeHtml(name)}</h2>
              </div>
              <span class="badge">${isOriginal ? "Original + MUI" : "MUI export"}</span>
            </div>
            <div class="component-layout">
              <div class="preview-panel">
                <div class="preview-toolbar">
                  <span>Canvas</span>
                  <span id="${muiSectionId(name)}-state">${escapeHtml(controlSummary(defaults))}</span>
                </div>
                <div class="preview-canvas mui-generated-canvas" id="${muiSectionId(name)}-preview">
                  <iframe
                    class="mui-generated-frame"
                    title="${escapeHtml(name)} live MUI preview"
                    data-src="${muiPreviewUrl(name, defaults)}"
                  ></iframe>
                </div>
              </div>

              <div class="controls-panel" aria-label="${escapeHtml(name)} controls">
                <div class="mui-generated-controls" data-component="${escapeHtml(name)}" data-group="${escapeHtml(group.group)}" data-target="${muiSectionId(name)}">
                  ${controlsMarkup(name, group.group, muiControlDefs(name))}
                </div>
                <div class="mui-api-source" id="${muiSectionId(name)}-api-source">Fallback controls</div>
              </div>
            </div>
          </section>
        `;
      }),
    )
    .join("");
}

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));
const lucideIcons = Array.isArray(window.lucideIconRegistry) ? window.lucideIconRegistry : [];

function cssValue(token) {
  return getComputedStyle(document.documentElement).getPropertyValue(token).trim();
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderAttrs(attrs) {
  return Object.entries(attrs)
    .map(([key, value]) => `${key}="${escapeHtml(value)}"`)
    .join(" ");
}

function renderIconChildren(nodes) {
  return nodes
    .map(([tag, attrs, children]) => {
      const childMarkup = Array.isArray(children) ? renderIconChildren(children) : "";
      return `<${tag} ${renderAttrs(attrs)}>${childMarkup}</${tag}>`;
    })
    .join("");
}

function renderIconSvg(icon) {
  return `
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >${renderIconChildren(icon.node)}</svg>
  `;
}

function findIcon(name) {
  return lucideIcons.find((icon) => icon.name === name);
}

function renderButtonIcon(name) {
  const icon = findIcon(name);
  return icon ? renderIconSvg(icon) : "";
}

function updateButton() {
  const variant = $("#variantControl").value;
  const color = $("#colorControl").value;
  const size = $("#sizeControl").value;
  const density = $("#densityControl").value;
  const state = $("#stateControl").value;
  const disabled = $("#disabledControl").checked;
  const loading = $("#loadingControl").checked;
  const leadingIcon = $("#leadingIconControl").checked;
  const trailingIcon = $("#trailingIconControl").checked;
  const leadingIconName = $("#leadingIconName").value.trim() || "save";
  const trailingIconName = $("#trailingIconName").value.trim() || "chevron-right";
  const preview = $("#buttonPreview");

  const radius = $("#radiusControl").value;
  preview.className = `ui-button ui-button--${variant} ui-button--${color} ui-button--${size} ui-button--${density}`;
  preview.style.setProperty("--button-radius", radius);
  if (state !== "enabled" && state !== "disabled") {
    preview.classList.add(`ui-button--preview-${state}`);
  }
  preview.classList.toggle("ui-button--loading", loading);
  preview.disabled = disabled || loading || state === "disabled";
  preview.setAttribute("aria-busy", loading ? "true" : "false");
  preview.innerHTML = `
    ${leadingIcon ? `<span class="ui-button__icon">${renderButtonIcon(leadingIconName)}</span>` : ""}
    <span class="ui-button__label">${color === "error" ? "Delete" : "Save changes"}</span>
    ${trailingIcon ? `<span class="ui-button__icon">${renderButtonIcon(trailingIconName)}</span>` : ""}
  `;
  $("#previewState").textContent = `${variant} / ${color} / ${size} / ${state}${disabled ? " / disabled" : ""}${loading ? " / loading" : ""}${leadingIcon ? " / icon-left" : ""}${trailingIcon ? " / icon-right" : ""}`;
}

function populateIconDatalist() {
  const options = lucideIcons.map((icon) => `<option value="${escapeHtml(icon.name)}">`).join("");
  ["#ibIconList", "#leadingIconList", "#trailingIconList", "#acIconList", "#selectIconList", "#tfIconList", "#bgLeadingIconList", "#bgTrailingIconList"].forEach((id) => {
    const el = $(id);
    if (el) el.innerHTML = options;
  });
}

function updateIconButton() {
  const variant = $("#ibVariantControl").value;
  const color = $("#ibColorControl").value;
  const size = $("#ibSizeControl").value;
  const state = $("#ibStateControl").value;
  const disabled = $("#ibDisabledControl").checked;
  const loading = $("#ibLoadingControl").checked;
  const iconName = $("#ibIconControl").value.trim() || "heart";
  const preview = $("#iconButtonPreview");

  const radius = $("#ibRadiusControl").value;
  preview.className = `ui-icon-button ui-icon-button--${variant} ui-icon-button--${color} ui-icon-button--${size}`;
  preview.style.setProperty("--icon-button-radius", radius);
  if (state !== "enabled" && state !== "disabled") {
    preview.classList.add(`ui-icon-button--preview-${state}`);
  }
  preview.classList.toggle("ui-icon-button--loading", loading);
  preview.disabled = disabled || loading || state === "disabled";
  preview.setAttribute("aria-busy", loading ? "true" : "false");
  preview.setAttribute("aria-label", iconName);
  preview.innerHTML = `<span class="ui-icon-button__icon">${renderButtonIcon(iconName)}</span>`;
  $("#iconButtonPreviewState").textContent = `${variant} / ${color} / ${size} / ${state}${disabled ? " / disabled" : ""}${loading ? " / loading" : ""}`;
}

function updateButtonGroup() {
  const variant = $("#bgVariantControl").value;
  const color = $("#bgColorControl").value;
  const orientation = $("#bgOrientationControl").value;
  const size = $("#bgSizeControl").value;
  const state = $("#bgStateControl").value;
  const disabled = $("#bgDisabledControl").checked;
  const count = parseInt($("#bgCountControl").value, 10);
  const radius = $("#bgRadiusControl").value;
  const preview = $("#bgPreview");

  const isDisabled = disabled || state === "disabled";
  const labels = ["One", "Two", "Three", "Four", "Five"];
  const leadingIcon = $("#bgLeadingIconControl").checked;
  const trailingIcon = $("#bgTrailingIconControl").checked;
  const leadingIconName = $("#bgLeadingIconName").value.trim() || "save";
  const trailingIconName = $("#bgTrailingIconName").value.trim() || "chevron-right";

  preview.className = [
    "ui-button-group",
    `ui-button-group--${variant}`,
    `ui-button-group--${color}`,
    `ui-button-group--${orientation}`,
    `ui-button-group--${size}`,
    isDisabled ? "ui-button-group--disabled" : "",
  ]
    .filter(Boolean)
    .join(" ");

  preview.style.setProperty("--button-group-radius", radius);

  if (state !== "enabled" && state !== "disabled") {
    preview.classList.add(`ui-button-group--preview-${state}`);
  }

  preview.innerHTML = labels
    .slice(0, count)
    .map(
      (label) => `
      <button
        class="ui-button ui-button--${variant} ui-button--${color} ui-button--${size} ui-button--comfortable"
        type="button"
        ${isDisabled ? "disabled" : ""}
        aria-disabled="${isDisabled}"
      >
        ${leadingIcon ? `<span class="ui-button__icon">${renderButtonIcon(leadingIconName)}</span>` : ""}
        <span class="ui-button__label">${label}</span>
        ${trailingIcon ? `<span class="ui-button__icon">${renderButtonIcon(trailingIconName)}</span>` : ""}
      </button>
    `
    )
    .join("");

  $("#bgPreviewState").textContent = [
    variant,
    color,
    orientation,
    size,
    state,
    isDisabled && state !== "disabled" ? "disabled" : "",
  ]
    .filter(Boolean)
    .join(" / ");
}

function updateCheckbox() {
  const color = $("#cbColorControl").value;
  const size = $("#cbSizeControl").value;
  const state = $("#cbStateControl").value;
  const checked = $("#cbCheckedControl").checked;
  const indeterminate = $("#cbIndeterminateControl").checked;
  const disabled = $("#cbDisabledControl").checked;

  const isDisabled = disabled || state === "disabled";
  const preview = $("#checkboxPreview");
  const input = $("#checkboxPreviewInput");

  preview.className = [
    "ui-checkbox",
    `ui-checkbox--${color}`,
    `ui-checkbox--${size}`,
    indeterminate ? "ui-checkbox--indeterminate" : "",
    isDisabled ? "ui-checkbox--disabled" : "",
    state !== "enabled" && state !== "disabled" ? `ui-checkbox--preview-${state}` : "",
  ]
    .filter(Boolean)
    .join(" ");

  input.checked = indeterminate ? false : checked;
  input.indeterminate = indeterminate;
  input.disabled = isDisabled;

  const stateLabel = [
    color,
    size,
    state,
    checked && !indeterminate ? "checked" : "",
    indeterminate ? "indeterminate" : "",
    isDisabled && state !== "disabled" ? "disabled" : "",
  ]
    .filter(Boolean)
    .join(" / ");
  $("#cbPreviewState").textContent = stateLabel;
}

function updateRadio() {
  const color    = $("#radioColorControl").value;
  const size     = $("#radioSizeControl").value;
  const state    = $("#radioStateControl").value;
  const checked  = $("#radioCheckedControl").checked;
  const disabled = $("#radioDisabledControl").checked;

  const isDisabled = disabled || state === "disabled";
  const preview    = $("#radioPreview");
  const input      = $("#radioPreviewInput");

  preview.className = [
    "ui-radio",
    `ui-radio--${color}`,
    `ui-radio--${size}`,
    isDisabled ? "ui-radio--disabled" : "",
    state !== "enabled" && state !== "disabled" ? `ui-radio--preview-${state}` : "",
  ].filter(Boolean).join(" ");

  input.checked  = checked;
  input.disabled = isDisabled;

  $("#radioPreviewState").textContent = [
    color,
    size,
    state,
    checked   ? "checked"  : "",
    isDisabled && state !== "disabled" ? "disabled" : "",
  ].filter(Boolean).join(" / ");
}

function updateFormGroup() {
  const state = $("#fgStateControl").value;
  const itemCount = parseInt($("#fgItemsControl").value, 10);
  const layout = $("#fgLayoutControl").value;
  const size = $("#fgSizeControl").value;
  const color = $("#fgColorControl").value;
  const checkedMode = $("#fgCheckedControl").value;
  const showLabel = $("#fgShowLabelControl").checked;
  const showHelper = $("#fgShowHelperControl").checked;

  const isDisabled = state === "disabled";
  const isError = state === "error";

  // Resolve which indices are checked
  function isChecked(i) {
    if (isDisabled) return false;
    if (checkedMode === "none") return false;
    if (checkedMode === "all") return true;
    if (checkedMode === "first") return i === 0;
    if (checkedMode === "half") return i < Math.ceil(itemCount / 2);
    return false;
  }

  // FormLabel
  const labelEl = $("#fgLabel");
  labelEl.className = [
    "ui-form-label",
    isDisabled ? "ui-form-label--disabled" : "",
    isError ? "ui-form-label--error" : "",
  ].filter(Boolean).join(" ");
  labelEl.style.display = showLabel ? "" : "none";

  // FormGroup
  const groupEl = $("#fgGroup");
  groupEl.className = [
    "ui-form-group",
    layout === "row" ? "ui-form-group--row" : "",
  ].filter(Boolean).join(" ");

  // Build items
  const checkboxColor = isDisabled ? "default" : color;
  const items = Array.from({ length: itemCount }, (_, i) => {
    const checked = isChecked(i);
    return `
      <label class="ui-form-control-label ui-form-control-label--end${isDisabled ? " ui-form-control-label--disabled" : ""}">
        <span class="ui-checkbox ui-checkbox--${checkboxColor} ui-checkbox--${size}${isDisabled ? " ui-checkbox--disabled" : ""}">
          <span class="ui-checkbox__ripple">
            <input type="checkbox" class="ui-checkbox__input"${checked ? " checked" : ""}${isDisabled ? " disabled" : ""} />
            <span class="ui-checkbox__box" aria-hidden="true"></span>
          </span>
        </span>
        <span class="ui-form-control-label__label">Label</span>
      </label>
    `;
  });
  groupEl.innerHTML = items.join("");

  // FormHelperText
  const helperEl = $("#fgHelperText");
  helperEl.className = [
    "ui-form-helper-text",
    isDisabled ? "ui-form-helper-text--disabled" : "",
    isError ? "ui-form-helper-text--error" : "",
  ].filter(Boolean).join(" ");
  helperEl.style.display = showHelper ? "" : "none";

  // State label
  $("#fgPreviewState").textContent = [
    state,
    `${itemCount} items`,
    size,
    layout,
    checkedMode === "none" ? "unchecked" : checkedMode + " checked",
  ].filter(Boolean).join(" / ");
}

// ─── RadioGroup ─────────────────────────────────────────────────────────────

function updateRadioGroup() {
  const state       = $("#rgStateControl").value;       // enabled | disabled | error
  const itemCount   = parseInt($("#rgItemsControl").value, 10); // 3 | 5
  const layout      = $("#rgLayoutControl").value;      // column | row
  const size        = $("#rgSizeControl").value;        // small | medium | large
  const color       = $("#rgColorControl").value;       // primary | secondary | error | …
  const selectedIdx = parseInt($("#rgSelectedControl").value, 10); // 0-4 | -1 = none
  const showLabel   = $("#rgShowLabelControl").checked;
  const showHelper  = $("#rgShowHelperControl").checked;

  const isDisabled = state === "disabled";
  const isError    = state === "error";

  // FormLabel
  const labelEl = $("#rgLabel");
  labelEl.className = [
    "ui-form-label",
    isDisabled ? "ui-form-label--disabled" : "",
    isError    ? "ui-form-label--error"    : "",
  ].filter(Boolean).join(" ");
  labelEl.style.display = showLabel ? "" : "none";

  // RadioGroup container
  const groupEl = $("#rgGroup");
  groupEl.className = [
    "ui-radio-group",
    layout === "row" ? "ui-radio-group--row" : "",
  ].filter(Boolean).join(" ");

  // Build FCL Radio items — single-select: only selectedIdx is checked
  const radioColor = isDisabled ? "default" : color;
  const items = Array.from({ length: itemCount }, (_, i) => {
    const checked = !isDisabled && i === selectedIdx;
    return `
      <label class="ui-form-control-label ui-form-control-label--end${isDisabled ? " ui-form-control-label--disabled" : ""}">
        <span class="ui-radio ui-radio--${radioColor} ui-radio--${size}${isDisabled ? " ui-radio--disabled" : ""}">
          <span class="ui-radio__ripple">
            <input type="radio" name="rg-preview" class="ui-radio__input"${checked ? " checked" : ""}${isDisabled ? " disabled" : ""} />
            <span class="ui-radio__circle" aria-hidden="true"></span>
          </span>
        </span>
        <span class="ui-form-control-label__label">Label</span>
      </label>
    `;
  });
  groupEl.innerHTML = items.join("");

  // FormHelperText
  const helperEl = $("#rgHelperText");
  helperEl.className = [
    "ui-form-helper-text",
    isDisabled ? "ui-form-helper-text--disabled" : "",
    isError    ? "ui-form-helper-text--error"    : "",
  ].filter(Boolean).join(" ");
  helperEl.style.display = showHelper ? "" : "none";

  // State label
  const selectedLabel = selectedIdx === -1 ? "none selected"
    : `item ${selectedIdx + 1} selected`;
  $("#rgPreviewState").textContent = [
    state,
    `${itemCount} items`,
    color,
    layout,
    selectedLabel,
  ].filter(Boolean).join(" / ");
}

// ─── Form Label ─────────────────────────────────────────────────────────────

function updateFormLabel() {
  const color    = $("#flColorControl").value;   // default|primary|secondary|error|warning|info|success
  const state    = $("#flStateControl").value;   // enabled|disabled|error
  const text     = $("#flTextControl").value || "Label";
  const preview  = $("#flPreview");

  preview.className = [
    "ui-form-label",
    color !== "default"                              ? `ui-form-label--${color}` : "",
    color === "default" && state === "error"         ? "ui-form-label--error"    : "",
    state === "disabled"                             ? "ui-form-label--disabled" : "",
  ].filter(Boolean).join(" ");

  preview.textContent = text;

  $("#flPreviewState").textContent = [
    color !== "default" ? color : "default",
    state === "disabled" ? "disabled" : state === "error" && color === "default" ? "error" : "enabled",
  ].join(" / ");
}

// ─── Input Label ─────────────────────────────────────────────────────────────

function updateInputLabel() {
  const color    = $("#ilColorControl").value;
  const state    = $("#ilStateControl").value;
  const text     = $("#ilTextControl").value || "Label";
  const preview  = $("#ilPreview");

  preview.className = [
    "ui-input-label",
    color !== "default"                              ? `ui-input-label--${color}` : "",
    color === "default" && state === "error"         ? "ui-input-label--error"    : "",
    state === "disabled"                             ? "ui-input-label--disabled" : "",
  ].filter(Boolean).join(" ");

  preview.textContent = text;

  $("#ilPreviewState").textContent = [
    color !== "default" ? color : "default",
    state === "disabled" ? "disabled" : state === "error" && color === "default" ? "error" : "enabled",
  ].join(" / ");
}

// ─── Form Helper Text ────────────────────────────────────────────────────────

function updateFormHelperText() {
  const state    = $("#fhtStateControl").value;   // enabled|disabled|error
  const text     = $("#fhtTextControl").value || "Helper text";
  const preview  = $("#fhtPreview");

  preview.className = [
    "ui-form-helper-text",
    state === "error"    ? "ui-form-helper-text--error"    : "",
    state === "disabled" ? "ui-form-helper-text--disabled" : "",
  ].filter(Boolean).join(" ");

  preview.textContent = text;
  $("#fhtPreviewState").textContent = state;
}

// ─── Switch helpers ───────────────────────────────────────────────────────────

/**
 * Build the raw HTML for a single .ui-switch element.
 * @param {string} color   primary|secondary|error|warning|info|success|default
 * @param {string} size    medium|small
 * @param {boolean} checked
 * @param {boolean} disabled
 * @param {boolean} hovered
 */
function buildSwitchHTML(color, size, checked, disabled, hovered) {
  const cls = [
    "ui-switch",
    `ui-switch--${size}`,
    color !== "default" ? `ui-switch--${color}` : "",
    checked  ? "ui-switch--checked"  : "",
    disabled ? "ui-switch--disabled" : "",
    hovered  ? "ui-switch--hovered"  : "",
  ].filter(Boolean).join(" ");

  return `<div class="${cls}" role="switch" aria-checked="${checked}">
    <div class="ui-switch__track"></div>
    <div class="ui-switch__knob-wrap"><div class="ui-switch__thumb"></div></div>
  </div>`;
}

/**
 * Build the HTML for a SwitchFormControlLabel (switch + label).
 */
function buildSwitchFCLHTML(placement, color, size, checked, disabled, hovered, labelText) {
  const isColumn   = placement === "top" || placement === "bottom";
  const isReversed = placement === "start" || placement === "top";
  const cls = [
    "ui-switch-fcl",
    isColumn           ? "ui-switch-fcl--column" : "",
    placement === "start" ? "ui-switch-fcl--start" : "",
    disabled           ? "ui-switch-fcl--disabled" : "",
  ].filter(Boolean).join(" ");

  const sw    = buildSwitchHTML(color, size, checked, disabled, hovered);
  const label = `<span class="ui-switch-fcl__label">${labelText}</span>`;

  return `<label class="${cls}">
    ${isReversed ? label : sw}
    ${isReversed ? sw    : label}
  </label>`;
}

// ─── Switch ───────────────────────────────────────────────────────────────────

function updateSwitch() {
  const color    = $("#swColorControl").value;
  const size     = $("#swSizeControl").value;
  const state    = $("#swStateControl").value;
  const checked  = $("#swCheckedControl").checked;
  const disabled = state === "disabled";
  const hovered  = state === "hovered";

  $("#swPreview").innerHTML = buildSwitchHTML(color, size, checked, disabled, hovered);

  $("#swPreviewState").textContent = [
    color,
    size,
    checked ? "checked" : "unchecked",
    state,
  ].join(" / ");
}

// ─── Switch FCL ───────────────────────────────────────────────────────────────

function updateSwitchFCL() {
  const placement = $("#sfclPlacementControl").value;
  const color     = $("#sfclColorControl").value;
  const size      = $("#sfclSizeControl").value;
  const state     = $("#sfclStateControl").value;
  const checked   = $("#sfclCheckedControl").checked;
  const labelText = $("#sfclLabelControl").value || "Label";
  const disabled  = state === "disabled";
  const hovered   = state === "hovered";

  $("#sfclPreview").innerHTML = buildSwitchFCLHTML(
    placement, color, size, checked, disabled, hovered, labelText
  );

  $("#sfclPreviewState").textContent = [
    placement,
    color,
    size,
    checked ? "checked" : "unchecked",
    state,
  ].join(" / ");
}

// ─── Switch Group ─────────────────────────────────────────────────────────────

function updateSwitchGroup() {
  const state      = $("#sgStateControl").value;      // enabled|disabled|error
  const countStr   = $("#sgCountControl").value;
  const color      = $("#sgColorControl").value;
  const checkedSel = $("#sgCheckedControl").value;    // none|first|half|all
  const row        = $("#sgRowControl").checked;
  const showLabel  = $("#sgShowLabelControl").checked;
  const showHelper = $("#sgShowHelperControl").checked;
  const labelText  = $("#sgLabelControl").value || "Label";
  const helperText = $("#sgHelperControl").value || "Helper text";

  const count    = parseInt(countStr, 10);
  const disabled = state === "disabled";
  const error    = state === "error";

  // Determine checked indices
  let checkedIndices = [];
  if (checkedSel === "first") checkedIndices = [0];
  else if (checkedSel === "half") checkedIndices = Array.from({ length: Math.ceil(count / 2) }, (_, i) => i);
  else if (checkedSel === "all") checkedIndices = Array.from({ length: count }, (_, i) => i);
  // "none" → empty

  // Effective color: force error when state=error
  const effectiveColor = error ? "error" : color;

  // Build items
  const items = Array.from({ length: count }, (_, i) =>
    buildSwitchFCLHTML("end", effectiveColor, "medium", checkedIndices.includes(i), disabled, false, "Label")
  ).join("\n");

  const groupCls = [
    "ui-switch-group",
    row      ? "ui-switch-group--row"      : "",
    disabled ? "ui-switch-group--disabled" : "",
    error    ? "ui-switch-group--error"    : "",
  ].filter(Boolean).join(" ");

  const labelHtml  = showLabel  ? `<span class="ui-switch-group__label">${labelText}</span>` : "";
  const helperHtml = showHelper ? `<span class="ui-switch-group__helper">${helperText}</span>` : "";

  $("#sgPreview").innerHTML = `<div class="${groupCls}">${labelHtml}${items}${helperHtml}</div>`;

  $("#sgPreviewState").textContent = [
    state,
    `${count} items`,
    effectiveColor,
    row ? "row" : "column",
  ].join(" / ");
}

// ─── Slider ───────────────────────────────────────────────────────────────────

function updateSlider() {
  const color       = $("#slColorControl").value;         // primary | secondary
  const size        = $("#slSizeControl").value;          // medium | small
  const variant     = $("#slVariantControl").value;       // continuous | marks | range
  const state       = $("#slStateControl").value;         // enabled | hovered | disabled
  const showTooltip = $("#slTooltipControl").checked;
  const showValues  = $("#slValuesControl").checked;
  const value       = parseInt($("#slValueControl").value, 10);
  const valueLow    = parseInt($("#slValueLowControl").value, 10);
  const valueHigh   = parseInt($("#slValueHighControl").value, 10);
  const marksCount  = parseInt($("#slMarksControl").value, 10);

  const isRange  = variant === "range";
  const hasMarks = variant === "marks";

  // Live-update value displays
  $("#slValueDisplay").textContent    = value;
  $("#slValueLowDisplay").textContent  = valueLow;
  $("#slValueHighDisplay").textContent = valueHigh;

  // Show/hide context-sensitive control rows
  $("#slSingleValueRow").style.display = isRange ? "none" : "";
  $("#slLowValueRow").style.display    = isRange ? ""     : "none";
  $("#slHighValueRow").style.display   = isRange ? ""     : "none";
  $("#slMarksRow").style.display       = hasMarks ? ""    : "none";

  // Clamp low ≤ high for range
  const lo = Math.min(valueLow, valueHigh);
  const hi = Math.max(valueLow, valueHigh);

  // ── Percentage helper ──────────────────────────────────────────────────
  const pct = (v) => `${v}%`; // min=0, max=100, so pct == value

  // ── Track geometry ─────────────────────────────────────────────────────
  const trackLeft  = isRange ? pct(lo)     : "0";
  const trackWidth = isRange ? pct(hi - lo) : pct(value);

  // ── Marks HTML ────────────────────────────────────────────────────────
  let marksHtml = "";
  if (hasMarks) {
    for (let i = 0; i < marksCount; i++) {
      const mv       = (i / (marksCount - 1)) * 100;
      const inTrack  = mv <= value;
      const inClass  = inTrack ? " ui-slider__mark--in-track" : "";
      marksHtml += `<div class="ui-slider__mark${inClass}" style="left:${mv.toFixed(2)}%"></div>`;
    }
  }

  // ── Tooltip builder ───────────────────────────────────────────────────
  const tooltip = (v) =>
    showTooltip
      ? `<div class="ui-slider__tooltip"><div class="ui-slider__tooltip-bubble">${v}</div><div class="ui-slider__tooltip-arrow"></div></div>`
      : "";

  // ── Thumbs HTML ───────────────────────────────────────────────────────
  const thumbsHtml = isRange
    ? `<div class="ui-slider__thumb" style="left:${pct(lo)}">${tooltip(lo)}</div>
       <div class="ui-slider__thumb" style="left:${pct(hi)}">${tooltip(hi)}</div>`
    : `<div class="ui-slider__thumb" style="left:${pct(value)}">${tooltip(value)}</div>`;

  // ── Wrapper class ─────────────────────────────────────────────────────
  const cls = [
    "ui-slider",
    `ui-slider--${size}`,
    color !== "primary" ? `ui-slider--${color}` : "",
    state === "disabled" ? "ui-slider--disabled" : "",
    state === "hovered"  ? "ui-slider--hovered"  : "",
  ].filter(Boolean).join(" ");

  // ── Values row ────────────────────────────────────────────────────────
  const valuesHtml = showValues
    ? `<div class="ui-slider__values"><span class="ui-slider__value-label">0</span><span class="ui-slider__value-label">100</span></div>`
    : "";

  // ── Inject into preview ───────────────────────────────────────────────
  // Give extra top-padding when tooltip is visible so it isn't clipped
  const canvas = $("#slPreviewCanvas");
  canvas.style.paddingTop = showTooltip ? "56px" : "24px";

  canvas.innerHTML = `
    <div style="width:100%;">
      <div class="${cls}">
        <div class="ui-slider__rail"></div>
        <div class="ui-slider__track" style="left:${trackLeft};width:${trackWidth};"></div>
        ${marksHtml}
        ${thumbsHtml}
      </div>
      ${valuesHtml}
    </div>
  `;

  // ── State label ───────────────────────────────────────────────────────
  $("#slPreviewState").textContent = [
    color,
    size,
    variant,
    state,
    showTooltip ? "tooltip" : "",
  ].filter(Boolean).join(" / ");
}

function updateFormControlLabel() {
  const placement = $("#fclPlacementControl").value;
  const color = $("#fclColorControl").value;
  const size = $("#fclSizeControl").value;
  const labelText = $("#fclLabelControl").value || "Label";
  const checked = $("#fclCheckedControl").checked;
  const indeterminate = $("#fclIndeterminateControl").checked;
  const disabled = $("#fclDisabledControl").checked;

  const fclPreview = $("#fclPreview");

  // Root label classes
  fclPreview.className = [
    "ui-form-control-label",
    `ui-form-control-label--${placement}`,
    disabled ? "ui-form-control-label--disabled" : "",
  ]
    .filter(Boolean)
    .join(" ");

  // Rebuild inner HTML so order changes with placement
  const checkboxHTML = `
    <span class="ui-checkbox ui-checkbox--${color} ui-checkbox--${size}${indeterminate ? " ui-checkbox--indeterminate" : ""}${disabled ? " ui-checkbox--disabled" : ""}">
      <span class="ui-checkbox__ripple">
        <input type="checkbox" id="fclInput" class="ui-checkbox__input"${checked && !indeterminate ? " checked" : ""}${disabled ? " disabled" : ""} />
        <span class="ui-checkbox__box" aria-hidden="true"></span>
      </span>
    </span>
  `;
  const labelHTML = `<span class="ui-form-control-label__label">${escapeHtml(labelText)}</span>`;

  // end/bottom: control first; start/top: label first
  const controlFirst = placement === "end" || placement === "bottom";
  fclPreview.innerHTML = controlFirst
    ? checkboxHTML + labelHTML
    : labelHTML + checkboxHTML;

  // Set indeterminate imperatively after render (no HTML attribute for it)
  const input = fclPreview.querySelector(".ui-checkbox__input");
  if (input) input.indeterminate = indeterminate;

  $("#fclPreviewState").textContent = [
    placement,
    color,
    size,
    disabled ? "disabled" : "enabled",
    checked && !indeterminate ? "checked" : "",
    indeterminate ? "indeterminate" : "",
  ]
    .filter(Boolean)
    .join(" / ");
}

// ─── Form Control Label · Radio ─────────────────────────────────────────────

function updateFclRadio() {
  const placement = $("#fclrPlacementControl").value;  // end | start | top | bottom
  const color     = $("#fclrColorControl").value;       // primary | secondary | error | …
  const size      = $("#fclrSizeControl").value;        // small | medium | large
  const labelText = $("#fclrLabelControl").value || "Label";
  const checked   = $("#fclrCheckedControl").checked;
  const disabled  = $("#fclrDisabledControl").checked;

  const fclrPreview = $("#fclrPreview");

  // Root label element classes
  fclrPreview.className = [
    "ui-form-control-label",
    `ui-form-control-label--${placement}`,
    disabled ? "ui-form-control-label--disabled" : "",
  ]
    .filter(Boolean)
    .join(" ");

  // Radio control HTML (mirrors Radio.tsx structure)
  const radioHTML = `
    <span class="ui-radio ui-radio--${color} ui-radio--${size}${disabled ? " ui-radio--disabled" : ""}">
      <span class="ui-radio__ripple">
        <input type="radio" class="ui-radio__input"${checked ? " checked" : ""}${disabled ? " disabled" : ""} />
        <span class="ui-radio__circle" aria-hidden="true"></span>
      </span>
    </span>
  `;
  const labelHTML = `<span class="ui-form-control-label__label">${escapeHtml(labelText)}</span>`;

  // end / bottom → control first; start / top → label first
  const controlFirst = placement === "end" || placement === "bottom";
  fclrPreview.innerHTML = controlFirst
    ? radioHTML + labelHTML
    : labelHTML + radioHTML;

  $("#fclrPreviewState").textContent = [
    placement,
    color,
    size,
    disabled ? "disabled" : "enabled",
    checked ? "checked" : "",
  ]
    .filter(Boolean)
    .join(" / ");
}

// ─── Star / Rating SVG paths (MUI StarSharp + StarBorderSharp) ──────────────

const STAR_FILLED_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" style="display:block;width:100%;height:100%;"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27z"/></svg>`;
const STAR_OUTLINE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" style="display:block;width:100%;height:100%;"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"/></svg>`;

/**
 * Build a single star's innerHTML string.
 * @param {string} active  "full" | "half" | "empty"
 * @param {string} size    "small" | "medium" | "large"
 * @param {boolean} [hovered]  adds ui-star--hovered modifier
 */
function buildStarHTML(active, size, hovered = false) {
  const classes = ["ui-star", `ui-star--${size}`, `ui-star--${active}`, hovered ? "ui-star--hovered" : ""].filter(Boolean).join(" ");
  if (active === "full") {
    return `<span class="${classes}">${STAR_FILLED_SVG}</span>`;
  }
  if (active === "half") {
    // Base outline (full star, grey) + left-half filled overlay (gold)
    return `<span class="${classes}">` +
      `<svg class="ui-star__base-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" style="display:block;width:100%;height:100%;"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"/></svg>` +
      `<span class="ui-star__half-fill"><svg class="ui-star__icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" style="display:block;width:200%;height:100%;"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27z"/></svg></span>` +
      `</span>`;
  }
  // empty
  return `<span class="${classes}">${STAR_OUTLINE_SVG}</span>`;
}

/**
 * Given a 1-based star position and a rating value, return "full" | "half" | "empty".
 * @param {number} starPos   1-based index of this star (1…max)
 * @param {number} value     current rating value
 * @param {number} precision 1 or 0.5
 */
function resolveStarState(starPos, value, precision) {
  if (value >= starPos) return "full";
  if (precision === 0.5 && value >= starPos - 0.5) return "half";
  return "empty";
}

// ─── Star section ────────────────────────────────────────────────────────────

function updateStar() {
  const active  = $("#starActiveControl").value;   // full | half | empty
  const size    = $("#starSizeControl").value;     // small | medium | large
  const hovered = $("#starHoveredControl").checked;

  $("#starPreview").innerHTML = buildStarHTML(active, size, hovered);

  $("#starPreviewState").textContent = [active, size, hovered ? "hovered" : ""].filter(Boolean).join(" / ");
}

// ─── Rating section ──────────────────────────────────────────────────────────

function updateRating() {
  const value     = parseFloat($("#ratingValueControl").value);
  const size      = $("#ratingSizeControl").value;
  const precision = parseFloat($("#ratingPrecisionControl").value); // 1 or 0.5
  const disabled  = $("#ratingDisabledControl").checked;
  const readonly  = $("#ratingReadOnlyControl").checked;
  const max       = 5;

  // Snap value to precision
  const snapped = precision === 0.5 ? Math.round(value * 2) / 2 : Math.round(value);

  // Update the display label
  $("#ratingValueDisplay").textContent = snapped;

  // Container classes
  const preview = $("#ratingPreview");
  preview.className = [
    "ui-rating",
    `ui-rating--${size}`,
    disabled  ? "ui-rating--disabled"  : "",
    readonly  ? "ui-rating--read-only" : "",
    (!disabled && !readonly) ? "ui-rating--interactive" : "",
  ].filter(Boolean).join(" ");
  preview.setAttribute("aria-label", `${snapped} out of ${max} stars`);

  // Build 5 stars
  preview.innerHTML = Array.from({ length: max }, (_, i) =>
    buildStarHTML(resolveStarState(i + 1, snapped, precision), size)
  ).join("");

  // State label
  $("#ratingPreviewState").textContent = [
    `${snapped}/${max}`,
    size,
    disabled ? "disabled" : readonly ? "read-only" : "interactive",
  ].join(" · ");
}

// ─── Cancel SVG used in chip delete buttons (inline, no external dep) ───
const CANCEL_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="display:block;width:100%;height:100%;"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"/></svg>`;
const ADD_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="24" height="24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>`;
const INBOX_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="20" height="20"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5v-3h3.56c.69 1.19 1.97 2 3.45 2s2.75-.81 3.45-2H19v3zm0-5h-4.99c0 1.1-.9 2-2.01 2s-2.01-.9-2.01-2H5V5h14v9z"/></svg>`;
const ARROW_DOWN_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="20" height="20"><path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>`;
const ARROW_UP_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="20" height="20"><path d="M7.41 15.41 12 10.83l4.59 4.58L18 14l-6-6-6 6 1.41 1.41z"/></svg>`;
const CLEAR_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="18" height="18"><path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z"/></svg>`;

function updateFab() {
  const variant  = $("#fabVariantControl").value;   // "round" | "extended"
  const size     = $("#fabSizeControl").value;       // "small" | "medium" | "large"
  const color    = $("#fabColorControl").value;      // "default" | "primary" | "secondary" | "inherit"
  const label    = $("#fabLabelControl").value || "Label";
  const showIcon = $("#fabIconControl").checked;
  const disabled = $("#fabDisabledControl").checked;
  const preview  = $("#fabPreview");

  // Show/hide label row (only meaningful for Extended)
  $("#fabLabelRow").style.display = variant === "extended" ? "" : "none";

  const classes = [
    "ui-fab",
    `ui-fab--${variant}`,
    `ui-fab--${size}`,
    color !== "default" ? `ui-fab--${color}` : "",
    disabled ? "ui-fab--disabled" : "",
  ].filter(Boolean).join(" ");

  const iconHTML  = showIcon ? `<span class="ui-fab__icon">${ADD_SVG}</span>` : "";
  const labelHTML = variant === "extended" ? `<span class="ui-fab__label">${escapeHtml(label)}</span>` : "";

  const ariaLabel = variant === "round" ? ` aria-label="${escapeHtml(label)}"` : "";

  preview.innerHTML = `<button class="${classes}" type="button"${ariaLabel}${disabled ? " disabled" : ""}>${iconHTML}${labelHTML}</button>`;

  $("#fabPreviewState").textContent = [
    variant,
    size,
    color,
    variant === "extended" ? `"${label}"` : "",
    !showIcon ? "no icon" : "",
    disabled ? "disabled" : "",
  ].filter(Boolean).join(" / ");
}

function updateChip() {
  const size = $("#chipSizeControl").value;
  const color = $("#chipColorControl").value;
  const variant = $("#chipVariantControl").value;
  const label = $("#chipLabelControl").value || "Chip";
  const showDelete = $("#chipDeleteControl").checked;
  const showAvatar = $("#chipAvatarControl").checked;
  const clickable = $("#chipClickableControl").checked;
  const disabled = $("#chipDisabledControl").checked;
  const preview = $("#chipPreview");

  const classes = [
    "ui-chip",
    `ui-chip--${size}`,
    `ui-chip--${color}`,
    `ui-chip--${variant}`,
    clickable ? "ui-chip--clickable" : "",
    disabled ? "ui-chip--disabled" : "",
  ].filter(Boolean).join(" ");

  const avatarHTML = showAvatar
    ? `<div class="ui-chip__avatar">OP</div>`
    : "";

  const deleteBtn = showDelete
    ? `<button class="ui-chip__delete" type="button" aria-label="Remove" tabindex="${disabled ? -1 : 0}">${CANCEL_SVG}</button>`
    : "";

  preview.innerHTML = `
    <div class="${classes}"${clickable ? ' role="button" tabindex="0"' : ""}>
      ${avatarHTML}
      <span class="ui-chip__label">${escapeHtml(label)}</span>
      ${deleteBtn}
    </div>
  `;

  $("#chipPreviewState").textContent = [
    size,
    color,
    variant,
    showAvatar ? "avatar" : "",
    showDelete ? "deletable" : "",
    clickable ? "clickable" : "",
    disabled ? "disabled" : "",
  ].filter(Boolean).join(" / ");
}

function updateMenuItem() {
  const label        = $("#miLabelControl").value || "Menu Item";
  const state        = $("#miStateControl").value;
  const dense        = $("#miDenseControl").checked;
  const divider      = $("#miDividerControl").checked;
  const showIcon     = $("#miIconControl").checked;
  const rightText    = $("#miRightTextControl").value.trim();
  const disGutters   = $("#miDisableGuttersControl").checked;
  const preview      = $("#menuItemPreview");

  const isSelected = state === "selected";
  const isDisabled = state === "disabled";

  const classes = [
    "ui-menu-item",
    dense       ? "ui-menu-item--dense"      : "",
    isSelected  ? "ui-menu-item--selected"   : "",
    isDisabled  ? "ui-menu-item--disabled"   : "",
    divider     ? "ui-menu-item--divider"    : "",
    disGutters  ? "ui-menu-item--no-gutters" : "",
  ].filter(Boolean).join(" ");

  const iconHTML  = showIcon  ? `<span class="ui-menu-item__icon">${INBOX_SVG}</span>` : "";
  const rightHTML = rightText ? `<span class="ui-menu-item__right-text">${escapeHtml(rightText)}</span>` : "";

  preview.innerHTML = `<li class="${classes}" role="menuitem" aria-selected="${isSelected}" aria-disabled="${isDisabled}">${iconHTML}${escapeHtml(label)}${rightHTML}</li>`;

  $("#menuItemPreviewState").textContent = [
    state,
    dense      ? "dense"        : "",
    divider    ? "divider"      : "",
    showIcon   ? "icon"         : "",
    disGutters ? "no-gutters"   : "",
    rightText  ? `right:"${rightText}"` : "",
  ].filter(Boolean).join(" / ");
}

function updateMenu() {
  const count       = parseInt($("#menuCountControl").value, 10);
  const selectedIdx = parseInt($("#menuSelectedControl").value, 10);
  const dividerMode = $("#menuDividerControl").value;       // "none"|"first"|"all"
  const autoWidth   = $("#menuAutoWidthControl").checked;
  const maxHeight   = $("#menuMaxHeightControl").checked;
  const dense       = $("#menuDenseControl").checked;
  const showIcon    = $("#menuIconControl").checked;
  const rightText   = $("#menuRightTextControl").value.trim();

  const preview = $("#menuPreview");

  // ── Paper classes ──────────────────────────────────────────────────────────
  preview.className = [
    "ui-menu",
    autoWidth ? "ui-menu--auto-width" : "ui-menu--fixed-width",
    maxHeight ? "ui-menu--max-height" : "",
  ].filter(Boolean).join(" ");

  // ── MenuList classes ───────────────────────────────────────────────────────
  const list = preview.querySelector(".ui-menu-list");
  list.className = [
    "ui-menu-list",
    dense ? "ui-menu-list--dense" : "",
  ].filter(Boolean).join(" ");

  // ── Items ──────────────────────────────────────────────────────────────────
  const iconHTML  = showIcon  ? `<span class="ui-menu-item__icon">${INBOX_SVG}</span>` : "";
  const rightHTML = rightText ? `<span class="ui-menu-item__right-text">${escapeHtml(rightText)}</span>` : "";

  const labels = Array.from({ length: count }, (_, i) => `Menu Item ${i + 1}`);
  list.innerHTML = labels.map((label, i) => {
    const isSelected = i === selectedIdx;
    const isLast     = i === labels.length - 1;
    const hasDivider =
      dividerMode === "all"   ? !isLast :
      dividerMode === "first" ? i === 0  : false;
    const classes = [
      "ui-menu-item",
      isSelected ? "ui-menu-item--selected" : "",
      hasDivider ? "ui-menu-item--divider"  : "",
    ].filter(Boolean).join(" ");
    return `<li class="${classes}" role="menuitem" aria-selected="${isSelected}">${iconHTML}${escapeHtml(label)}${rightHTML}</li>`;
  }).join("");

  // ── State label ────────────────────────────────────────────────────────────
  $("#menuPreviewState").textContent = [
    autoWidth ? "auto-width"  : "fixed-width",
    maxHeight ? "max-height"  : "",
    dense     ? "dense"       : "",
    `${count} items`,
    selectedIdx >= 0 ? `selected:${selectedIdx + 1}` : "",
    dividerMode !== "none" ? `dividers:${dividerMode}` : "",
  ].filter(Boolean).join(" / ");
}

function updateMenuList() {
  const count        = parseInt($("#mlCountControl").value, 10);
  const selectedIdx  = parseInt($("#mlSelectedControl").value, 10);
  const disabledIdx  = parseInt($("#mlDisabledControl").value, 10);
  const dense        = $("#mlDenseControl").checked;
  const disGutters   = $("#mlDisableGuttersControl").checked;
  const dividerMode  = $("#mlDividerControl").value; // "none" | "first" | "all"
  const showIcon     = $("#mlIconControl").checked;
  const rightText    = $("#mlRightTextControl").value.trim();

  // Update the <ul> classes (dense/disableGutters are list-level props)
  const list = $("#menuListPreview");
  list.className = [
    "ui-menu-list",
    dense      ? "ui-menu-list--dense"           : "",
    disGutters ? "ui-menu-list--disable-gutters" : "",
  ].filter(Boolean).join(" ");

  const iconHTML  = showIcon ? `<span class="ui-menu-item__icon">${INBOX_SVG}</span>` : "";
  const rightHTML = rightText ? `<span class="ui-menu-item__right-text">${escapeHtml(rightText)}</span>` : "";

  const labels = ["Menu Item", "Menu Item", "Menu Item", "Menu Item", "Menu Item"];
  const items = labels.slice(0, count);
  list.innerHTML = items.map((label, i) => {
    const isSelected = i === selectedIdx;
    const isDisabled = i === disabledIdx;
    const isLast     = i === items.length - 1;
    const hasDivider =
      dividerMode === "all"   ? !isLast :       // all except last
      dividerMode === "first" ? i === 0  : false;
    const classes = [
      "ui-menu-item",
      isSelected ? "ui-menu-item--selected" : "",
      isDisabled ? "ui-menu-item--disabled" : "",
      hasDivider ? "ui-menu-item--divider"  : "",
    ].filter(Boolean).join(" ");
    return `<li class="${classes}" role="menuitem" aria-selected="${isSelected}" aria-disabled="${isDisabled}">${iconHTML}${escapeHtml(label)}${rightHTML}</li>`;
  }).join("");

  $("#menuListPreviewState").textContent = [
    dense      ? "dense"         : "default",
    disGutters ? "no-gutters"    : "",
    `${count} items`,
    selectedIdx >= 0 ? `selected:${selectedIdx + 1}` : "",
    disabledIdx >= 0 ? `disabled:${disabledIdx + 1}` : "",
    dividerMode !== "none" ? `dividers:${dividerMode}` : "",
  ].filter(Boolean).join(" / ");
}

function updateAutocomplete() {
  const mode           = $("#acModeControl").value;
  const state          = $("#acStateControl").value;
  const size           = $("#acSizeControl").value;
  const inputValue     = $("#acValueControl").value.trim();      // free-text value
  const chipsCount     = parseInt($("#acChipsControl").value, 10);
  const labelText      = $("#acLabelControl").value || "Option";
  const placeholder    = "";
  const showStart      = $("#acStartAdornControl").checked;
  const startIconName  = $("#acStartIconControl").value.trim() || "search";
  const showHelper     = $("#acHelperShowControl").checked;
  const helperText     = $("#acHelperTextControl").value || "Helper text";
  const helperState    = $("#acHelperStateControl").value;       // "normal" | "error"
  const disabled       = $("#acDisabledControl").checked;

  const isOpen     = state === "open";
  const isMultiple = mode === "multiple";
  const isError    = helperState === "error";

  // "has value" drives the label float:
  //  • single mode  → non-empty input text
  //  • multiple     → at least one chip
  const hasValue = isMultiple ? chipsCount > 0 : inputValue !== "";

  // Root modifier classes
  const rootClasses = [
    "ui-autocomplete",
    `ui-autocomplete--${size}`,
    isOpen              ? "ui-autocomplete--open"              : "",
    hasValue            ? "ui-autocomplete--has-value"         : "",
    disabled            ? "ui-autocomplete--disabled"          : "",
    isMultiple          ? "ui-autocomplete--multiple"          : "",
    showStart           ? "ui-autocomplete--has-start-adornment" : "",
    isError             ? "ui-autocomplete--error"             : "",
  ].filter(Boolean).join(" ");

  const preview = $("#acPreview");
  preview.className = rootClasses;
  preview.style.width = "280px";

  // ── Start adornment ──────────────────────────────────────
  const startHTML = showStart
    ? `<div class="ui-autocomplete__start-adornment">${renderButtonIcon(startIconName)}</div>`
    : "";

  // ── Chips (multiple mode) ────────────────────────────────
  const chipLabels = Array.from({ length: isMultiple ? chipsCount : 0 }, () => "Chip");
  const chipsHTML = chipLabels.map(chip =>
    `<div class="ui-chip ui-chip--small ui-chip--default ui-chip--filled${disabled ? " ui-chip--disabled" : ""}">
      <span class="ui-chip__label">${chip}</span>
      <button class="ui-chip__delete" type="button" aria-label="Remove" tabindex="${disabled ? -1 : 0}">${CANCEL_SVG}</button>
    </div>`
  ).join("");

  // ── Input value & placeholder ────────────────────────────
  // In multiple mode the text box is for typing (filter), chips hold selections.
  // In single mode the text box holds the selected value.
  const inputVal = isMultiple ? "" : inputValue;

  // Placeholder: only visible when input is empty AND label is floating
  // (native `placeholder` attr handles this — shows only when input is empty)
  const placeholderAttr = placeholder ? ` placeholder="${escapeHtml(placeholder)}"` : "";

  // ── End adornment ────────────────────────────────────────
  const clearBtn = hasValue
    ? `<button class="ui-autocomplete__end-btn ui-autocomplete__clear-btn" type="button" aria-label="Clear"${disabled ? " disabled" : ""}>${CLEAR_SVG}</button>`
    : "";
  const arrowBtn = `<button class="ui-autocomplete__end-btn ui-autocomplete__arrow-btn" type="button" aria-label="${isOpen ? "Close" : "Open"}"${disabled ? " disabled" : ""}>${isOpen ? ARROW_UP_SVG : ARROW_DOWN_SVG}</button>`;

  // ── Dropdown ─────────────────────────────────────────────
  const options = ["Option 1", "Option 2", "Option 3"];
  const dropdownHTML = isOpen
    ? `<ul class="ui-autocomplete__dropdown" role="listbox" aria-label="${escapeHtml(labelText)}">
        ${options.map(opt => {
          const sel = !isMultiple && inputValue === opt;
          return `<li class="ui-menu-item${sel ? " ui-menu-item--selected" : ""}" role="option" aria-selected="${sel}">${escapeHtml(opt)}</li>`;
        }).join("")}
      </ul>`
    : "";

  // ── Fieldset / notch ─────────────────────────────────────
  const fieldsetHTML = `
    <fieldset class="ui-autocomplete__fieldset" aria-hidden="true">
      <legend class="ui-autocomplete__legend"><span>${escapeHtml(labelText)}</span></legend>
    </fieldset>`;

  // ── Helper text ──────────────────────────────────────────
  const helperHTML = showHelper
    ? `<p class="ui-autocomplete__helper-text${isError ? " ui-autocomplete__helper-text--error" : ""}${disabled ? " ui-autocomplete__helper-text--disabled" : ""}">${escapeHtml(helperText)}</p>`
    : "";

  // ── Assemble ─────────────────────────────────────────────
  // Dropdown lives inside .field (position:relative) so its
  // top:calc(100% + 4px) is from the field bottom, not the root.
  // Helper text is outside the field so it doesn't shift the dropdown.
  preview.innerHTML = `
    <div class="ui-autocomplete__field">
      <span class="ui-autocomplete__label">${escapeHtml(labelText)}</span>
      ${startHTML}
      <div class="ui-autocomplete__input-area">
        ${chipsHTML}
        <input
          class="ui-autocomplete__input"
          type="text"
          value="${escapeHtml(inputVal)}"
          ${placeholderAttr}
          ${disabled ? "disabled" : ""}
          aria-label="${escapeHtml(labelText)}"
        />
      </div>
      <div class="ui-autocomplete__end-adornment">
        ${clearBtn}
        ${arrowBtn}
      </div>
      ${fieldsetHTML}
      ${dropdownHTML}
    </div>
    ${helperHTML}
  `;

  // ── State label ──────────────────────────────────────────
  $("#acPreviewState").textContent = [
    mode,
    state,
    size,
    disabled ? "disabled" : isError ? "error" : "enabled",
    hasValue
      ? (isMultiple ? `${chipsCount} chip${chipsCount !== 1 ? "s" : ""}` : `"${inputValue}"`)
      : "no value",
    showStart ? `start:${startIconName}` : "",
  ].filter(Boolean).join(" / ");
}

const selectOptions = [
  { label: "Ten", value: "10" },
  { label: "Twenty", value: "20" },
  { label: "Thirty", value: "30" },
];

let selectWasOpen = false;

function updateSelect() {
  // ── Read controls ──────────────────────────────────────────────────────
  const variant   = $("#selectVariantControl").value;
  const size      = $("#selectSizeControl").value;
  const state     = $("#selectStateControl").value;
  const value     = $("#selectValueControl").value.trim();
  const open      = $("#selectOpenControl").checked;
  const showHelper = $("#selectHelperControl").checked;
  const showStart  = $("#selectStartAdornControl").checked;
  const startIconName = $("#selectStartIconControl").value.trim() || "mail";

  const preview   = $("#selectPreview");
  const hasValue  = Boolean(value);
  const disabled  = state === "disabled";
  const error     = state === "error";
  const isOpen    = open && !disabled;
  const label     = "Label";

  // ── Root classes ────────────────────────────────────────────────────────
  // Root carries .ui-autocomplete so ALL Autocomplete CSS applies.
  // .ui-select + .ui-select--<variant> overrides variant-specific appearance.
  preview.className = [
    "ui-autocomplete",
    "ui-select",
    `ui-select--${variant}`,
    isOpen           ? "ui-autocomplete--open"              : "",
    hasValue         ? "ui-autocomplete--has-value"          : "",
    disabled         ? "ui-autocomplete--disabled"           : "",
    error            ? "ui-autocomplete--error"              : "",
    size === "small" ? "ui-autocomplete--small"              : "",
    showStart        ? "ui-autocomplete--has-start-adornment": "",
  ].filter(Boolean).join(" ");
  preview.style.width = "280px";

  // ── Start adornment ────────────────────────────────────────────────────
  const startHTML = showStart
    ? `<div class="ui-autocomplete__start-adornment">${renderButtonIcon(startIconName)}</div>`
    : "";

  // ── Value display ───────────────────────────────────────────────────────
  // <div class="ui-autocomplete__input ui-select__value"> shares the EXACT
  // same CSS as Autocomplete's <input class="ui-autocomplete__input">.
  // Empty → show placeholder span; has value → show value text.
  const valueHTML = hasValue
    ? escapeHtml(value)
    : `<span class="ui-select__placeholder">Placeholder</span>`;

  // ── End adornment — arrow only ─────────────────────────────────────────
  const arrowBtn = `<button class="ui-autocomplete__end-btn ui-autocomplete__arrow-btn"
    type="button" aria-label="${isOpen ? "Close" : "Open"}"${disabled ? " disabled" : ""}>${isOpen ? ARROW_UP_SVG : ARROW_DOWN_SVG}</button>`;

  // ── Dropdown (inside .field so top:100% = field bottom) ────────────────
  const options = ["Option 1", "Option 2", "Option 3"];
  const dropdownHTML = isOpen
    ? `<ul class="ui-autocomplete__dropdown" role="listbox" aria-label="${escapeHtml(label)}">
        ${options.map(opt => {
          const sel = value === opt;
          return `<li class="ui-menu-item${sel ? " ui-menu-item--selected" : ""}"
            role="option" aria-selected="${sel}">${escapeHtml(opt)}</li>`;
        }).join("")}
      </ul>`
    : "";

  // ── Fieldset / notch — outlined only ──────────────────────────────────
  const fieldsetHTML = variant === "outlined" ? `
    <fieldset class="ui-autocomplete__fieldset" aria-hidden="true">
      <legend class="ui-autocomplete__legend"><span>${escapeHtml(label)}</span></legend>
    </fieldset>` : "";

  // ── Helper text (outside .field) ───────────────────────────────────────
  const helperText = error ? "Choose an option" : "Helper text";
  const helperHTML = showHelper
    ? `<p class="ui-autocomplete__helper-text${error ? " ui-autocomplete__helper-text--error" : ""}">${helperText}</p>`
    : "";

  // ── Assemble ───────────────────────────────────────────────────────────
  preview.innerHTML = `
    <div class="ui-autocomplete__field">
      <span class="ui-autocomplete__label">${escapeHtml(label)}</span>
      ${startHTML}
      <div class="ui-autocomplete__input-area">
        <div class="ui-autocomplete__input ui-select__value">${valueHTML}</div>
      </div>
      <div class="ui-autocomplete__end-adornment">${arrowBtn}</div>
      ${fieldsetHTML}
      ${dropdownHTML}
    </div>
    ${helperHTML}
  `;

  // ── State label ────────────────────────────────────────────────────────
  $("#selectPreviewState").textContent = [
    variant, size,
    disabled ? "disabled" : error ? "error" : "enabled",
    hasValue ? `"${value}"` : "no value",
    isOpen ? "open" : "",
    showStart ? `start:${startIconName}` : "",
  ].filter(Boolean).join(" / ");

  selectWasOpen = isOpen;
}

// ─────────────────────────────────────────────────────────────────────────────
// Text Field
// ─────────────────────────────────────────────────────────────────────────────

function updateTextField() {
  // ── Read controls ──────────────────────────────────────────────────────────
  const variant       = $("#tfVariantControl").value;
  const size          = $("#tfSizeControl").value;
  const state         = $("#tfStateControl").value;
  const label         = $("#tfLabelControl").value.trim() || "Label";
  const hasValue      = $("#tfHasValueControl").checked;
  const value         = $("#tfValueControl").value.trim() || "Value";
  const showHelper    = $("#tfHelperControl").checked;
  const helperText    = $("#tfHelperTextControl").value.trim() || "Helper text";
  const showStart     = $("#tfStartAdornControl").checked;
  const startIconName = $("#tfStartIconControl").value.trim() || "search";
  const showEnd       = $("#tfEndAdornControl").checked;
  const endIconName   = $("#tfEndIconControl").value.trim() || "circle-x";

  const preview  = $("#tfPreview");
  const disabled = state === "disabled";
  const error    = state === "error";
  const focused  = state === "focused";
  const hovered  = state === "hovered";
  // Label floats when field has a value OR is focused
  const isActive = hasValue || focused;

  // ── Root classes ────────────────────────────────────────────────────────────
  preview.className = [
    "ui-text-field",
    `ui-text-field--${variant}`,
    size === "small"  ? "ui-text-field--small"    : "",
    hovered           ? "ui-text-field--hovered"  : "",
    focused           ? "ui-text-field--focused"  : "",
    error             ? "ui-text-field--error"    : "",
    disabled          ? "ui-text-field--disabled" : "",
    isActive          ? "ui-text-field--active"   : "",
    showStart         ? "ui-text-field--has-start-adornment" : "",
    showEnd           ? "ui-text-field--has-end-adornment"   : "",
  ].filter(Boolean).join(" ");
  preview.style.width = "280px";

  // ── Start adornment ────────────────────────────────────────────────────────
  const startHTML = showStart
    ? `<div class="ui-text-field__start-adornment">${renderButtonIcon(startIconName)}</div>`
    : "";

  // ── End adornment ──────────────────────────────────────────────────────────
  const endHTML = showEnd
    ? `<div class="ui-text-field__end-adornment">${renderButtonIcon(endIconName)}</div>`
    : "";

  // ── Value / placeholder ────────────────────────────────────────────────────
  const contentHTML = hasValue
    ? `<span class="ui-text-field__value">${escapeHtml(value)}</span>`
    : `<span class="ui-text-field__value ui-text-field__placeholder">Placeholder</span>`;

  // ── Notched fieldset (outlined only) ───────────────────────────────────────
  const fieldsetHTML = variant === "outlined"
    ? `<fieldset class="ui-text-field__fieldset" aria-hidden="true">
         <legend class="ui-text-field__legend"><span>${escapeHtml(label)}</span></legend>
       </fieldset>`
    : "";

  // ── Underline indicator (filled only) ──────────────────────────────────────
  const underlineHTML = variant === "filled"
    ? `<div class="ui-text-field__underline" aria-hidden="true"></div>`
    : "";

  // ── Helper text ────────────────────────────────────────────────────────────
  const helperHTML = showHelper
    ? `<p class="ui-text-field__helper${error ? " ui-text-field__helper--error" : ""}">${escapeHtml(error ? "Invalid value" : helperText)}</p>`
    : "";

  // ── Assemble ───────────────────────────────────────────────────────────────
  preview.innerHTML = `
    <div class="ui-text-field__field">
      <span class="ui-text-field__label">${escapeHtml(label)}</span>
      ${startHTML}
      <div class="ui-text-field__content">${contentHTML}</div>
      ${endHTML}
      ${fieldsetHTML}
      ${underlineHTML}
    </div>
    ${helperHTML}
  `;

  // ── State label ────────────────────────────────────────────────────────────
  const adornParts = [
    showStart ? `start:${startIconName}` : "",
    showEnd   ? `end:${endIconName}`     : "",
  ].filter(Boolean).join(" ");

  $("#tfPreviewState").textContent = [
    variant, size, state,
    hasValue ? `"${value}"` : "placeholder",
    adornParts,
    showHelper ? "helper" : "",
  ].filter(Boolean).join(" / ");
}

// ─────────────────────────────────────────────────────────────────────────────
// Multiline Text Field
// ─────────────────────────────────────────────────────────────────────────────

function updateMultilineTextField() {
  // ── Read controls ──────────────────────────────────────────────────────────
  const variant     = $("#mltfVariantControl").value;
  const size        = $("#mltfSizeControl").value;
  const state       = $("#mltfStateControl").value;
  const rowMode     = $("#mltfRowModeControl").value;
  const rowCount    = $("#mltfRowCountControl").value;   // "4" | "6" | "8"
  const hasValue    = $("#mltfHasValueControl").checked;
  const rawValue    = $("#mltfValueControl").value || "First line\nSecond line";
  const showHelper  = $("#mltfHelperControl").checked;
  const helperText  = $("#mltfHelperTextControl").value.trim() || "Helper text";
  const label       = "Label";

  const preview  = $("#mltfPreview");
  const disabled = state === "disabled";
  const error    = state === "error";
  const focused  = state === "focused";
  const hovered  = state === "hovered";
  const isActive = hasValue || focused;

  // Row modifier class
  const rowModMap = {
    flexible: "",
    rows:     `ui-text-field--rows-${rowCount}`,
    minRows:  `ui-text-field--min-rows-${rowCount}`,
    maxRows:  `ui-text-field--max-rows-${rowCount}`,
  };

  // ── Root classes ────────────────────────────────────────────────────────────
  preview.className = [
    "ui-text-field",
    "ui-text-field--multiline",
    `ui-text-field--${variant}`,
    size === "small" ? "ui-text-field--small"    : "",
    hovered          ? "ui-text-field--hovered"  : "",
    focused          ? "ui-text-field--focused"  : "",
    error            ? "ui-text-field--error"    : "",
    disabled         ? "ui-text-field--disabled" : "",
    isActive         ? "ui-text-field--active"   : "",
    rowModMap[rowMode],
  ].filter(Boolean).join(" ");
  preview.style.width = "280px";

  // ── Value / placeholder ────────────────────────────────────────────────────
  const valueText = hasValue
    ? escapeHtml(rawValue).replace(/\n/g, "<br>")
    : "";
  const contentHTML = hasValue
    ? `<span class="ui-text-field__value">${valueText}</span>`
    : `<span class="ui-text-field__value ui-text-field__placeholder">Placeholder</span>`;

  // ── Notched fieldset (outlined only) ───────────────────────────────────────
  const fieldsetHTML = variant === "outlined"
    ? `<fieldset class="ui-text-field__fieldset" aria-hidden="true">
         <legend class="ui-text-field__legend"><span>${escapeHtml(label)}</span></legend>
       </fieldset>`
    : "";

  // ── Underline (filled only) ─────────────────────────────────────────────────
  const underlineHTML = variant === "filled"
    ? `<div class="ui-text-field__underline" aria-hidden="true"></div>`
    : "";

  // ── Helper text ────────────────────────────────────────────────────────────
  const helperHTML = showHelper
    ? `<p class="ui-text-field__helper${error ? " ui-text-field__helper--error" : ""}">${escapeHtml(error ? "Invalid value" : helperText)}</p>`
    : "";

  // ── Assemble ───────────────────────────────────────────────────────────────
  preview.innerHTML = `
    <div class="ui-text-field__field">
      <span class="ui-text-field__label">${escapeHtml(label)}</span>
      <div class="ui-text-field__content">${contentHTML}</div>
      ${fieldsetHTML}
      ${underlineHTML}
    </div>
    ${helperHTML}
  `;

  // ── State label ────────────────────────────────────────────────────────────
  const modeLabel = rowMode === "flexible"
    ? "flexible"
    : `${rowMode}-${rowCount}`;

  $("#mltfPreviewState").textContent = [
    variant, size, modeLabel, state,
    showHelper ? "helper" : "",
  ].filter(Boolean).join(" / ");
}

function renderTokens() {
  $("#tokenGrid").innerHTML = tokenGroups
    .map((group) => `
      <article class="token-card">
        <strong>${group.title}</strong>
        ${group.tokens
          .map((token) => {
            const value = cssValue(token);
            const swatch = group.swatch ? `<div class="swatch" style="background: var(${token})"></div>` : "";
            return `<div class="token-row">${swatch}<span>${token}</span><code>${value || "not resolved"}</code></div>`;
          })
          .join("")}
      </article>
    `)
    .join("");
}

function renderIcons() {
  const grid = $("#iconGrid");
  const search = $("#iconSearch");
  const status = $("#iconStatus");
  const count = $("#iconCount");

  if (!grid || !search || !status || !count) {
    return;
  }

  const query = search.value.trim().toLowerCase();
  const visibleIcons = query
    ? lucideIcons.filter((icon) => `${icon.name} ${icon.exportName}`.toLowerCase().includes(query))
    : lucideIcons;

  count.textContent = `${lucideIcons.length} icons`;
  status.textContent = query ? `${visibleIcons.length} matches for "${query}"` : `Showing all ${visibleIcons.length} icons`;
  grid.innerHTML = visibleIcons
    .map((icon) => `
      <button class="icon-card" type="button" title="${escapeHtml(icon.name)}" aria-label="${escapeHtml(icon.name)}">
        ${renderIconSvg(icon)}
        <span>${escapeHtml(icon.name)}</span>
      </button>
    `)
    .join("");
}

function renderTypographySpecimen() {
  $("#typeSpecimen").innerHTML = `
    <article class="type-card">
      <div class="type-card-heading">
        <div>
          <strong>Typography specimen</strong>
          <span>MUI desktop styles with mobile overrides below 600px</span>
        </div>
        <code>Roboto</code>
      </div>
      ${typographySpecimens
        .map((style) => {
          const fontSize = cssValue(style.token);
          const lineHeight = cssValue(`--typography-${style.name.replace(" ", "-")}-line-height`);
          return `
            <div class="type-row">
              <div class="type-meta">
                <strong>${style.name}</strong>
                <code>${fontSize}${lineHeight ? ` / ${lineHeight}` : ""}</code>
              </div>
              <p class="${style.className}">${style.sample}</p>
            </div>
          `;
        })
        .join("")}
    </article>
  `;
}

function renderMetadata() {
  const componentCards = [
    ["Button", buttonMeta],
    ["Select", selectMeta],
  ];

  const cards = componentCards.flatMap(([name, meta]) => [
    {
      title: `${name} axes`,
      items: Object.entries(meta.axes).map(([axis, values]) => `${axis}: ${values.join(", ")}`),
    },
    {
      title: `${name} props`,
      items: Object.entries(meta.props).map(([prop, description]) => `${prop}: ${description}`),
    },
    {
      title: `${name} relationships`,
      items: Object.entries(meta.relationships).map(([key, value]) => `${key}: ${value}`),
    },
    {
      title: `${name} anti-patterns`,
      items: meta.antiPatterns.map((item) => `${item.scenario} -> ${item.alternative}`),
    },
  ]);

  $("#metadataGrid").innerHTML = cards
    .map((card) => `
      <article class="info-card">
        <strong>${card.title}</strong>
        <ul>${card.items.map((item) => `<li>${item}</li>`).join("")}</ul>
      </article>
    `)
    .join("");
}

function renderPatterns() {
  $("#patternList").innerHTML = patterns
    .map((pattern) => `
      <article class="pattern-card">
        <strong>${pattern.name}</strong>
        <span>${pattern.composition.replaceAll("<", "&lt;").replaceAll(">", "&gt;")}</span>
        <ul>${pattern.rules.map((rule) => `<li>${rule}</li>`).join("")}</ul>
      </article>
    `)
    .join("");
}

function renderUpdates() {
  $("#updateGrid").innerHTML = updates
    .map((update) => `
      <article class="update-card">
        <strong>${update.title}</strong>
        <ul>${update.items.map((item) => `<li>${item}</li>`).join("")}</ul>
      </article>
    `)
    .join("");
}

function renderMuiCatalog() {
  const grid = $("#muiCatalogGrid");
  const previewGrid = $("#muiAllPreviewGrid");
  const search = $("#muiCatalogSearch");
  const count = $("#muiCatalogCount");
  const previewCount = $("#muiPreviewCount");

  if (!grid || !previewGrid || !search || !count || !previewCount) {
    return;
  }

  const query = search.value.trim().toLowerCase();
  const total = muiComponentCatalog.reduce((sum, group) => sum + group.items.length, 0);
  const originalCount = muiComponentCatalog
    .flatMap((group) => group.items)
    .filter((name) => originalFigmaComponents.has(name)).length;

  const visibleGroups = muiComponentCatalog.map((group) => ({
    ...group,
    items: query ? group.items.filter((name) => name.toLowerCase().includes(query)) : group.items,
  }));
  const visibleItems = visibleGroups.flatMap((group) =>
    group.items.map((name) => ({ name, group: group.group })),
  );
  const visibleCount = visibleGroups.reduce((sum, group) => sum + group.items.length, 0);

  count.textContent = query
    ? `${visibleCount} matches`
    : `${total} MUI components`;
  previewCount.textContent = query
    ? `${visibleItems.length} previews`
    : `${total} previews`;

  grid.innerHTML = visibleGroups
    .map((group) => `
      <article class="mui-catalog-card">
        <div class="mui-catalog-card__header">
          <div>
            <strong>${group.group}</strong>
            <span>${group.description}</span>
          </div>
          <code>${group.items.length}</code>
        </div>
        <div class="mui-component-list">
          ${group.items.length
            ? group.items.map((name) => `
                <span class="mui-component-chip ${originalFigmaComponents.has(name) ? "is-original" : ""}">
                  ${escapeHtml(name)}
                </span>
              `).join("")
            : `<span class="mui-catalog-empty">No matches in this group</span>`
          }
        </div>
      </article>
    `)
    .join("");

  previewGrid.innerHTML = visibleItems
    .map(({ name, group }) => `
      <article class="mui-preview-card">
        <div class="mui-preview-card__head">
          <div>
            <strong>${escapeHtml(name)}</strong>
            <span>${escapeHtml(group)}</span>
          </div>
          <button class="mui-preview-card__open" type="button" data-section-link="${muiSectionId(name)}">Open</button>
        </div>
        <div class="mui-preview-card__canvas">
          ${muiPreviewMarkup(name, group)}
        </div>
      </article>
    `)
    .join("");
  bindSectionLinks();

  const summary = $(".catalog-hero h3");
  if (summary) {
    summary.textContent = query
      ? `${visibleCount} matching MUI components from the expanded catalog.`
      : `${originalCount} original Figma components expanded to ${total} MUI components.`;
  }
}

function readMuiGeneratedValues(target) {
  const controls = $$(`.mui-generated-control[data-target="${target}"]`);
  return Object.fromEntries(
    controls.map((control) => [
      control.dataset.control,
      control.type === "checkbox" ? String(control.checked) : control.value,
    ]),
  );
}

function updateMuiGeneratedPreview(control) {
  const target = control.dataset.target;
  const name = control.dataset.component;
  const group = control.dataset.group;
  const values = readMuiGeneratedValues(target);
  const frame = $(`#${target}-preview .mui-generated-frame`);
  const state = $(`#${target}-state`);

  if (frame) {
    frame.dataset.src = muiPreviewUrl(name, values);
    frame.src = frame.dataset.src;
  }

  if (state) {
    state.textContent = controlSummary(values);
  }
}

async function hydrateMuiApiControls(section) {
  const root = section?.querySelector?.(".mui-generated-controls");
  if (!root || root.dataset.apiHydrated === "true") {
    return;
  }

  const name = root.dataset.component;
  const group = root.dataset.group;
  const target = root.dataset.target;
  const source = $(`#${target}-api-source`);

  try {
    const response = await fetch(`../../../../material-ui/docs/pages/material-ui/api/${muiApiFileName(name)}.json`);
    if (!response.ok) {
      if (source) source.textContent = "Fallback controls";
      return;
    }

    const api = await response.json();
    const preferred = [
      "variant",
      "color",
      "size",
      "orientation",
      "placement",
      "severity",
      "disabled",
      "checked",
      "selected",
      "value",
      "open",
      "fullWidth",
      "disableElevation",
      "loading",
    ];
    const apiControls = preferred
      .map((propName) => api.props?.[propName] ? controlFromMuiProp(propName, api.props[propName]) : null)
      .filter(Boolean)
      .slice(0, 8);

    const customControls = muiControlDefs(name).filter((control) =>
      ["icon", "adornment", "state"].includes(control.key) &&
      !apiControls.some((apiControl) => apiControl.key === control.key),
    );

    const controls = [...apiControls, ...customControls];
    if (controls.length === 0) {
      if (source) source.textContent = "No simple API controls";
      return;
    }

    root.innerHTML = controlsMarkup(name, group, controls);
    root.dataset.apiHydrated = "true";
    root.querySelectorAll(".mui-generated-control").forEach((control) => {
      control.addEventListener("input", () => updateMuiGeneratedPreview(control));
    });

    const firstControl = root.querySelector(".mui-generated-control");
    if (firstControl) {
      updateMuiGeneratedPreview(firstControl);
    }

    if (source) {
      source.textContent = `Controls from material-ui/docs/pages/material-ui/api/${muiApiFileName(name)}.json`;
    }
  } catch {
    if (source) source.textContent = "Fallback controls";
  }
}

function hydrateMuiFrame(section) {
  const frame = section?.querySelector?.(".mui-generated-frame");
  if (frame && !frame.src) {
    frame.src = frame.dataset.src;
  }
  hydrateMuiApiControls(section);
}

function bindSectionLinks() {
  $$("[data-section-link]").forEach((item) => {
    if (item.dataset.sectionLinkBound === "true") {
      return;
    }
    item.dataset.sectionLinkBound = "true";
    item.addEventListener("click", () => {
      const target = item.dataset.sectionLink;
      const navItem = $(`.nav-item[data-section="${target}"]`);
      if (navItem) {
        navItem.click();
      }
    });
  });
}

function bindNavigation() {
  $$(".nav-item").forEach((item) => {
    item.addEventListener("click", () => {
      $$(".nav-item").forEach((navItem) => navItem.classList.remove("is-active"));
      $$(".section").forEach((section) => section.classList.remove("is-active"));
      item.classList.add("is-active");
      const section = $(`#${item.dataset.section}`);
      section.classList.add("is-active");
      hydrateMuiFrame(section);
    });
  });

  bindSectionLinks();
}

function bindMuiGeneratedControls() {
  $$(".mui-generated-control").forEach((control) => {
    control.addEventListener("input", () => updateMuiGeneratedPreview(control));
  });
}

function bindControls() {
  ["#variantControl", "#colorControl", "#sizeControl", "#stateControl", "#densityControl", "#disabledControl", "#loadingControl", "#leadingIconControl", "#trailingIconControl", "#leadingIconName", "#trailingIconName", "#radiusControl"].forEach((selector) => {
    $(selector).addEventListener("input", updateButton);
  });

  ["#ibVariantControl", "#ibColorControl", "#ibSizeControl", "#ibStateControl", "#ibDisabledControl", "#ibLoadingControl", "#ibIconControl", "#ibRadiusControl"].forEach((selector) => {
    $(selector).addEventListener("input", updateIconButton);
  });

  ["#bgVariantControl", "#bgColorControl", "#bgOrientationControl", "#bgSizeControl", "#bgStateControl", "#bgDisabledControl", "#bgCountControl", "#bgRadiusControl"].forEach((selector) => {
    $(selector).addEventListener("input", updateButtonGroup);
  });

  ["#cbColorControl", "#cbSizeControl", "#cbStateControl", "#cbCheckedControl", "#cbIndeterminateControl", "#cbDisabledControl"].forEach((selector) => {
    $(selector).addEventListener("input", updateCheckbox);
  });

  ["#radioColorControl", "#radioSizeControl", "#radioStateControl", "#radioCheckedControl", "#radioDisabledControl"].forEach((selector) => {
    $(selector).addEventListener("input", updateRadio);
  });

  ["#fclPlacementControl", "#fclColorControl", "#fclSizeControl", "#fclLabelControl", "#fclCheckedControl", "#fclIndeterminateControl", "#fclDisabledControl"].forEach((selector) => {
    $(selector).addEventListener("input", updateFormControlLabel);
  });

  ["#fclrPlacementControl", "#fclrColorControl", "#fclrSizeControl", "#fclrLabelControl", "#fclrCheckedControl", "#fclrDisabledControl"].forEach((selector) => {
    $(selector).addEventListener("input", updateFclRadio);
  });

  ["#flColorControl", "#flStateControl", "#flTextControl"].forEach((selector) => {
    $(selector).addEventListener("input", updateFormLabel);
  });

  ["#ilColorControl", "#ilStateControl", "#ilTextControl"].forEach((selector) => {
    $(selector).addEventListener("input", updateInputLabel);
  });

  ["#fhtStateControl", "#fhtTextControl"].forEach((selector) => {
    $(selector).addEventListener("input", updateFormHelperText);
  });

  // Switch
  ["#swColorControl", "#swSizeControl", "#swStateControl", "#swCheckedControl"].forEach((sel) => {
    $(sel).addEventListener("input", updateSwitch);
  });

  // Switch FCL
  [
    "#sfclPlacementControl",
    "#sfclColorControl",
    "#sfclSizeControl",
    "#sfclStateControl",
    "#sfclCheckedControl",
    "#sfclLabelControl",
  ].forEach((sel) => {
    $(sel).addEventListener("input", updateSwitchFCL);
  });

  // Switch Group
  [
    "#sgStateControl",
    "#sgCountControl",
    "#sgColorControl",
    "#sgCheckedControl",
    "#sgRowControl",
    "#sgShowLabelControl",
    "#sgShowHelperControl",
    "#sgLabelControl",
    "#sgHelperControl",
  ].forEach((sel) => {
    $(sel).addEventListener("input", updateSwitchGroup);
  });

  // Slider
  [
    "#slColorControl",
    "#slSizeControl",
    "#slVariantControl",
    "#slStateControl",
    "#slValueControl",
    "#slValueLowControl",
    "#slValueHighControl",
    "#slMarksControl",
    "#slTooltipControl",
    "#slValuesControl",
  ].forEach((selector) => {
    $(selector).addEventListener("input", updateSlider);
  });

  ["#fgStateControl", "#fgItemsControl", "#fgLayoutControl", "#fgSizeControl", "#fgColorControl", "#fgCheckedControl", "#fgShowLabelControl", "#fgShowHelperControl"].forEach((selector) => {
    $(selector).addEventListener("input", updateFormGroup);
  });

  ["#rgStateControl", "#rgItemsControl", "#rgLayoutControl", "#rgSizeControl", "#rgColorControl", "#rgSelectedControl", "#rgShowLabelControl", "#rgShowHelperControl"].forEach((selector) => {
    $(selector).addEventListener("input", updateRadioGroup);
  });

  ["#starActiveControl", "#starSizeControl", "#starHoveredControl"].forEach((selector) => {
    $(selector).addEventListener("input", updateStar);
  });

  // Rating — slider also updates the display label live
  $("#ratingValueControl").addEventListener("input", () => {
    $("#ratingValueDisplay").textContent = parseFloat($("#ratingValueControl").value);
    updateRating();
  });
  ["#ratingSizeControl", "#ratingPrecisionControl", "#ratingDisabledControl", "#ratingReadOnlyControl"].forEach((selector) => {
    $(selector).addEventListener("input", updateRating);
  });

  ["#fabVariantControl", "#fabSizeControl", "#fabColorControl", "#fabLabelControl", "#fabIconControl", "#fabDisabledControl"].forEach((selector) => {
    $(selector).addEventListener("input", updateFab);
  });

  ["#chipSizeControl", "#chipColorControl", "#chipVariantControl", "#chipLabelControl", "#chipDeleteControl", "#chipAvatarControl", "#chipClickableControl", "#chipDisabledControl"].forEach((selector) => {
    $(selector).addEventListener("input", updateChip);
  });

  ["#miLabelControl", "#miStateControl", "#miDenseControl", "#miDividerControl", "#miIconControl", "#miRightTextControl", "#miDisableGuttersControl"].forEach((selector) => {
    $(selector).addEventListener("input", updateMenuItem);
  });

  ["#mlCountControl", "#mlSelectedControl", "#mlDisabledControl", "#mlDenseControl", "#mlDisableGuttersControl", "#mlDividerControl", "#mlIconControl", "#mlRightTextControl"].forEach((selector) => {
    $(selector).addEventListener("input", updateMenuList);
  });

  ["#menuCountControl", "#menuSelectedControl", "#menuDividerControl", "#menuAutoWidthControl", "#menuMaxHeightControl", "#menuDenseControl", "#menuIconControl", "#menuRightTextControl"].forEach((selector) => {
    $(selector).addEventListener("input", updateMenu);
  });

  ["#acModeControl", "#acStateControl", "#acSizeControl", "#acValueControl", "#acChipsControl",
   "#acLabelControl",
   "#acStartAdornControl", "#acStartIconControl",
   "#acHelperShowControl", "#acHelperTextControl", "#acHelperStateControl",
   "#acDisabledControl"].forEach((selector) => {
    $(selector).addEventListener("input", updateAutocomplete);
  });

  ["#selectVariantControl", "#selectSizeControl", "#selectStateControl", "#selectValueControl", "#selectIndicatorIconControl", "#selectRadiusControl", "#selectOpenControl", "#selectActiveControl", "#selectHelperControl", "#selectStartAdornControl", "#selectStartIconControl"].forEach((selector) => {
    $(selector).addEventListener("input", updateSelect);
  });

  ["#tfVariantControl", "#tfSizeControl", "#tfStateControl",
   "#tfLabelControl", "#tfHasValueControl", "#tfValueControl",
   "#tfHelperControl", "#tfHelperTextControl",
   "#tfStartAdornControl", "#tfStartIconControl",
   "#tfEndAdornControl", "#tfEndIconControl"].forEach((selector) => {
    $(selector).addEventListener("input", updateTextField);
  });

  ["#mltfVariantControl", "#mltfSizeControl", "#mltfStateControl",
   "#mltfRowModeControl", "#mltfRowCountControl",
   "#mltfHasValueControl", "#mltfValueControl",
   "#mltfHelperControl", "#mltfHelperTextControl"].forEach((selector) => {
    $(selector).addEventListener("input", updateMultilineTextField);
  });

  $("#selectPreview").addEventListener("click", (event) => {
    // Click on a dropdown option → select it and close
    const option = event.target.closest("#selectPreview .ui-menu-item");
    if (option) {
      $("#selectValueControl").value = option.textContent.trim();
      $("#selectOpenControl").checked = false;
      updateSelect();
      return;
    }

    // Click on the field → toggle open
    const field = event.target.closest("#selectPreview .ui-autocomplete__field");
    if (!field) return;
    const isDisabled = $("#selectStateControl").value === "disabled";
    if (isDisabled) return;
    $("#selectOpenControl").checked = !$("#selectOpenControl").checked;
    updateSelect();
  });

  $("#themeSelect").addEventListener("input", (event) => {
    document.documentElement.dataset.theme = event.target.value;
    renderTokens();
    renderIcons();
  });

  $("#iconSearch").addEventListener("input", renderIcons);
  $("#muiCatalogSearch")?.addEventListener("input", renderMuiCatalog);
}

renderMuiComponentNavAndSections();
bindNavigation();
bindMuiGeneratedControls();
bindControls();
populateIconDatalist();
renderTokens();
renderTypographySpecimen();
renderIcons();
renderMetadata();
renderPatterns();
renderUpdates();
renderMuiCatalog();
updateButton();
updateIconButton();
updateButtonGroup();
updateCheckbox();
updateRadio();
updateFormControlLabel();
updateFclRadio();
updateFormGroup();
updateRadioGroup();
updateStar();
updateRating();
updateFormLabel();
updateInputLabel();
updateFormHelperText();
updateSwitch();
updateSwitchFCL();
updateSwitchGroup();
updateSlider();
updateFab();
updateChip();
updateMenuItem();
updateMenuList();
updateMenu();
updateAutocomplete();
updateSelect();
updateTextField();
updateMultilineTextField();
