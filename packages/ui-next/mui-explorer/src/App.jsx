import React from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import DefaultPropsProvider from "@mui/material/DefaultPropsProvider";
import themeConfig from "./client-theme.json";
import {
  Accordion,
  AccordionActions,
  AccordionDetails,
  AccordionSummary,
  Alert,
  AlertTitle,
  AppBar,
  Autocomplete,
  Avatar,
  AvatarGroup,
  Backdrop,
  Badge,
  BottomNavigation,
  BottomNavigationAction,
  Box,
  Breadcrumbs,
  Button,
  ButtonBase,
  ButtonGroup,
  Card,
  CardActionArea,
  CardActions,
  CardContent,
  CardHeader,
  CardMedia,
  Checkbox,
  Chip,
  CircularProgress,
  ClickAwayListener,
  Collapse,
  Container,
  CssBaseline,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Divider,
  Drawer,
  Fab,
  Fade,
  FilledInput,
  FormControl,
  FormControlLabel,
  FormGroup,
  FormHelperText,
  FormLabel,
  GlobalStyles,
  Grid,
  Grow,
  Icon,
  IconButton,
  ImageList,
  ImageListItem,
  ImageListItemBar,
  InitColorSchemeScript,
  Input,
  InputAdornment,
  InputBase,
  InputLabel,
  LinearProgress,
  Link,
  List,
  ListItem,
  ListItemAvatar,
  ListItemButton,
  ListItemIcon,
  ListItemSecondaryAction,
  ListItemText,
  ListSubheader,
  Menu,
  MenuItem,
  MenuList,
  MobileStepper,
  Modal,
  NativeSelect,
  NoSsr,
  OutlinedInput,
  Pagination,
  PaginationItem,
  Paper,
  Popover,
  Popper,
  Portal,
  Radio,
  RadioGroup,
  Rating,
  ScopedCssBaseline,
  Select,
  Skeleton,
  Slide,
  Slider,
  Snackbar,
  SnackbarContent,
  SpeedDial,
  SpeedDialAction,
  SpeedDialIcon,
  Stack,
  Step,
  StepButton,
  StepConnector,
  StepContent,
  StepIcon,
  StepLabel,
  Stepper,
  SvgIcon,
  SwipeableDrawer,
  Switch,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableFooter,
  TableHead,
  TablePagination,
  // TablePaginationActions is internal — not a public MUI export
  TableRow,
  TableSortLabel,
  Tabs,
  TabScrollButton,
  TextareaAutosize,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Toolbar,
  Tooltip,
  Typography,
  Unstable_TrapFocus,
  Zoom,
  useMediaQuery,
} from "@mui/material";
import {
  Add,
  Archive,
  ArrowDropDown,
  Check,
  CheckCircle,
  Close,
  Delete,
  Edit,
  Error as ErrorIcon,
  Favorite,
  Help,
  Home,
  Inbox,
  Info,
  Mail,
  Menu as MenuIcon,
  Notifications,
  Person,
  Save,
  Search,
  Settings,
  Share,
  Star,
  Warning,
} from "@mui/icons-material";
import { tokenData } from "./token-data.js";
import "./styles.css";

// ── Sandbox scope — all MUI components available to render_code tool ──────────
if (typeof window !== "undefined") {
  window.__sandbox_scope = {
    React,
    // MUI components
    Accordion, AccordionActions, AccordionDetails, AccordionSummary,
    Alert, AlertTitle, AppBar, Autocomplete, Avatar, AvatarGroup,
    Backdrop, Badge, BottomNavigation, BottomNavigationAction,
    Box, Breadcrumbs, Button, ButtonBase, ButtonGroup,
    Card, CardActionArea, CardActions, CardContent, CardHeader, CardMedia,
    Checkbox, Chip, CircularProgress, ClickAwayListener, Collapse,
    Container, CssBaseline,
    Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle,
    Divider, Drawer, Fab, Fade, FilledInput,
    FormControl, FormControlLabel, FormGroup, FormHelperText, FormLabel,
    Grid, Grow,
    Icon, IconButton, ImageList, ImageListItem, ImageListItemBar,
    Input, InputAdornment, InputBase, InputLabel,
    LinearProgress, Link, List, ListItem, ListItemAvatar, ListItemButton,
    ListItemIcon, ListItemSecondaryAction, ListItemText, ListSubheader,
    Menu, MenuItem, MenuList, MobileStepper, Modal,
    NativeSelect, OutlinedInput, Pagination, PaginationItem, Paper,
    Popover, Popper, Portal, Radio, RadioGroup, Rating,
    Select, Skeleton, Slide, Slider,
    Snackbar, SnackbarContent, SpeedDial, SpeedDialAction, SpeedDialIcon,
    Stack, Step, StepButton, StepConnector, StepContent, StepIcon, StepLabel, Stepper,
    SvgIcon, SwipeableDrawer, Switch,
    Tab, Table, TableBody, TableCell, TableContainer, TableFooter, TableHead,
    TablePagination, TableRow, TableSortLabel, Tabs, TabScrollButton,
    TextareaAutosize, TextField, ToggleButton, ToggleButtonGroup, Toolbar, Tooltip,
    Typography, Zoom,
    // Icons (use these names in sandbox code)
    Add, Archive, ArrowDropDown, Check, CheckCircle, Close, Delete, Edit,
    ErrorIcon, Favorite, Help, Home, Inbox, Info, Mail,
    MenuIcon, Notifications, Person, Save, Search, Settings, Share, Star, Warning,
  };
}

// ── Sandbox preview component ─────────────────────────────────────────────────
function SandboxPreview({ encodedCode }) {
  const [El, setEl] = React.useState(null);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    try {
      const code = atob(encodedCode);
      const scope = window.__sandbox_scope || {};
      const keys = Object.keys(scope);
      const vals = Object.values(scope);
      // eslint-disable-next-line no-new-func
      const factory = new Function(...keys, code + "\nreturn __Preview;");
      const Preview = factory(...vals);
      setEl(() => Preview);
      setError(null);
    } catch (e) {
      setError(e.message);
      setEl(null);
    }
  }, [encodedCode]);

  if (error) {
    return (
      <Box sx={{ p: 2, border: "1px solid", borderColor: "error.main", borderRadius: 1, maxWidth: 520 }}>
        <Typography color="error" variant="caption" sx={{ fontFamily: "monospace", whiteSpace: "pre-wrap" }}>
          {error}
        </Typography>
      </Box>
    );
  }
  return El ? <El /> : <CircularProgress size={24} />;
}

// ── Client theme ─────────────────────────────────────────────────────────────
function buildMuiTheme(cfg) {
  // Inject optional Google / custom font URL
  if (cfg.typography?.fontUrl) {
    const existing = document.querySelector(`link[data-font-url]`);
    if (!existing) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = cfg.typography.fontUrl;
      link.setAttribute("data-font-url", "1");
      document.head.appendChild(link);
    }
  }

  return createTheme({
    palette: {
      primary:    { main: cfg.palette?.primary    ?? "#1976D2" },
      secondary:  { main: cfg.palette?.secondary  ?? "#9C27B0" },
      error:      { main: cfg.palette?.error       ?? "#D32F2F" },
      warning:    { main: cfg.palette?.warning     ?? "#ED6C02" },
      info:       { main: cfg.palette?.info        ?? "#0288D1" },
      success:    { main: cfg.palette?.success     ?? "#2E7D32" },
      background: {
        default: cfg.palette?.background ?? "#FFFFFF",
        paper:   cfg.palette?.paper      ?? "#FFFFFF",
      },
    },
    typography: {
      fontFamily:  cfg.typography?.fontFamily     ?? '"Roboto","Helvetica","Arial",sans-serif',
      button:      { textTransform: cfg.typography?.buttonTransform ?? "uppercase" },
      h1: { fontWeight: cfg.typography?.headingWeight ?? 400 },
      h2: { fontWeight: cfg.typography?.headingWeight ?? 400 },
      h3: { fontWeight: cfg.typography?.headingWeight ?? 400 },
    },
    shape: { borderRadius: cfg.shape?.borderRadius ?? 4 },
    components: {
      MuiButton: {
        defaultProps: {
          disableElevation: cfg.overrides?.buttonElevation === false,
        },
      },
      MuiCard: {
        defaultProps: { variant: cfg.overrides?.cardVariant ?? "elevation" },
      },
      MuiTextField: {
        defaultProps: { variant: cfg.overrides?.inputVariant ?? "outlined" },
      },
      MuiOutlinedInput: {
        defaultProps: { variant: cfg.overrides?.inputVariant ?? "outlined" },
      },
    },
  });
}

const muiTheme = buildMuiTheme(themeConfig);

const PigmentContainerPreview = Container;
const PigmentGridPreview = Grid;
const PigmentStackPreview = Stack;

const catalog = {
  Inputs: [
    "Autocomplete",
    "Button",
    "ButtonBase",
    "ButtonGroup",
    "Checkbox",
    "Fab",
    "FilledInput",
    "FormControl",
    "FormControlLabel",
    "FormGroup",
    "FormHelperText",
    "FormLabel",
    "IconButton",
    "Input",
    "InputAdornment",
    "InputBase",
    "InputLabel",
    "NativeSelect",
    "OutlinedInput",
    "Radio",
    "RadioGroup",
    "Rating",
    "Select",
    "Slider",
    "Switch",
    "TextareaAutosize",
    "TextField",
    "ToggleButton",
    "ToggleButtonGroup",
  ],
  "Data display": [
    "Avatar",
    "AvatarGroup",
    "Badge",
    "Chip",
    "Divider",
    "Icon",
    "ImageList",
    "ImageListItem",
    "ImageListItemBar",
    "List",
    "ListItem",
    "ListItemAvatar",
    "ListItemButton",
    "ListItemIcon",
    "ListItemSecondaryAction",
    "ListItemText",
    "ListSubheader",
    "SvgIcon",
    "Table",
    "TableBody",
    "TableCell",
    "TableContainer",
    "TableFooter",
    "TableHead",
    "TablePagination",
    "TablePaginationActions",
    "TableRow",
    "TableSortLabel",
    "Tooltip",
    "Typography",
  ],
  Feedback: [
    "Alert",
    "AlertTitle",
    "Backdrop",
    "CircularProgress",
    "Dialog",
    "DialogActions",
    "DialogContent",
    "DialogContentText",
    "DialogTitle",
    "LinearProgress",
    "Modal",
    "Skeleton",
    "Snackbar",
    "SnackbarContent",
  ],
  Surfaces: [
    "Accordion",
    "AccordionActions",
    "AccordionDetails",
    "AccordionSummary",
    "AppBar",
    "Card",
    "CardActionArea",
    "CardActions",
    "CardContent",
    "CardHeader",
    "CardMedia",
    "Paper",
  ],
  Navigation: [
    "BottomNavigation",
    "BottomNavigationAction",
    "Breadcrumbs",
    "Drawer",
    "Link",
    "Menu",
    "MenuItem",
    "MenuList",
    "MobileStepper",
    "Pagination",
    "PaginationItem",
    "Popover",
    "Popper",
    "SpeedDial",
    "SpeedDialAction",
    "SpeedDialIcon",
    "Step",
    "StepButton",
    "StepConnector",
    "StepContent",
    "StepIcon",
    "StepLabel",
    "Stepper",
    "SwipeableDrawer",
    "Tab",
    "Tabs",
    "TabScrollButton",
    "Toolbar",
  ],
  Layout: ["Box", "Container", "Grid", "PigmentContainer", "PigmentGrid", "PigmentStack", "Stack"],
  Utilities: [
    "ClickAwayListener",
    "Collapse",
    "CssBaseline",
    "DefaultPropsProvider",
    "Fade",
    "GlobalStyles",
    "Grow",
    "InitColorSchemeScript",
    "NoSsr",
    "Portal",
    "ScopedCssBaseline",
    "Slide",
    "Unstable_TrapFocus",
    "Zoom",
    "useMediaQuery",
  ],
};

const iconMap = {
  Add,
  Archive,
  ArrowDropDown,
  Check,
  CheckCircle,
  Close,
  Delete,
  Edit,
  Error: ErrorIcon,
  Favorite,
  Help,
  Home,
  Inbox,
  Info,
  Mail,
  Menu: MenuIcon,
  Notifications,
  Person,
  Save,
  Search,
  Settings,
  Share,
  Star,
  Warning,
};

const controlOptions = {
  color: ["Primary", "Secondary", "Success", "Warning", "Error", "Info"],
  colorWithDefault: ["Default", "Primary", "Secondary", "Success", "Warning", "Error", "Info"],
  size: ["Small", "Medium", "Large"],
  compactSize: ["Small", "Medium"],
  state: ["Enabled", "Disabled", "Hover", "Focus", "Active"],
  selectableState: ["Enabled", "Disabled", "Selected", "Hover", "Focus"],
  checkState: ["Checked", "Unchecked", "Indeterminate", "Disabled"],
  formState: ["Enabled", "Disabled", "Error", "Focus"],
  loadableState: ["Enabled", "Disabled", "Loading", "Hover", "Focus", "Active"],
  openState: ["Open", "Closed"],
  placement: ["Bottom", "Top", "Left", "Right"],
  orientation: ["Horizontal", "Vertical"],
  iconMode: ["None", "Start", "End", "Both", "Icon only"],
  iconVisible: ["Show", "Hide"],
  iconNames: Object.keys(iconMap),
  values: ["25", "50", "75"],
  textValues: ["Label", "Design system", "Agentic"],
  adornment: ["None", "Start", "End", "Both"],
};

function control(key, label, options, defaultValue = options[0], config = {}) {
  return { key, label, options, defaultValue, ...config };
}

function textControl(key, label, defaultValue) {
  return { key, label, defaultValue, type: "text", recipe: false };
}

function booleanControl(key, label, defaultValue = true) {
  return { key, label, defaultValue, type: "boolean", recipe: false };
}

const controls = {
  state: control("state", "State", controlOptions.state),
  selectableState: control("state", "State", controlOptions.selectableState),
  checkState: control("state", "State", controlOptions.checkState),
  formState: control("state", "State", controlOptions.formState),
  loadableState: control("state", "State", controlOptions.loadableState),
  openState: control("state", "State", controlOptions.openState),
  color: control("color", "Color", controlOptions.color),
  colorWithDefault: control("color", "Color", controlOptions.colorWithDefault),
  size: control("size", "Size", controlOptions.size, "Medium"),
  compactSize: control("size", "Size", controlOptions.compactSize, "Medium"),
  orientation: control("orientation", "Orientation", controlOptions.orientation),
  placement: control("placement", "Placement", controlOptions.placement),
  iconMode: control("iconMode", "Icons", controlOptions.iconMode),
  iconVisible: control("iconVisible", "Icon visible", controlOptions.iconVisible),
  startIcon: control("startIcon", "Start icon", controlOptions.iconNames, "Save"),
  endIcon: control("endIcon", "End icon", controlOptions.iconNames, "Share"),
  icon: control("icon", "Icon", controlOptions.iconNames, "Star"),
  value: control("value", "Value", controlOptions.values, "50"),
  text: control("text", "Text", controlOptions.textValues, "Label"),
  labelText: textControl("labelText", "Main label", "Design system"),
  topLabelText: textControl("topLabelText", "Top label", "Autocomplete"),
  showTopLabel: booleanControl("showTopLabel", "Show top label", true),
  adornment: control("adornment", "Adornment", controlOptions.adornment),
};

const componentControlOverrides = {
  Button: [control("variant", "Variant", ["Text", "Outlined", "Contained"], "Contained"), controls.color, controls.size, controls.loadableState, controls.iconMode, controls.startIcon, controls.endIcon, booleanControl("disableElevation", "No elevation", false), booleanControl("fullWidth", "Full width", false)],
  ButtonBase: [controls.selectableState, controls.iconMode, controls.startIcon, controls.endIcon, controls.labelText],
  ButtonGroup: [control("variant", "Variant", ["Text", "Outlined", "Contained"], "Outlined"), controls.color, controls.size, controls.orientation, control("count", "Buttons", ["2", "3", "4", "5"], "3"), controls.loadableState, booleanControl("disableElevation", "No elevation", false), controls.iconMode, controls.startIcon, controls.endIcon],
  Fab: [control("variant", "Variant", ["Circular", "Extended"], "Circular"), controls.colorWithDefault, controls.size, controls.state, controls.iconVisible, controls.icon],
  IconButton: [controls.colorWithDefault, controls.size, controls.state, control("edge", "Edge", ["None", "Start", "End"], "None"), controls.iconVisible, controls.icon],
  TextField: [control("variant", "Variant", ["Outlined", "Filled", "Standard"], "Outlined"), controls.compactSize, controls.color, controls.formState, controls.adornment, controls.labelText, booleanControl("multiline", "Multiline", false)],
  FilledInput: [controls.formState, controls.compactSize, controls.iconMode, controls.startIcon, controls.endIcon, textControl("labelText", "Label", "Label")],
  FormControl: [
    controls.formState,
    controls.iconMode,
    controls.startIcon,
    controls.endIcon,
  ],
  FormControlLabel: [controls.formState, controls.checkState, control("controlType", "Control", ["Switch", "Checkbox", "Radio"], "Switch"), control("labelPlacement", "Label side", ["End", "Start", "Top", "Bottom"], "End"), controls.labelText],
  FormGroup: [controls.formState, controls.checkState, booleanControl("row", "Row layout", false)],
  FormHelperText: [controls.formState, booleanControl("showInContext", "Show in context", true), controls.labelText],
  FormLabel: [controls.formState, controls.labelText, control("component", "Usage", ["Field label", "Radio group", "Checkbox group"], "Field label")],
  Input: [controls.formState, controls.compactSize, controls.color, controls.adornment, controls.labelText],
  InputAdornment: [controls.adornment, control("variant", "Variant", ["Outlined", "Filled", "Standard"], "Outlined"), controls.startIcon, controls.endIcon, controls.labelText],
  InputBase: [controls.formState, controls.compactSize, controls.adornment, controls.labelText],
  InputLabel: [controls.formState, control("shrink", "Shrink", ["Auto", "Shrunk", "Unshrunk"], "Auto"), control("variant", "Variant", ["Outlined", "Filled", "Standard"], "Outlined"), controls.labelText],
  OutlinedInput: [controls.formState, controls.compactSize, controls.color, controls.adornment, controls.labelText],
  Select: [control("variant", "Variant", ["Outlined", "Filled", "Standard"], "Outlined"), controls.compactSize, controls.formState, booleanControl("multiple", "Multiple", false), booleanControl("displayEmpty", "Display empty", false)],
  NativeSelect: [controls.formState, controls.compactSize, controls.labelText, control("variant", "Variant", ["Standard", "Outlined", "Filled"], "Standard")],
  Autocomplete: [controls.compactSize, controls.formState, booleanControl("multiple", "Multiple", false), booleanControl("freeSolo", "Free solo", false), booleanControl("disableClearable", "Disable clearable", false), controls.showTopLabel, controls.labelText, controls.topLabelText, control("iconMode", "Icons", ["None", "Start", "End", "Both"], "End"), control("startIcon", "Start icon", controlOptions.iconNames, "Search"), control("endIcon", "End icon", controlOptions.iconNames, "ArrowDropDown")],
  TextareaAutosize: [controls.formState, controls.labelText, control("rows", "Min rows", ["2", "3", "4", "6"], "4")],
  Checkbox: [controls.color, controls.compactSize, controls.checkState, textControl("labelText", "Label", "Checkbox")],
  Radio: [controls.color, controls.compactSize, controls.checkState, textControl("labelText", "Label", "Radio")],
  RadioGroup: [controls.color, controls.compactSize, controls.orientation, controls.checkState, control("count", "Options", ["2", "3", "4"], "3")],
  Switch: [controls.color, controls.compactSize, controls.checkState, control("labelPlacement", "Label side", ["End", "Start", "Top", "Bottom"], "End")],
  Rating: [controls.compactSize, control("value", "Value", ["1", "2", "3", "4", "5"], "3"), control("max", "Max stars", ["5", "6", "10"], "5"), control("precision", "Precision", ["1", "0.5", "0.25"], "1"), controls.state],
  Slider: [controls.color, controls.compactSize, controls.orientation, controls.value, controls.state, control("valueLabelDisplay", "Value label", ["Auto", "On", "Off"], "Auto"), booleanControl("marks", "Marks", false), booleanControl("range", "Range", false)],
  ToggleButton: [controls.color, controls.compactSize, controls.selectableState, controls.iconMode, controls.startIcon, controls.endIcon],
  ToggleButtonGroup: [controls.color, controls.compactSize, controls.orientation, booleanControl("exclusive", "Exclusive", true), controls.selectableState, controls.iconMode, controls.startIcon, controls.endIcon],
  Avatar: [control("variant", "Variant", ["Circular", "Rounded", "Square"], "Circular"), controls.size, controls.colorWithDefault, controls.iconVisible, controls.icon],
  AvatarGroup: [control("variant", "Variant", ["Circular", "Rounded", "Square"], "Circular"), controls.size, control("max", "Max visible", ["2", "3", "4", "5"], "4"), controls.iconVisible, controls.icon],
  Badge: [control("variant", "Variant", ["Standard", "Dot"], "Standard"), controls.color, control("max", "Max", ["9", "99", "999"], "99"), controls.state, controls.iconVisible, controls.icon],
  Chip: [control("variant", "Variant", ["Filled", "Outlined"], "Filled"), controls.colorWithDefault, controls.compactSize, controls.state, booleanControl("clickable", "Clickable", true), booleanControl("deletable", "Deletable", false), booleanControl("showAvatar", "Avatar", false), controls.iconMode, controls.startIcon],
  Icon: [controls.color, controls.size, controls.icon],
  SvgIcon: [controls.color, controls.size, control("variant", "Shape", ["Star", "Heart", "Circle", "Custom"], "Star")],
  ImageList: [control("variant", "Variant", ["Standard", "Woven", "Masonry"], "Standard")],
  ImageListItem: [control("variant", "Variant", ["Standard", "With bar"], "With bar")],
  ImageListItemBar: [control("variant", "Variant", ["Title", "Title and subtitle", "Action icon"], "Action icon")],
  List: [booleanControl("dense", "Dense", false), controls.selectableState, controls.iconVisible, controls.icon],
  ListItem: [booleanControl("dense", "Dense", false), booleanControl("disableGutters", "No gutters", false), controls.selectableState, controls.iconVisible, controls.icon],
  ListItemAvatar: [booleanControl("dense", "Dense", false), controls.selectableState, controls.iconVisible, controls.icon],
  ListItemButton: [booleanControl("dense", "Dense", false), control("alignItems", "Align", ["Center", "Flex start"], "Center"), controls.selectableState, controls.iconVisible, controls.icon],
  ListItemIcon: [booleanControl("dense", "Dense", false), controls.selectableState, controls.iconVisible, controls.icon],
  ListItemSecondaryAction: [control("actionType", "Action", ["IconButton", "Checkbox", "Switch"], "IconButton"), controls.selectableState, controls.iconVisible, controls.icon],
  ListItemText: [booleanControl("secondary", "Secondary text", true), booleanControl("inset", "Inset", false), controls.selectableState, controls.iconVisible, controls.icon],
  ListSubheader: [control("variant", "Variant", ["Default", "Inset"], "Default"), booleanControl("disableGutters", "No gutters", false), booleanControl("disableSticky", "Disable sticky", false)],
  Table: [controls.compactSize, booleanControl("stickyHeader", "Sticky header", false), controls.selectableState],
  TableBody: [controls.compactSize, controls.selectableState],
  TableCell: [controls.compactSize, control("align", "Align", ["Left", "Center", "Right"], "Left"), booleanControl("isHeader", "Header cell", false), controls.selectableState],
  TableContainer: [controls.compactSize, controls.selectableState],
  TableFooter: [controls.compactSize, controls.selectableState],
  TableHead: [controls.compactSize, booleanControl("stickyHeader", "Sticky", false), controls.selectableState],
  TablePagination: [control("rowsPerPage", "Rows/page", ["5", "10", "25"], "10"), control("count", "Total rows", ["25", "100", "500"], "100"), controls.compactSize],
  TablePaginationActions: [controls.value],
  TableRow: [controls.compactSize, booleanControl("hover", "Hover effect", true), controls.selectableState],
  TableSortLabel: [control("direction", "Direction", ["Asc", "Desc"], "Asc"), booleanControl("active", "Active", true), controls.selectableState],
  Tooltip: [controls.placement, controls.openState, booleanControl("arrow", "Arrow", true), textControl("tooltipText", "Tooltip text", "Helpful tooltip")],
  Typography: [control("variant", "Variant", ["h1", "h2", "h3", "h4", "h5", "h6", "subtitle1", "subtitle2", "body1", "body2", "caption", "overline", "button"], "h6"), control("color", "Color", ["text.primary", "text.secondary", "text.disabled", "primary", "secondary", "error", "warning", "success", "info"], "text.primary"), controls.text, booleanControl("gutterBottom", "Gutter bottom", false), booleanControl("noWrap", "No wrap", false)],
  Alert: [control("variant", "Variant", ["Standard", "Filled", "Outlined"], "Standard"), control("severity", "Severity", ["Success", "Info", "Warning", "Error"], "Success"), booleanControl("showTitle", "Show title", false), controls.iconVisible, controls.icon],
  AlertTitle: [control("variant", "Variant", ["Standard", "Filled", "Outlined"], "Standard"), control("severity", "Severity", ["Success", "Info", "Warning", "Error"], "Info"), controls.iconVisible, controls.icon],
  Backdrop: [controls.openState, booleanControl("showProgress", "Show spinner", true)],
  CircularProgress: [control("variant", "Variant", ["Indeterminate", "Determinate"], "Indeterminate"), controls.color, controls.size, controls.value],
  LinearProgress: [control("variant", "Variant", ["Indeterminate", "Determinate", "Buffer", "Query"], "Determinate"), controls.color, controls.value],
  Dialog: [controls.openState, control("maxWidth", "Max width", ["xs", "sm", "md"], "xs"), booleanControl("fullWidth", "Full width", true), controls.text],
  DialogActions: [controls.openState, controls.text],
  DialogContent: [controls.openState, controls.text],
  DialogContentText: [controls.openState, controls.text],
  DialogTitle: [controls.openState, controls.text],
  Divider: [control("variant", "Variant", ["Full width", "Inset", "Middle"], "Full width"), controls.orientation, control("textAlign", "Text align", ["Center", "Left", "Right"], "Center"), booleanControl("showText", "Show text", true)],
  Modal: [controls.openState, controls.text],
  Skeleton: [control("variant", "Variant", ["Text", "Circular", "Rectangular", "Rounded"], "Rounded"), control("animation", "Animation", ["Pulse", "Wave", "None"], "Pulse"), booleanControl("showComposite", "Composite preview", false)],
  Snackbar: [controls.openState, control("anchorV", "Anchor vertical", ["Bottom", "Top"], "Bottom"), control("anchorH", "Anchor horizontal", ["Center", "Left", "Right"], "Center"), controls.text],
  SnackbarContent: [controls.text, booleanControl("showAction", "Show action", true)],
  Accordion: [controls.openState, controls.state, booleanControl("showActions", "Show actions", true)],
  AccordionActions: [controls.openState, controls.state, booleanControl("showActions", "Show actions", true)],
  AccordionDetails: [controls.openState, controls.state, booleanControl("showActions", "Show actions", true)],
  AccordionSummary: [controls.openState, controls.state, booleanControl("showActions", "Show actions", true)],
  AppBar: [control("variant", "Variant", ["Regular", "Dense"], "Dense"), controls.color, booleanControl("showSearch", "Search icon", false)],
  Toolbar: [control("variant", "Variant", ["Regular", "Dense"], "Dense"), controls.color, booleanControl("showSearch", "Search icon", false)],
  Card: [control("variant", "Variant", ["Elevation", "Outlined"], "Elevation"), control("elevation", "Elevation level", ["0", "1", "3", "8"], "3"), controls.state, booleanControl("clickable", "Clickable area", true), controls.iconVisible, controls.icon],
  CardActionArea: [control("variant", "Variant", ["Elevation", "Outlined"], "Elevation"), control("elevation", "Elevation level", ["0", "1", "3", "8"], "3"), controls.state, booleanControl("clickable", "Clickable area", true), controls.iconVisible, controls.icon],
  CardActions: [control("variant", "Variant", ["Elevation", "Outlined"], "Elevation"), controls.state],
  CardContent: [control("variant", "Variant", ["Elevation", "Outlined"], "Elevation"), controls.state],
  CardHeader: [control("variant", "Variant", ["Elevation", "Outlined"], "Elevation"), controls.iconVisible, controls.icon],
  CardMedia: [control("variant", "Variant", ["Elevation", "Outlined"], "Elevation"), controls.iconVisible, controls.icon],
  Paper: [control("variant", "Variant", ["Elevation", "Outlined"], "Elevation"), control("elevation", "Elevation", ["0", "1", "3", "8", "16", "24"], "3"), control("square", "Shape", ["Rounded", "Square"], "Rounded")],
  BottomNavigation: [control("showLabels", "Show labels", ["Yes", "No"], "Yes"), control("activeTab", "Active tab", ["First", "Second", "Third"], "Second"), controls.iconVisible, controls.icon],
  BottomNavigationAction: [control("showLabels", "Show labels", ["Yes", "No"], "Yes"), controls.selectableState, controls.iconVisible, controls.icon],
  Breadcrumbs: [control("maxItems", "Max items", ["2", "3", "4", "8"], "4"), control("separator", "Separator", ["Slash", "Arrow", "Dot"], "Slash"), controls.iconVisible, controls.icon],
  Drawer: [control("variant", "Variant", ["Permanent", "Persistent", "Temporary"], "Permanent"), control("anchor", "Anchor", ["Left", "Right", "Top", "Bottom"], "Left"), controls.openState, controls.iconVisible, controls.icon],
  SwipeableDrawer: [control("variant", "Variant", ["Permanent", "Temporary"], "Permanent"), control("anchor", "Anchor", ["Left", "Right", "Top", "Bottom"], "Left"), controls.openState, controls.iconVisible, controls.icon],
  Link: [control("variant", "Variant", ["body1", "body2", "subtitle1", "h6"], "body1"), control("underline", "Underline", ["Always", "Hover", "None"], "Hover"), controls.color, controls.state, controls.labelText],
  Menu: [controls.openState, control("dense", "Dense", ["No", "Yes"], "No"), controls.selectableState, controls.iconVisible, controls.icon],
  MenuItem: [control("dense", "Dense", ["No", "Yes"], "No"), booleanControl("divider", "Divider", false), controls.selectableState, controls.iconVisible, controls.icon],
  MenuList: [control("dense", "Dense", ["No", "Yes"], "No"), controls.selectableState, controls.iconVisible, controls.icon],
  MobileStepper: [control("variant", "Variant", ["Dots", "Text", "Progress"], "Dots"), control("steps", "Steps", ["3", "4", "5", "6"], "4"), controls.value],
  Pagination: [control("variant", "Variant", ["Text", "Outlined"], "Text"), control("shape", "Shape", ["Circular", "Rounded"], "Circular"), controls.color, controls.size, booleanControl("showFirstButton", "First/Last btns", false), controls.value],
  PaginationItem: [control("variant", "Variant", ["Text", "Outlined"], "Text"), control("shape", "Shape", ["Circular", "Rounded"], "Circular"), control("type", "Type", ["Page", "Previous", "Next", "First", "Last", "Ellipsis"], "Page"), controls.color, controls.size, controls.selectableState],
  Popover: [controls.openState, control("anchorVertical", "Anchor V", ["Top", "Center", "Bottom"], "Bottom"), control("anchorHorizontal", "Anchor H", ["Left", "Center", "Right"], "Center")],
  Popper: [controls.openState, control("placement", "Placement", ["Bottom", "Bottom-start", "Bottom-end", "Top", "Top-start", "Left", "Right"], "Bottom")],
  SpeedDial: [controls.openState, control("direction", "Direction", ["Up", "Down", "Left", "Right"], "Up"), controls.icon],
  SpeedDialAction: [controls.openState, control("tooltipOpen", "Tooltip", ["Auto", "Always open"], "Auto"), controls.icon],
  SpeedDialIcon: [controls.openState, controls.icon],
  Stepper: [controls.orientation, booleanControl("alternativeLabel", "Alt label", false), control("activeStep", "Active step", ["1", "2", "3"], "2"), controls.value],
  Step: [controls.orientation, control("stepState", "Step state", ["Default", "Active", "Completed", "Error", "Disabled"], "Active"), booleanControl("optional", "Optional", false)],
  StepButton: [controls.orientation, control("stepState", "Step state", ["Default", "Active", "Completed", "Error"], "Active")],
  StepConnector: [controls.orientation, control("stepState", "Step state", ["Default", "Active", "Completed"], "Completed")],
  StepContent: [control("stepState", "Step state", ["Default", "Active", "Completed"], "Active"), controls.labelText],
  StepIcon: [control("stepState", "Step state", ["Default", "Active", "Completed", "Error"], "Active"), control("iconNum", "Icon number", ["1", "2", "3"], "1")],
  StepLabel: [controls.orientation, control("stepState", "Step state", ["Default", "Active", "Completed", "Error", "Disabled"], "Active"), booleanControl("optional", "Optional", false), controls.labelText],
  Tab: [control("iconPosition", "Icon pos", ["Start", "End", "Top", "Bottom"], "Start"), controls.selectableState, controls.iconVisible, controls.icon, controls.labelText],
  Tabs: [control("variant", "Variant", ["Standard", "Scrollable", "FullWidth"], "Standard"), control("textColor", "Text color", ["Primary", "Secondary", "Inherit"], "Primary"), control("indicatorColor", "Indicator", ["Primary", "Secondary"], "Primary"), controls.orientation, control("iconPosition", "Icon pos", ["Start", "End", "Top", "Bottom"], "Start"), controls.iconVisible, controls.icon],
  TabScrollButton: [control("direction", "Direction", ["Left", "Right"], "Left"), controls.orientation, controls.state],
  Box: [control("variant", "Variant", ["Filled", "Outlined", "Dashed"], "Filled")],
  Container: [control("variant", "Variant", ["xs", "sm", "md"], "xs")],
  Grid: [control("spacing", "Spacing", ["1", "2", "3"], "2")],
  PigmentContainer: [control("variant", "Variant", ["xs", "sm", "md"], "xs")],
  PigmentGrid: [control("spacing", "Spacing", ["1", "2", "3"], "2")],
  PigmentStack: [controls.orientation, control("spacing", "Spacing", ["1", "2", "3"], "2")],
  Stack: [controls.orientation, control("spacing", "Spacing", ["1", "2", "3"], "2")],
  Collapse: [controls.openState],
  Fade: [controls.openState],
  Grow: [controls.openState],
  Slide: [controls.openState, controls.placement],
  Zoom: [controls.openState],
  ClickAwayListener: [controls.state],
  CssBaseline: [],
  DefaultPropsProvider: [],
  GlobalStyles: [],
  InitColorSchemeScript: [],
  NoSsr: [],
  Portal: [],
  ScopedCssBaseline: [],
  Unstable_TrapFocus: [controls.openState],
  useMediaQuery: [],
};

function componentControls(name) {
  if (componentControlOverrides[name]) return componentControlOverrides[name];
  return [];
}

function defaultsFor(name) {
  return Object.fromEntries(componentControls(name).map((item) => [item.key, item.defaultValue]));
}

function normalized(value) {
  return String(value || "").toLowerCase();
}

function muiColor(value) {
  const color = normalized(value || "Primary");
  return color === "default" ? "default" : color;
}

function muiSize(value) {
  return normalized(value || "Medium");
}

function muiVariant(value, fallback = "standard") {
  return normalized(value || fallback);
}

function isDisabled(values) {
  return values.state === "Disabled";
}

function isOpen(values) {
  return values.state !== "Closed";
}

function isSelected(values) {
  return ["Selected", "Checked", "Indeterminate"].includes(values.state);
}

function isChecked(values) {
  return values.state !== "Unchecked";
}

function isIndeterminate(values) {
  return values.state === "Indeterminate";
}

function isError(values) {
  return values.state === "Error";
}

function isLoading(values) {
  return values.state === "Loading";
}

function iconElement(name, props = {}) {
  const IconComponent = iconMap[name] || Star;
  return <IconComponent {...props} />;
}

function startIcon(values) {
  if (!["Start", "Both"].includes(values.iconMode)) return undefined;
  return iconElement(values.startIcon, { fontSize: "small" });
}

function endIcon(values) {
  if (!["End", "Both"].includes(values.iconMode)) return undefined;
  return iconElement(values.endIcon, { fontSize: "small" });
}

function visibleIcon(values, props = {}) {
  if (values.iconVisible === "Hide" || values.iconMode === "None") return null;
  return iconElement(values.icon || values.startIcon || "Star", props);
}

function adornments(values) {
  return {
    startAdornment: ["Start", "Both"].includes(values.adornment) ? (
      <InputAdornment position="start">{iconElement(values.startIcon || "Search", { fontSize: "small" })}</InputAdornment>
    ) : undefined,
    endAdornment: ["End", "Both"].includes(values.adornment) ? (
      <InputAdornment position="end">{iconElement(values.endIcon || "Close", { fontSize: "small" })}</InputAdornment>
    ) : undefined,
  };
}

function StateFrame({ values, children }) {
  const state = values.state || "Enabled";
  const simulated = ["Hover", "Focus", "Active"].includes(state);
  return (
    <Box className={`state-frame state-${normalized(state).replace("/", "-")}`}>
      {children}
      {simulated ? <span className="state-note">Simulated {state.toLowerCase()} state</span> : null}
    </Box>
  );
}

function Surface({ children, width = 360 }) {
  return (
    <Paper variant="outlined" sx={{ p: 2, width, maxWidth: "100%" }}>
      {children}
    </Paper>
  );
}

function ColorBars() {
  return (
    <Stack direction="row" spacing={1}>
      {["primary.main", "success.main", "warning.main", "error.main"].map((bg) => (
        <Box key={bg} sx={{ width: 44, height: 44, borderRadius: 1, bgcolor: bg }} />
      ))}
    </Stack>
  );
}

function inputSlotProps(values) {
  return { input: adornments(values) };
}

function AutocompletePreview({ disabled, error, size, values }) {
  const [open, setOpen] = React.useState(false);
  const hasStartIcon = ["Start", "Both"].includes(values.iconMode);
  const hasEndIcon = ["End", "Both"].includes(values.iconMode);
  const value = values.labelText || "Design system";

  function appendEndIcon(endAdornment) {
    if (!hasEndIcon) return endAdornment;

    const trigger = (
      <IconButton
        aria-label="Open options"
        disabled={disabled}
        edge="end"
        key="explorer-end-icon"
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          if (!disabled) setOpen(true);
        }}
        onMouseDown={(event) => event.preventDefault()}
        size="small"
        tabIndex={-1}
      >
        {iconElement(values.endIcon || "ArrowDropDown", { fontSize: "small" })}
      </IconButton>
    );

    if (React.isValidElement(endAdornment)) {
      return React.cloneElement(endAdornment, undefined, endAdornment.props.children, trigger);
    }

    return (
      <>
        {endAdornment}
        {trigger}
      </>
    );
  }

  return (
    <Autocomplete
      disabled={disabled}
      freeSolo
      inputValue={value}
      onChange={() => {}}
      onClose={() => setOpen(false)}
      onInputChange={() => {}}
      onOpen={() => setOpen(true)}
      open={open}
      options={["Alpha", "Beta", "Gamma"]}
      sx={{
        width: 280,
        "& .MuiOutlinedInput-root.MuiInputBase-adornedStart": { paddingLeft: "14px" },
        "& .MuiInputAdornment-positionStart": { marginLeft: 0, marginRight: "8px" },
        "& .MuiAutocomplete-endAdornment": { alignItems: "center", display: "flex" },
        "& .MuiAutocomplete-endAdornment .MuiIconButton-root": { marginLeft: "2px" },
      }}
      value={value}
      renderInput={(params) => (
        <TextField
          {...params}
          error={error}
          label={values.showTopLabel === false ? undefined : values.topLabelText || "Autocomplete"}
          size={size}
          slotProps={{
            ...params.slotProps,
            input: {
              ...params.slotProps.input,
              startAdornment: hasStartIcon ? (
                <>
                  <InputAdornment position="start">{iconElement(values.startIcon || "Search", { fontSize: "small" })}</InputAdornment>
                  {params.slotProps.input.startAdornment}
                </>
              ) : params.slotProps.input.startAdornment,
              endAdornment: appendEndIcon(params.slotProps.input.endAdornment),
            },
          }}
        />
      )}
    />
  );
}

function renderInputPreview(component, values) {
  const disabled = isDisabled(values);
  const error = isError(values);
  const size = muiSize(values.size);
  const text = values.text || "Label";
  const inputProps = adornments(values);

  switch (component) {
    case "Autocomplete":
      return <AutocompletePreview disabled={disabled} error={error} size={size} values={values} />;
    case "TextField": { const tfLabel = values.labelText || "Label"; return ( <TextField color={muiColor(values.color)} disabled={disabled} error={error} label={tfLabel} defaultValue="Design system" multiline={values.multiline === true} minRows={values.multiline === true ? 3 : undefined} size={size} slotProps={inputSlotProps(values)} variant={muiVariant(values.variant, "outlined")} sx={{ width: 280 }} /> ); }
    case "FilledInput": { const filledLabel = values.labelText || "Label"; const si = startIcon(values); const ei = endIcon(values); const filledStart = si ? <InputAdornment position="start">{si}</InputAdornment> : undefined; const filledEnd = ei ? <InputAdornment position="end" sx={{ alignSelf: "flex-end", mb: "8px" }}>{ei}</InputAdornment> : undefined; return ( <FormControl disabled={disabled} error={error} size={muiSize(values.size)} variant="filled" sx={{ width: 280 }}> <InputLabel>{filledLabel}</InputLabel> <FilledInput placeholder="Placeholder" startAdornment={filledStart} endAdornment={filledEnd} /> {error && <FormHelperText>Error message</FormHelperText>} </FormControl> ); }
    case "OutlinedInput": { const olLabel = values.labelText || "Label"; const olAdornments = adornments(values); return ( <FormControl color={muiColor(values.color)} disabled={disabled} error={error} size={muiSize(values.size)} variant="outlined" sx={{ width: 280 }}> <InputLabel>{olLabel}</InputLabel> <OutlinedInput label={olLabel} placeholder="Placeholder" {...olAdornments} /> {error && <FormHelperText>Error message</FormHelperText>} </FormControl> ); }
    case "Input": { const inputLabel = values.labelText || "Label"; const inputAdornments = adornments(values); return ( <FormControl color={muiColor(values.color)} disabled={disabled} error={error} size={muiSize(values.size)} variant="standard" sx={{ width: 280 }}> <InputLabel>{inputLabel}</InputLabel> <Input defaultValue="Design system" {...inputAdornments} /> {error && <FormHelperText>Error message</FormHelperText>} </FormControl> ); }
    case "InputBase": { const ibAdornments = adornments(values); return ( <Stack spacing={0.5} sx={{ width: 280 }}> {(values.labelText) && <Typography variant="caption" color={error ? "error" : "text.secondary"}>{values.labelText || "Label"}</Typography>} <InputBase defaultValue="Design system" disabled={disabled} error={error} placeholder="Placeholder" size={muiSize(values.size)} sx={{ border: 1, borderColor: error ? "error.main" : "divider", borderRadius: 1, px: 1.25, py: 0.75 }} {...ibAdornments} /> {error && <Typography variant="caption" color="error">Error message</Typography>} </Stack> ); }
    case "TextareaAutosize": { const taLabel = values.labelText || "Label"; const taRows = parseInt(values.rows || "4", 10); return ( <Stack spacing={0.5} sx={{ width: 280 }}> <Typography variant="caption" color={error ? "error" : "text.secondary"}>{taLabel}</Typography> <TextareaAutosize disabled={disabled} minRows={taRows} defaultValue="Design system" style={{ borderColor: error ? "#d32f2f" : "#c4c4c4", borderRadius: 6, font: "inherit", opacity: disabled ? 0.5 : 1, padding: 12, width: "100%", boxSizing: "border-box", resize: "vertical" }} /> {error && <Typography variant="caption" color="error">Error message</Typography>} </Stack> ); }
    case "NativeSelect": { const nsLabel = values.labelText || "Label"; const nsVariant = muiVariant(values.variant, "standard"); return ( <FormControl disabled={disabled} error={error} size={muiSize(values.size)} variant={nsVariant} sx={{ width: 220 }}> <InputLabel variant={nsVariant}>{nsLabel}</InputLabel> <NativeSelect defaultValue="one" variant={nsVariant}> <option value="one">Design system</option> <option value="two">Agentic</option> <option value="three">Platform</option> </NativeSelect> {error && <FormHelperText>Error message</FormHelperText>} </FormControl> ); }
    case "InputLabel": { const ilLabel = values.labelText || "Input label"; const ilVariant = muiVariant(values.variant, "outlined"); const shrink = values.shrink === "Shrunk" ? true : values.shrink === "Unshrunk" ? false : undefined; return ( <FormControl disabled={disabled} error={error} variant={ilVariant} sx={{ width: 280 }}> <InputLabel shrink={shrink}>{ilLabel}</InputLabel> {ilVariant === "outlined" && <OutlinedInput label={ilLabel} placeholder="Placeholder" />} {ilVariant === "filled" && <FilledInput placeholder="Placeholder" />} {ilVariant === "standard" && <Input placeholder="Placeholder" />} </FormControl> ); }
    case "InputAdornment": { const iaLabel = values.labelText || "Amount"; const iaVariant = muiVariant(values.variant, "outlined"); const iaAdornments = adornments({ ...values, adornment: values.adornment || "Start" }); const startAdornmentIcon = ["Start", "Both"].includes(values.adornment) ? <InputAdornment position="start">{iconElement(values.startIcon || "Search", { fontSize: "small" })}</InputAdornment> : undefined; const endAdornmentIcon = ["End", "Both"].includes(values.adornment) ? <InputAdornment position="end">{iconElement(values.endIcon || "Close", { fontSize: "small" })}</InputAdornment> : undefined; return ( <FormControl variant={iaVariant} sx={{ width: 280 }}> <InputLabel>{iaLabel}</InputLabel> {iaVariant === "outlined" && <OutlinedInput label={iaLabel} defaultValue="Design system" startAdornment={startAdornmentIcon} endAdornment={endAdornmentIcon} />} {iaVariant === "filled" && <FilledInput defaultValue="Design system" startAdornment={startAdornmentIcon} endAdornment={endAdornmentIcon} />} {iaVariant === "standard" && <Input defaultValue="Design system" startAdornment={startAdornmentIcon} endAdornment={endAdornmentIcon} />} </FormControl> ); }
    case "FormHelperText": { const fhtLabel = values.labelText || "Helper text explains the field."; if (values.showInContext !== false) { return ( <FormControl disabled={disabled} error={error} variant="outlined" sx={{ width: 280 }}> <InputLabel>Label</InputLabel> <OutlinedInput label="Label" defaultValue="Design system" /> <FormHelperText>{fhtLabel}</FormHelperText> </FormControl> ); } return <FormHelperText disabled={disabled} error={error}>{fhtLabel}</FormHelperText>; }
    case "FormLabel": { const flLabel = values.labelText || "Form label"; if (values.component === "Radio group") { return ( <Stack spacing={1}> <FormLabel disabled={disabled} error={error}>{flLabel}</FormLabel> <Stack direction="row" spacing={1}> <FormControlLabel control={<Radio disabled={disabled} defaultChecked />} label="Option A" /> <FormControlLabel control={<Radio disabled={disabled} />} label="Option B" /> </Stack> </Stack> ); } if (values.component === "Checkbox group") { return ( <Stack spacing={1}> <FormLabel disabled={disabled} error={error}>{flLabel}</FormLabel> <Stack direction="row" spacing={1}> <FormControlLabel control={<Checkbox disabled={disabled} defaultChecked />} label="Choice 1" /> <FormControlLabel control={<Checkbox disabled={disabled} />} label="Choice 2" /> </Stack> {error && <FormHelperText error>Selection required</FormHelperText>} </Stack> ); } return ( <Stack spacing={0.5} sx={{ width: 280 }}> <FormLabel disabled={disabled} error={error}>{flLabel}</FormLabel> <OutlinedInput size="small" placeholder="Placeholder" error={error} disabled={disabled} /> {error && <FormHelperText error>This field is required</FormHelperText>} </Stack> ); }
    case "Select": {
      const isMultiple = values.multiple === true;
      const showEmpty = values.displayEmpty === true;
      return (
        <FormControl disabled={disabled} error={error} size={size} sx={{ minWidth: 220 }} variant={muiVariant(values.variant, "outlined")}>
          <InputLabel shrink={showEmpty || undefined}>Mode</InputLabel>
          <Select
            defaultValue={isMultiple ? ["one"] : "one"}
            displayEmpty={showEmpty}
            label="Mode"
            multiple={isMultiple}
            renderValue={isMultiple ? (selected) => selected.join(", ") : undefined}
          >
            {showEmpty && !isMultiple ? <MenuItem value=""><em>None</em></MenuItem> : null}
            <MenuItem value="one">Option one</MenuItem>
            <MenuItem value="two">Option two</MenuItem>
            <MenuItem value="three">Option three</MenuItem>
          </Select>
        </FormControl>
      );
    }
    case "Checkbox": {
      const cbLabel = values.labelText || "Checkbox";
      return (
        <FormControlLabel
          control={
            <Checkbox
              checked={isChecked(values)}
              color={muiColor(values.color)}
              disabled={isDisabled(values)}
              indeterminate={isIndeterminate(values)}
              size={muiSize(values.size)}
            />
          }
          label={cbLabel}
        />
      );
    }
    case "Radio": {
      const rbLabel = values.labelText || "Radio";
      return (
        <FormControlLabel
          control={
            <Radio
              checked={isChecked(values)}
              color={muiColor(values.color)}
              disabled={isDisabled(values)}
              size={muiSize(values.size)}
            />
          }
          label={rbLabel}
        />
      );
    }
    case "RadioGroup": {
      const rgDisabled = isDisabled(values);
      const rgCount = Math.min(4, Math.max(2, parseInt(values.count ?? "3", 10)));
      const optionLabels = ["Option A", "Option B", "Option C", "Option D"];
      return (
        <FormControl component="fieldset" disabled={rgDisabled}>
          <FormLabel component="legend">Radio group</FormLabel>
          <RadioGroup
            defaultValue={isChecked(values) ? "opt-0" : ""}
            row={values.orientation !== "Vertical"}
          >
            {optionLabels.slice(0, rgCount).map((label, i) => (
              <FormControlLabel
                key={label}
                value={`opt-${i}`}
                control={<Radio color={muiColor(values.color)} size={muiSize(values.size)} />}
                label={label}
              />
            ))}
          </RadioGroup>
        </FormControl>
      );
    }
    case "Switch": {
      const swDisabled = isDisabled(values);
      const placement = normalized(values.labelPlacement || "End");
      return (
        <FormControlLabel
          control={
            <Switch
              checked={isChecked(values)}
              color={muiColor(values.color)}
              disabled={swDisabled}
              size={muiSize(values.size)}
            />
          }
          label="Switch"
          labelPlacement={placement}
        />
      );
    }
    case "Slider": {
      const slDisabled = isDisabled(values);
      const slOrientation = normalized(values.orientation);
      const slVal = Number(values.value);
      const slRange = values.range === true;
      const slMarks = values.marks === true;
      const slLabelDisplay = normalized(values.valueLabelDisplay || "auto");
      return (
        <Slider
          color={muiColor(values.color)}
          defaultValue={slRange ? [Math.max(0, slVal - 20), slVal] : slVal}
          disabled={slDisabled}
          marks={slMarks}
          orientation={slOrientation}
          size={muiSize(values.size)}
          step={slMarks ? 10 : 1}
          sx={{
            height: slOrientation === "vertical" ? 180 : undefined,
            width: slOrientation === "vertical" ? undefined : 260,
          }}
          valueLabelDisplay={slLabelDisplay}
        />
      );
    }
    case "Rating": {
      const rtDisabled = isDisabled(values);
      const rtValue = Number(values.value ?? 3);
      const rtMax = Number(values.max ?? 5);
      const rtPrecision = Number(values.precision ?? 1);
      return (
        <Rating
          defaultValue={rtValue}
          disabled={rtDisabled}
          max={rtMax}
          precision={rtPrecision}
          size={muiSize(values.size)}
        />
      );
    }
    case "ToggleButton": {
      const tbDisabled = isDisabled(values);
      const tbSelected = isSelected(values);
      const tbStart = startIcon(values);
      const tbEnd = endIcon(values);
      const iconOnly = values.iconMode === "Icon only";
      return (
        <ToggleButton
          color={muiColor(values.color)}
          disabled={tbDisabled}
          selected={tbSelected}
          size={muiSize(values.size)}
          value="toggle"
        >
          {tbStart ? <Box component="span" sx={{ display: "inline-flex", mr: iconOnly ? 0 : 0.5 }}>{tbStart}</Box> : null}
          {iconOnly ? null : <span>Toggle</span>}
          {tbEnd ? <Box component="span" sx={{ display: "inline-flex", ml: iconOnly ? 0 : 0.5 }}>{tbEnd}</Box> : null}
        </ToggleButton>
      );
    }
    case "ToggleButtonGroup": {
      const tbgDisabled = isDisabled(values);
      const tbgSelected = isSelected(values);
      const tbgExclusive = values.exclusive !== false;
      const tbgStart = startIcon(values);
      const tbgEnd = endIcon(values);
      const iconOnly = values.iconMode === "Icon only";
      return (
        <ToggleButtonGroup
          color={muiColor(values.color)}
          disabled={tbgDisabled}
          exclusive={tbgExclusive}
          orientation={normalized(values.orientation)}
          size={muiSize(values.size)}
          value={tbgSelected ? "one" : ""}
        >
          <ToggleButton value="one">
            {tbgStart ? <Box component="span" sx={{ display: "inline-flex", mr: iconOnly ? 0 : 0.5 }}>{tbgStart}</Box> : null}
            {iconOnly ? null : <span>One</span>}
            {tbgEnd ? <Box component="span" sx={{ display: "inline-flex", ml: iconOnly ? 0 : 0.5 }}>{tbgEnd}</Box> : null}
          </ToggleButton>
          <ToggleButton value="two">{iconOnly ? tbgStart : <span>Two</span>}</ToggleButton>
          <ToggleButton value="three">{iconOnly ? tbgStart : <span>Three</span>}</ToggleButton>
        </ToggleButtonGroup>
      );
    }
    case "Button": return (<Button color={muiColor(values.color)} disabled={isDisabled(values)} disableElevation={values.disableElevation === true} endIcon={endIcon(values)} fullWidth={values.fullWidth === true} loading={isLoading(values)} size={muiSize(values.size)} startIcon={startIcon(values)} variant={muiVariant(values.variant, "contained")}>{values.iconMode === "Icon only" ? null : (values.labelText || "Button")}</Button>);
    case "ButtonBase": return (<ButtonBase disabled={isDisabled(values)} focusRipple sx={{ alignItems: "center", borderRadius: 1, bgcolor: isSelected(values) ? "action.selected" : "action.hover", display: "inline-flex", gap: 1, px: 2, py: 1 }}>{startIcon(values)}{values.iconMode !== "Icon only" ? (values.labelText || "ButtonBase") : null}{endIcon(values)}</ButtonBase>);
    case "ButtonGroup": { const bgLabels = ["One", "Two", "Three", "Four", "Five"]; const bgCount = Math.min(5, Math.max(2, parseInt(values.count ?? "3", 10))); const bgDisabled = isDisabled(values); const bgButtons = bgLabels.slice(0, bgCount).map((label, i) => (<Button key={label} loading={isLoading(values) && i === Math.floor(bgCount / 2)} startIcon={i === 0 ? startIcon(values) : undefined} endIcon={i === bgCount - 1 ? endIcon(values) : undefined}>{values.iconMode === "Icon only" && i === Math.floor(bgCount / 2) ? visibleIcon(values) : label}</Button>)); return (<ButtonGroup color={muiColor(values.color)} disabled={bgDisabled} disableElevation={values.disableElevation === true} orientation={normalized(values.orientation)} size={muiSize(values.size)} variant={muiVariant(values.variant, "outlined")}>{bgButtons}</ButtonGroup>); }
    case "Fab": return (<Fab color={muiColor(values.color)} disabled={isDisabled(values)} size={muiSize(values.size)} variant={normalized(values.variant) === "extended" ? "extended" : "circular"}>{visibleIcon(values, { sx: normalized(values.variant) === "extended" ? { mr: 1 } : undefined })}{normalized(values.variant) === "extended" ? "Create" : null}</Fab>);
    case "IconButton": return (<IconButton color={muiColor(values.color)} disabled={isDisabled(values)} edge={values.edge === "None" ? false : normalized(values.edge)} size={muiSize(values.size)}>{visibleIcon(values)}</IconButton>);
    case "FormControl": {
      const si = startIcon(values);
      const ei = endIcon(values);
      const fcStart = si ? <InputAdornment position="start">{si}</InputAdornment> : undefined;
      const fcEnd = ei ? <InputAdornment position="end">{ei}</InputAdornment> : undefined;
      return (
        <FormControl disabled={disabled} error={error} sx={{ width: 280 }}>
          <InputLabel>Form label</InputLabel>
          <OutlinedInput placeholder="Placeholder" label="Form label" startAdornment={fcStart} endAdornment={fcEnd} />
          <FormHelperText>Helper text</FormHelperText>
        </FormControl>
      );
    }
    case "FormControlLabel": {
      const ctrlType = values.controlType || "Switch";
      const ctrlEl = ctrlType === "Checkbox"
        ? <Checkbox checked={isChecked(values)} />
        : ctrlType === "Radio"
        ? <Radio checked={isChecked(values)} />
        : <Switch checked={isChecked(values)} />;
      const lpNorm = normalized(values.labelPlacement);
      const lp = lpNorm === "start" ? "start" : lpNorm === "top" ? "top" : lpNorm === "bottom" ? "bottom" : "end";
      return <FormControlLabel disabled={disabled} control={ctrlEl} label={values.labelText || "Label"} labelPlacement={lp} />;
    }
    case "FormGroup":
      return (
        <FormGroup row={values.row === true}>
          <FormControlLabel control={<Checkbox checked={isChecked(values)} disabled={disabled} />} label="Option A" />
          <FormControlLabel control={<Checkbox disabled={disabled} />} label="Option B" />
          <FormControlLabel control={<Checkbox disabled={disabled} />} label="Option C" />
        </FormGroup>
      );
    default:
      return null;
  }
}

function renderDataDisplayPreview(component, values) {
  const disabled = isDisabled(values);
  const selected = isSelected(values);
  const size = muiSize(values.size);
  const icon = visibleIcon(values);

  switch (component) {
    case "Avatar": { const avatarSize = muiSize(values.size) === "small" ? 32 : muiSize(values.size) === "large" ? 56 : 44; return <Avatar variant={muiVariant(values.variant, "circular")} sx={{ height: avatarSize, width: avatarSize, bgcolor: muiColor(values.color) !== "default" ? `${muiColor(values.color)}.main` : undefined }}>{values.iconVisible === "Hide" ? "P" : visibleIcon(values)}</Avatar>; }
    case "AvatarGroup": { const avatarSize = muiSize(values.size) === "small" ? 32 : muiSize(values.size) === "large" ? 56 : 44; const maxVal = parseInt(values.max || "4", 10); const letters = ["A", "B", "C", "D", "E"]; return <AvatarGroup max={maxVal} variant={muiVariant(values.variant, "circular")}>{letters.map((letter) => <Avatar key={letter} sx={{ height: avatarSize, width: avatarSize }}>{values.iconVisible === "Hide" ? letter : visibleIcon(values)}</Avatar>)}</AvatarGroup>; }
    case "Badge": { const badgeVariant = normalized(values.variant) === "dot" ? "dot" : "standard"; const badgeContent = badgeVariant === "dot" ? undefined : values.max || "99"; return <Badge badgeContent={badgeContent} color={muiColor(values.color)} invisible={isDisabled(values)} max={parseInt(values.max || "99", 10)} variant={badgeVariant}>{values.iconVisible === "Hide" ? <Mail /> : visibleIcon(values, { fontSize: "large" })}</Badge>; }
    case "Chip": { const chipDisabled = isDisabled(values); const chipAvatar = values.showAvatar ? <Avatar><Person fontSize="small" /></Avatar> : undefined; const chipIcon = !values.showAvatar && ["Start", "Both", "Icon only"].includes(values.iconMode) ? iconElement(values.startIcon || "Star", { fontSize: "small" }) : undefined; return <Chip avatar={chipAvatar} color={muiColor(values.color)} disabled={chipDisabled} icon={chipIcon} label={values.iconMode === "Icon only" ? undefined : "Chip label"} onClick={values.clickable !== false ? () => {} : undefined} onDelete={values.deletable ? () => {} : undefined} size={muiSize(values.size)} variant={muiVariant(values.variant, "filled")} />; }
    case "Divider": { const divVariant = normalized(values.variant) === "inset" ? "inset" : normalized(values.variant) === "middle" ? "middle" : "fullWidth"; const isVert = normalized(values.orientation) === "vertical"; return isVert ? (<Stack direction="row" spacing={1} sx={{ height: 80, alignItems: "center" }}><Typography variant="body2">Left</Typography><Divider orientation="vertical" variant={divVariant} flexItem /><Typography variant="body2">Right</Typography></Stack>) : (<Stack sx={{ width: 300 }} spacing={1}><Typography variant="body2">Above content</Typography><Divider variant={divVariant} textAlign={normalized(values.textAlign)}>{values.showText !== false ? "Section" : null}</Divider><Typography variant="body2">Below content</Typography></Stack>); }
    case "List": return (<List dense={values.dense === true} subheader={<ListSubheader>List subheader</ListSubheader>} sx={{ width: 320, bgcolor: "background.paper" }}><ListItemButton selected={isSelected(values)} disabled={isDisabled(values)}>{values.iconVisible !== "Hide" ? <ListItemIcon>{visibleIcon(values)}</ListItemIcon> : null}<ListItemText primary="Primary item" secondary="Secondary text" /></ListItemButton><ListItemButton disabled={isDisabled(values)}>{values.iconVisible !== "Hide" ? <ListItemIcon><Settings /></ListItemIcon> : null}<ListItemText primary="Settings" secondary="Manage preferences" /></ListItemButton><ListItemButton disabled={isDisabled(values)}>{values.iconVisible !== "Hide" ? <ListItemIcon><Info /></ListItemIcon> : null}<ListItemText primary="Info" /></ListItemButton></List>);
    case "ListItem": return (<List dense={values.dense === true} sx={{ width: 320, bgcolor: "background.paper" }}><ListItem disableGutters={values.disableGutters === true} secondaryAction={<IconButton edge="end" disabled={isDisabled(values)}><Delete /></IconButton>} disabled={isDisabled(values)}>{values.iconVisible !== "Hide" ? <ListItemIcon>{visibleIcon(values)}</ListItemIcon> : null}<ListItemText primary="ListItem" secondary="Secondary line" /></ListItem><ListItem disabled={isDisabled(values)} disableGutters={values.disableGutters === true}>{values.iconVisible !== "Hide" ? <ListItemIcon><Settings /></ListItemIcon> : null}<ListItemText primary="Another item" /></ListItem></List>);
    case "ListItemButton": return (<List dense={values.dense === true} sx={{ width: 320, bgcolor: "background.paper" }}><ListItemButton alignItems={normalized(values.alignItems) === "flex start" ? "flex-start" : "center"} selected={isSelected(values)} disabled={isDisabled(values)}>{values.iconVisible !== "Hide" ? <ListItemIcon>{visibleIcon(values)}</ListItemIcon> : null}<ListItemText primary="ListItemButton" secondary="Click to activate" /></ListItemButton><ListItemButton disabled={isDisabled(values)}>{values.iconVisible !== "Hide" ? <ListItemIcon><Settings /></ListItemIcon> : null}<ListItemText primary="Another action" /></ListItemButton></List>);
    case "ListItemText": return (<List sx={{ width: 320, bgcolor: "background.paper" }}><ListItem selected={isSelected(values)} disabled={isDisabled(values)}>{values.iconVisible !== "Hide" ? <ListItemIcon>{visibleIcon(values)}</ListItemIcon> : null}<ListItemText inset={values.inset === true} primary="Primary text" secondary={values.secondary !== false ? "Secondary text line" : undefined} /></ListItem></List>);
    case "ListItemAvatar": return (<List dense={values.dense === true} sx={{ width: 320, bgcolor: "background.paper" }}><ListItem selected={isSelected(values)} disabled={isDisabled(values)}><ListItemAvatar><Avatar>{values.iconVisible === "Hide" ? "A" : visibleIcon(values)}</Avatar></ListItemAvatar><ListItemText primary="With avatar" secondary="ListItemAvatar" /></ListItem><ListItem disabled={isDisabled(values)}><ListItemAvatar><Avatar sx={{ bgcolor: "primary.main" }}><Person /></Avatar></ListItemAvatar><ListItemText primary="Second item" secondary="Another entry" /></ListItem></List>);
    case "ListItemIcon": return (<List dense={values.dense === true} sx={{ width: 300, bgcolor: "background.paper" }}><ListItem selected={isSelected(values)} disabled={isDisabled(values)}><ListItemIcon>{values.iconVisible === "Hide" ? null : visibleIcon(values)}</ListItemIcon><ListItemText primary="ListItemIcon" secondary="Icon at start" /></ListItem><ListItem disabled={isDisabled(values)}><ListItemIcon><Settings /></ListItemIcon><ListItemText primary="Settings" /></ListItem></List>);
    case "ListItemSecondaryAction": { const actionType = values.actionType || "IconButton"; return (<List sx={{ width: 320, bgcolor: "background.paper" }}><ListItem disabled={isDisabled(values)} secondaryAction={actionType === "Checkbox" ? <Checkbox edge="end" checked={isSelected(values)} disabled={isDisabled(values)} /> : actionType === "Switch" ? <Switch edge="end" checked={isSelected(values)} disabled={isDisabled(values)} /> : <IconButton edge="end" disabled={isDisabled(values)}>{values.iconVisible === "Hide" ? <Delete /> : visibleIcon(values)}</IconButton>}>{values.iconVisible !== "Hide" ? <ListItemIcon>{visibleIcon(values)}</ListItemIcon> : null}<ListItemText primary="ListItemSecondaryAction" secondary="Trailing control" /></ListItem></List>); }
    case "ListSubheader": return (<List sx={{ width: 300, bgcolor: "background.paper" }}><ListSubheader inset={normalized(values.variant) === "inset"} disableGutters={values.disableGutters === true} disableSticky={values.disableSticky === true}>Section header</ListSubheader><ListItemButton><ListItemText primary="Item under header" /></ListItemButton><ListItemButton><ListItemText primary="Another item" /></ListItemButton></List>);
    case "Table": return (<TableContainer component={Paper} sx={{ width: 390, maxWidth: "100%" }}><Table size={muiSize(values.size)} stickyHeader={values.stickyHeader === true}><TableHead><TableRow><TableCell><TableSortLabel active direction="asc">Name</TableSortLabel></TableCell><TableCell>Status</TableCell><TableCell align="right">Score</TableCell></TableRow></TableHead><TableBody><TableRow selected={isSelected(values)} hover><TableCell>Alpha</TableCell><TableCell>Active</TableCell><TableCell align="right">98</TableCell></TableRow><TableRow hover><TableCell>Beta</TableCell><TableCell>Pending</TableCell><TableCell align="right">72</TableCell></TableRow></TableBody><TableFooter><TableRow><TablePagination count={100} page={0} rowsPerPage={10} onPageChange={() => {}} rowsPerPageOptions={[10, 25]} /></TableRow></TableFooter></Table></TableContainer>);
    case "TableBody": return (<TableContainer component={Paper} sx={{ width: 390, maxWidth: "100%" }}><Table size={muiSize(values.size)}><TableHead><TableRow><TableCell>Name</TableCell><TableCell>Status</TableCell><TableCell align="right">Value</TableCell></TableRow></TableHead><TableBody><TableRow selected={isSelected(values)} hover><TableCell>Row A</TableCell><TableCell>Active</TableCell><TableCell align="right">100</TableCell></TableRow><TableRow hover><TableCell>Row B</TableCell><TableCell>Idle</TableCell><TableCell align="right">42</TableCell></TableRow><TableRow hover><TableCell>Row C</TableCell><TableCell>Error</TableCell><TableCell align="right">7</TableCell></TableRow></TableBody></Table></TableContainer>);
    case "TableCell": return (<TableContainer component={Paper} sx={{ width: 390, maxWidth: "100%" }}><Table size={muiSize(values.size)}><TableHead><TableRow><TableCell align={normalized(values.align)} component={values.isHeader ? "th" : undefined} scope={values.isHeader ? "col" : undefined}>Name</TableCell><TableCell align="left">Status</TableCell><TableCell align="right">Score</TableCell></TableRow></TableHead><TableBody><TableRow selected={isSelected(values)}><TableCell align={normalized(values.align)}>Cell value</TableCell><TableCell>Active</TableCell><TableCell align="right">88</TableCell></TableRow></TableBody></Table></TableContainer>);
    case "TableHead": return (<TableContainer component={Paper} sx={{ width: 390, maxWidth: "100%" }}><Table size={muiSize(values.size)} stickyHeader={values.stickyHeader === true}><TableHead><TableRow selected={isSelected(values)}><TableCell><TableSortLabel active direction="asc">Column A</TableSortLabel></TableCell><TableCell>Column B</TableCell><TableCell align="right">Column C</TableCell></TableRow></TableHead><TableBody><TableRow><TableCell>Alpha</TableCell><TableCell>Beta</TableCell><TableCell align="right">99</TableCell></TableRow></TableBody></Table></TableContainer>);
    case "TableRow": return (<TableContainer component={Paper} sx={{ width: 390, maxWidth: "100%" }}><Table size={muiSize(values.size)}><TableHead><TableRow><TableCell>Name</TableCell><TableCell>Status</TableCell><TableCell align="right">Value</TableCell></TableRow></TableHead><TableBody><TableRow selected={isSelected(values)} hover={values.hover !== false}><TableCell>Highlighted row</TableCell><TableCell>Active</TableCell><TableCell align="right">42</TableCell></TableRow><TableRow hover={values.hover !== false}><TableCell>Normal row</TableCell><TableCell>Idle</TableCell><TableCell align="right">17</TableCell></TableRow></TableBody></Table></TableContainer>);
    case "TableSortLabel": return (<TableContainer component={Paper} sx={{ width: 390, maxWidth: "100%" }}><Table><TableHead><TableRow><TableCell><TableSortLabel active={values.active !== false} direction={normalized(values.direction) === "desc" ? "desc" : "asc"} disabled={isDisabled(values)}>Name</TableSortLabel></TableCell><TableCell><TableSortLabel direction="asc">Status</TableSortLabel></TableCell><TableCell align="right"><TableSortLabel direction="desc">Score</TableSortLabel></TableCell></TableRow></TableHead><TableBody><TableRow><TableCell>Alpha</TableCell><TableCell>Active</TableCell><TableCell align="right">98</TableCell></TableRow></TableBody></Table></TableContainer>);
    case "TablePagination": return (<TableContainer component={Paper} sx={{ width: 420, maxWidth: "100%" }}><Table size={muiSize(values.size)}><TableHead><TableRow><TableCell>Name</TableCell><TableCell>Status</TableCell></TableRow></TableHead><TableBody><TableRow><TableCell>Sample row</TableCell><TableCell>Active</TableCell></TableRow></TableBody><TableFooter><TableRow><TablePagination count={parseInt(values.count || "100", 10)} page={0} rowsPerPage={parseInt(values.rowsPerPage || "10", 10)} onPageChange={() => {}} rowsPerPageOptions={[5, 10, 25]} /></TableRow></TableFooter></Table></TableContainer>);
    case "TableContainer":
    case "TableFooter":
    case "TablePaginationActions": {
      // TablePaginationActions is MUI-internal; show it embedded in a TablePagination
      return (
        <TableContainer component={Paper} sx={{ width: 420, maxWidth: "100%" }}>
          <Table size="small">
            <TableHead><TableRow><TableCell>Name</TableCell><TableCell>Status</TableCell></TableRow></TableHead>
            <TableBody><TableRow><TableCell>Sample row</TableCell><TableCell>Active</TableCell></TableRow></TableBody>
            <TableFooter>
              <TableRow>
                <TablePagination
                  count={parseInt(values.count || "100", 10)}
                  page={1}
                  rowsPerPage={10}
                  onPageChange={() => {}}
                  rowsPerPageOptions={[5, 10, 25]}
                  labelDisplayedRows={({ from, to, count }) => `${from}–${to} of ${count} — actions shown right`}
                />
              </TableRow>
            </TableFooter>
          </Table>
        </TableContainer>
      );
    }
    case "Tooltip": return <Tooltip arrow={values.arrow !== false} open={isOpen(values)} placement={normalized(values.placement || "Bottom")} title={values.tooltipText || "Helpful tooltip"}><Button variant="outlined">Hover me</Button></Tooltip>;
    case "Typography": return <Typography color={values.color || "text.primary"} gutterBottom={values.gutterBottom === true} noWrap={values.noWrap === true} variant={values.variant || "h6"} sx={{ maxWidth: 360 }}>{values.text === "Agentic" ? "Agentic" : values.text === "Design system" ? "Design system" : "Label"}</Typography>;
    case "Icon": {
      const iconSz = muiSize(values.size) === "small" ? "small" : muiSize(values.size) === "large" ? "large" : "medium";
      return <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 2, flexWrap: "wrap" }}>
        {iconElement(values.icon || "Star", { fontSize: iconSz, color: muiColor(values.color) || "inherit" })}
        <Typography variant="caption" color="text.secondary">{values.icon || "Star"}</Typography>
      </Box>;
    }
    case "SvgIcon": { const paths = { star: "M12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26z", heart: "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z", circle: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z", custom: "M12 2 15 9h7l-5.5 4.5L18.5 21 12 16.8 5.5 21l2-7.5L2 9h7z" }; const pathKey = normalized(values.variant || "star"); return <SvgIcon color={muiColor(values.color)} fontSize={muiSize(values.size)}><path d={paths[pathKey] || paths.star} /></SvgIcon>; }
    case "ImageList":
    case "ImageListItem":
    case "ImageListItemBar": {
      return (
        <ImageList variant={muiVariant(values.variant, "standard")} cols={3} rowHeight={88} sx={{ width: 330, maxWidth: "100%" }}>
          {["#1976d2", "#2e7d32", "#ed6c02", "#9c27b0", "#0288d1", "#d32f2f"].map((bg, index) => (
            <ImageListItem key={bg}>
              <Box sx={{ bgcolor: bg, height: 88 }} />
              {values.variant !== "Standard" || component === "ImageListItemBar" ? <ImageListItemBar title={`Item ${index + 1}`} subtitle="MUI" actionIcon={<IconButton sx={{ color: "white" }}>{iconElement(values.icon || "Info")}</IconButton>} /> : null}
            </ImageListItem>
          ))}
        </ImageList>
      );
    }
    default:
      return null;
  }
}

function renderFeedbackPreview(component, values) {
  switch (component) {
    case "Alert": return (<Alert icon={values.iconVisible === "Hide" ? false : iconElement(values.icon)} severity={normalized(values.severity || "success")} variant={muiVariant(values.variant, "standard")}>{values.showTitle !== false && <AlertTitle>{values.severity || "Success"}</AlertTitle>}This is a {normalized(values.severity || "success")} alert.</Alert>);
    case "AlertTitle": return (<Alert icon={values.iconVisible === "Hide" ? false : iconElement(values.icon)} severity={normalized(values.severity || "info")} variant={muiVariant(values.variant, "standard")}><AlertTitle>{values.severity || "Info"}</AlertTitle>This is an informational alert with a title.</Alert>);
    case "Backdrop": return (<Box sx={{ position: "relative", width: 320, height: 180, bgcolor: "grey.100", display: "grid", placeItems: "center", borderRadius: 1, overflow: "hidden" }}><Typography variant="body2">Page content behind backdrop</Typography><Backdrop open={isOpen(values)} sx={{ color: "#fff", position: "absolute" }}>{values.showProgress !== false && <CircularProgress color="inherit" />}</Backdrop></Box>);
    case "CircularProgress": return (<Stack direction="row" spacing={3} alignItems="center"><CircularProgress color={muiColor(values.color)} size={muiSize(values.size) === "small" ? 24 : muiSize(values.size) === "large" ? 56 : 40} variant={muiVariant(values.variant, "indeterminate") === "determinate" ? "determinate" : "indeterminate"} value={Number(values.value)} />{muiVariant(values.variant, "indeterminate") === "determinate" && <Typography variant="caption">{values.value}%</Typography>}</Stack>);
    case "LinearProgress": return (<Stack spacing={2} sx={{ width: 300 }}><LinearProgress color={muiColor(values.color)} variant={normalized(values.variant || "determinate")} value={Number(values.value)} valueBuffer={Math.min(100, Number(values.value) + 15)} />{normalized(values.variant || "determinate") === "determinate" && <Typography variant="caption" align="center">{values.value}% complete</Typography>}</Stack>);
    case "Skeleton": { const skVariant = muiVariant(values.variant, "rounded"); const skAnim = values.animation === "None" ? false : normalized(values.animation || "pulse"); const dimMap = { text: { width: 260 }, circular: { height: 56, width: 56 }, rectangular: { height: 120, width: 260 }, rounded: { height: 120, width: 260 } }; if (values.showComposite) { return (<Stack direction="row" spacing={2} sx={{ width: 300 }}><Skeleton animation={skAnim} variant="circular" width={48} height={48} /><Stack spacing={1} sx={{ flex: 1 }}><Skeleton animation={skAnim} variant="text" sx={{ fontSize: "1rem" }} /><Skeleton animation={skAnim} variant="text" sx={{ fontSize: "1rem", width: "60%" }} /></Stack></Stack>); } return <Skeleton animation={skAnim} variant={skVariant} {...dimMap[skVariant]} />; }
    case "Dialog":
    case "DialogActions":
    case "DialogContent":
    case "DialogContentText":
    case "DialogTitle": return (<Box sx={{ height: 260, position: "relative", width: 420 }}><Dialog open={isOpen(values)} disablePortal hideBackdrop maxWidth={values.maxWidth || "xs"} fullWidth={values.fullWidth !== false} sx={{ position: "absolute" }} PaperProps={{ sx: { m: 0, position: "relative", width: "100%" } }}><DialogTitle>Confirm action</DialogTitle><DialogContent><DialogContentText>{values.text || "Label"} — are you sure you want to proceed with this action?</DialogContentText></DialogContent><DialogActions><Button>Cancel</Button><Button variant="contained">Confirm</Button></DialogActions></Dialog></Box>);
    case "Modal": return (<Box sx={{ height: 240, position: "relative", width: 360, bgcolor: "grey.100", borderRadius: 1 }}><Box sx={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", pointerEvents: "none" }}><Typography variant="body2" color="text.secondary">Page content</Typography></Box><Modal open={isOpen(values)} disablePortal hideBackdrop sx={{ alignItems: "center", display: "flex", justifyContent: "center", position: "absolute", inset: 0 }}><Paper sx={{ p: 3, width: 260 }}><Typography variant="h6" gutterBottom>Modal title</Typography><Typography variant="body2">{values.text || "Label"} modal content.</Typography><Box sx={{ mt: 2, display: "flex", justifyContent: "flex-end", gap: 1 }}><Button size="small">Cancel</Button><Button size="small" variant="contained">OK</Button></Box></Paper></Modal></Box>);
    case "Snackbar": return (<Box sx={{ position: "relative", width: 360, height: 120, bgcolor: "grey.100", borderRadius: 1, overflow: "hidden" }}><Box sx={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}><Typography variant="body2" color="text.secondary">App content area</Typography></Box><Snackbar anchorOrigin={{ vertical: normalized(values.anchorV || "bottom"), horizontal: normalized(values.anchorH || "center") }} open={isOpen(values)} sx={{ position: "absolute" }}><SnackbarContent message={`${values.text || "Label"} notification`} action={<Button color="inherit" size="small">Undo</Button>} /></Snackbar></Box>);
    case "SnackbarContent": return (<SnackbarContent message={`${values.text || "Label"} message`} action={values.showAction !== false ? <Button color="inherit" size="small">OK</Button> : undefined} sx={{ maxWidth: 360 }} />);
    default:
      return null;
  }
}

function renderSurfacePreview(component, values) {
  switch (component) {
    case "Accordion":
    case "AccordionSummary":
    case "AccordionDetails":
    case "AccordionActions": return (<Stack spacing={1} sx={{ width: 360 }}><Accordion defaultExpanded={isOpen(values)} disabled={isDisabled(values)}><AccordionSummary expandIcon={iconElement("Add", { sx: { transform: "rotate(45deg)" } })}><Typography fontWeight={500}>Accordion panel 1</Typography></AccordionSummary><AccordionDetails><Typography variant="body2">Details region: configuration, settings, or descriptive content lives here.</Typography></AccordionDetails>{values.showActions !== false && <AccordionActions><Button size="small">Cancel</Button><Button size="small" variant="contained">Apply</Button></AccordionActions>}</Accordion><Accordion disabled={isDisabled(values)}><AccordionSummary expandIcon={iconElement("Add", { sx: { transform: "rotate(45deg)" } })}><Typography fontWeight={500}>Accordion panel 2</Typography></AccordionSummary><AccordionDetails><Typography variant="body2">Second panel content area.</Typography></AccordionDetails></Accordion></Stack>);
    case "AppBar":
    case "Toolbar": return (<AppBar position="static" color={muiColor(values.color)} sx={{ width: 390 }}><Toolbar variant={values.variant === "Dense" ? "dense" : "regular"}><IconButton edge="start" color="inherit" size="small" sx={{ mr: 1 }}><MenuIcon /></IconButton><Typography variant={values.variant === "Dense" ? "subtitle1" : "h6"} sx={{ flexGrow: 1 }}>App title</Typography>{values.showSearch && <IconButton color="inherit" size="small"><Search /></IconButton>}<IconButton color="inherit" size="small"><Notifications /></IconButton><IconButton color="inherit" size="small"><Person /></IconButton></Toolbar></AppBar>);
    case "Card":
    case "CardActionArea":
    case "CardActions":
    case "CardContent":
    case "CardHeader":
    case "CardMedia": { const cardVariant = muiVariant(values.variant, "elevation"); const cardElevation = cardVariant === "outlined" ? 0 : Number(values.elevation || 3); return (<Card variant={cardVariant === "outlined" ? "outlined" : undefined} elevation={cardElevation} sx={{ opacity: isDisabled(values) ? 0.55 : 1, width: 320 }}>{values.clickable !== false ? (<CardActionArea disabled={isDisabled(values)}><CardMedia sx={{ alignItems: "center", bgcolor: "primary.light", color: "primary.contrastText", display: "flex", height: 86, justifyContent: "center" }}>{values.iconVisible === "Hide" ? null : iconElement(values.icon || "Star", { fontSize: "large" })}</CardMedia><CardHeader avatar={<Avatar>{values.iconVisible === "Hide" ? "M" : iconElement(values.icon || "Star")}</Avatar>} title="Card title" subheader="Supporting text" /></CardActionArea>) : (<><CardMedia sx={{ alignItems: "center", bgcolor: "primary.light", color: "primary.contrastText", display: "flex", height: 86, justifyContent: "center" }}>{values.iconVisible === "Hide" ? null : iconElement(values.icon || "Star", { fontSize: "large" })}</CardMedia><CardHeader avatar={<Avatar>{values.iconVisible === "Hide" ? "M" : iconElement(values.icon || "Star")}</Avatar>} title="Card title" subheader="Supporting text" /></>)}<CardContent><Typography variant="body2">Content region with descriptive text or data.</Typography></CardContent><CardActions><Button size="small">Learn more</Button><Button size="small">Share</Button></CardActions></Card>); }
    case "Paper": return (<Paper elevation={Number(values.elevation || 3)} square={values.square === "Square"} variant={muiVariant(values.variant, "elevation") === "outlined" ? "outlined" : "elevation"} sx={{ p: 3, width: 260 }}><Typography variant="subtitle2" gutterBottom>Paper surface</Typography><Typography variant="body2" color="text.secondary">Elevation {values.elevation || "3"} — {values.variant || "Elevation"}</Typography></Paper>);
    default:
      return null;
  }
}

function MenuPreview({ component, icon, open, selected, values }) {
  const [anchorEl, setAnchorEl] = React.useState(null);

  if (component === "Menu") {
    return (
      <Box sx={{ position: "relative" }}>
        <Button ref={setAnchorEl} variant="outlined">Menu anchor</Button>
        <Menu anchorEl={anchorEl} disablePortal open={open && Boolean(anchorEl)} onClose={() => {}}>
          <MenuItem selected={selected}>{values.iconVisible !== "Hide" ? <ListItemIcon>{icon}</ListItemIcon> : null}<ListItemText>{component}</ListItemText></MenuItem>
          <MenuItem>{values.iconVisible !== "Hide" ? <ListItemIcon><Settings /></ListItemIcon> : null}<ListItemText>Settings</ListItemText></MenuItem>
        </Menu>
      </Box>
    );
  }

  return (
    <Paper variant="outlined">
      <MenuList>
        <MenuItem selected={selected}>{values.iconVisible !== "Hide" ? <ListItemIcon>{icon}</ListItemIcon> : null}<ListItemText>{component}</ListItemText></MenuItem>
        <MenuItem>{values.iconVisible !== "Hide" ? <ListItemIcon><Settings /></ListItemIcon> : null}<ListItemText>Settings</ListItemText></MenuItem>
      </MenuList>
    </Paper>
  );
}

function AnchoredOverlayPreview({ component, open, values }) {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const placement = normalized(values.placement || "Bottom");

  return (
    <Box sx={{ height: 160, position: "relative", width: 320 }}>
      <Button ref={setAnchorEl} variant="outlined">Anchor</Button>
      {component === "Popover" ? (
        <Popover anchorEl={anchorEl} anchorOrigin={{ horizontal: "center", vertical: placement === "top" ? "top" : "bottom" }} disablePortal open={open && Boolean(anchorEl)} onClose={() => {}}>
          <Box sx={{ p: 2 }}>{component} content</Box>
        </Popover>
      ) : (
        <Popper anchorEl={anchorEl} disablePortal open={open && Boolean(anchorEl)} placement={placement}>
          <Paper sx={{ p: 2 }}>{component} content</Paper>
        </Popper>
      )}
    </Box>
  );
}

function ExpandMoreIcon() {
  return iconElement("Add", { sx: { transform: "rotate(45deg)" } });
}

function renderNavigationPreview(component, values) {
  switch (component) {
    case "BottomNavigation": { const bnActiveIndex = values.activeTab === "First" ? 0 : values.activeTab === "Third" ? 2 : 1; return (<BottomNavigation showLabels={values.showLabels !== "No"} value={bnActiveIndex} sx={{ width: 360 }}><BottomNavigationAction label="Home" icon={values.iconVisible === "Hide" ? undefined : <Home />} /><BottomNavigationAction label="Favorites" icon={values.iconVisible === "Hide" ? undefined : iconElement(values.icon || "Star")} /><BottomNavigationAction label="Search" icon={values.iconVisible === "Hide" ? undefined : <Search />} /></BottomNavigation>); }
    case "BottomNavigationAction": { const bnaSelected = isSelected(values); return (<BottomNavigation showLabels={values.showLabels !== "No"} value={bnaSelected ? 1 : 0} sx={{ width: 360 }}><BottomNavigationAction label="Home" icon={values.iconVisible === "Hide" ? undefined : <Home />} /><BottomNavigationAction label="Action" disabled={isDisabled(values)} icon={values.iconVisible === "Hide" ? undefined : iconElement(values.icon || "Star")} /><BottomNavigationAction label="Search" icon={values.iconVisible === "Hide" ? undefined : <Search />} /></BottomNavigation>); }
    case "Breadcrumbs": { const bcSep = values.separator === "Arrow" ? ">" : values.separator === "Dot" ? "·" : undefined; return (<Breadcrumbs maxItems={Number(values.maxItems || 4)} separator={bcSep}>{values.iconVisible !== "Hide" ? <Home fontSize="small" /> : null}<Link href="#" onClick={e => e.preventDefault()}>Library</Link><Link href="#" onClick={e => e.preventDefault()}>Category</Link><Link href="#" onClick={e => e.preventDefault()}>MUI</Link><Typography color="text.primary">Breadcrumbs</Typography></Breadcrumbs>); }
    case "Drawer": { const drawerContent = (<Box sx={{ p: 2, width: ["Top","Bottom"].includes(values.anchor) ? "100%" : 240 }}><Typography variant="h6">Drawer</Typography><List><ListItemButton>{values.iconVisible !== "Hide" ? <ListItemIcon>{iconElement(values.icon || "Inbox")}</ListItemIcon> : null}<ListItemText primary="Navigation item" /></ListItemButton><ListItemButton>{values.iconVisible !== "Hide" ? <ListItemIcon><Settings /></ListItemIcon> : null}<ListItemText primary="Settings" /></ListItemButton></List></Box>); return values.variant === "Temporary" ? (<Box sx={{ height: 240, position: "relative", width: 340 }}><Drawer open={isOpen(values)} variant="temporary" anchor={normalized(values.anchor || "Left")} hideBackdrop ModalProps={{ disablePortal: true }} PaperProps={{ sx: { position: "absolute" } }} onClose={() => {}}>{drawerContent}</Drawer></Box>) : (<Paper variant="outlined">{drawerContent}</Paper>); }
    case "SwipeableDrawer": { const swDrawerContent = (<Box sx={{ p: 2, width: ["Top","Bottom"].includes(values.anchor) ? "100%" : 240 }}><Typography variant="h6">SwipeableDrawer</Typography><List><ListItemButton>{values.iconVisible !== "Hide" ? <ListItemIcon>{iconElement(values.icon || "Inbox")}</ListItemIcon> : null}<ListItemText primary="Navigation item" /></ListItemButton></List></Box>); return values.variant === "Temporary" ? (<Box sx={{ height: 240, position: "relative", width: 340 }}><SwipeableDrawer open={isOpen(values)} variant="temporary" anchor={normalized(values.anchor || "Left")} hideBackdrop ModalProps={{ disablePortal: true }} PaperProps={{ sx: { position: "absolute" } }} onClose={() => {}} onOpen={() => {}}>{swDrawerContent}</SwipeableDrawer></Box>) : (<Paper variant="outlined">{swDrawerContent}</Paper>); }
    case "Link": { return (<Stack spacing={1}><Link href="#" color={muiColor(values.color)} underline={normalized(values.underline || "Hover")} variant={values.variant || "body1"} onClick={e => e.preventDefault()} disabled={isDisabled(values)}>{values.labelText || "Link text"}</Link><Link href="#" color={muiColor(values.color)} underline={normalized(values.underline || "Hover")} variant="body2" onClick={e => e.preventDefault()}>Secondary link</Link></Stack>); }
    case "Menu": {
      const open = isOpen(values);
      const selected = isSelected(values);
      const navIcon = values.iconVisible === "Hide" ? undefined : iconElement(values.icon);
      return <MenuPreview component={component} values={values} icon={navIcon} open={open} selected={selected} />;
    }
    case "MenuItem": { const miDense = values.dense === "Yes"; const miSelected = isSelected(values); const miDisabled = isDisabled(values); const miIcon = values.iconVisible !== "Hide" ? iconElement(values.icon || "Star") : null; return (<Paper variant="outlined"><MenuList dense={miDense}><MenuItem selected={miSelected} disabled={miDisabled}>{miIcon ? <ListItemIcon>{miIcon}</ListItemIcon> : null}<ListItemText>MenuItem</ListItemText></MenuItem>{values.divider !== false ? <Divider /> : null}<MenuItem>{values.iconVisible !== "Hide" ? <ListItemIcon><Settings /></ListItemIcon> : null}<ListItemText>Settings</ListItemText></MenuItem><MenuItem disabled><ListItemText>Disabled item</ListItemText></MenuItem></MenuList></Paper>); }
    case "MenuList": { const mlDense = values.dense === "Yes"; const mlSelected = isSelected(values); const mlIcon = values.iconVisible !== "Hide" ? iconElement(values.icon || "Star") : null; return (<Paper variant="outlined"><MenuList dense={mlDense}><MenuItem selected={mlSelected}>{mlIcon ? <ListItemIcon>{mlIcon}</ListItemIcon> : null}<ListItemText>MenuList item</ListItemText></MenuItem><MenuItem>{values.iconVisible !== "Hide" ? <ListItemIcon><Settings /></ListItemIcon> : null}<ListItemText>Settings</ListItemText></MenuItem><MenuItem divider>{values.iconVisible !== "Hide" ? <ListItemIcon><Share /></ListItemIcon> : null}<ListItemText>Share</ListItemText></MenuItem><MenuItem disabled><ListItemText>Disabled</ListItemText></MenuItem></MenuList></Paper>); }
    case "MobileStepper": { const msSteps = Number(values.steps || 4); const msActive = Math.min(msSteps - 1, Math.round((Number(values.value || 50) / 100) * (msSteps - 1))); return (<MobileStepper variant={normalized(values.variant || "Dots")} steps={msSteps} position="static" activeStep={msActive} nextButton={<Button size="small" disabled={msActive >= msSteps - 1}>Next</Button>} backButton={<Button size="small" disabled={msActive <= 0}>Back</Button>} sx={{ width: 340 }} />); }
    case "Pagination": { const pgPage = Math.max(1, Math.min(7, Math.round((Number(values.value || 50) / 100) * 6) + 1)); return (<Pagination color={muiColor(values.color)} count={7} page={pgPage} shape={normalized(values.shape || "Circular")} showFirstButton={values.showFirstButton !== false} showLastButton={values.showFirstButton !== false} size={muiSize(values.size)} variant={muiVariant(values.variant, "text")} onChange={() => {}} />); }
    case "PaginationItem": { const piSelected = isSelected(values); const piDisabled = isDisabled(values); const piType = normalized(values.type || "Page"); return (<Stack direction="row" spacing={0.5} alignItems="center"><PaginationItem type="previous" variant={muiVariant(values.variant, "text")} shape={normalized(values.shape || "circular")} color={muiColor(values.color)} size={muiSize(values.size)} /><PaginationItem type="page" page={1} variant={muiVariant(values.variant, "text")} shape={normalized(values.shape || "circular")} color={muiColor(values.color)} size={muiSize(values.size)} /><PaginationItem type="page" page={2} selected={piSelected} disabled={piDisabled} variant={muiVariant(values.variant, "text")} shape={normalized(values.shape || "circular")} color={muiColor(values.color)} size={muiSize(values.size)} /><PaginationItem type="ellipsis" variant={muiVariant(values.variant, "text")} shape={normalized(values.shape || "circular")} size={muiSize(values.size)} /><PaginationItem type="next" variant={muiVariant(values.variant, "text")} shape={normalized(values.shape || "circular")} color={muiColor(values.color)} size={muiSize(values.size)} /></Stack>); }
    case "Popover": {
      const popRef = React.useRef(null);
      const [, forceUpdate] = React.useReducer(x => x + 1, 0);
      React.useEffect(() => { if (popRef.current) forceUpdate(); }, []);
      const popOpen = isOpen(values);
      const anchorV = normalized(values.anchorVertical || "Bottom");
      const anchorH = normalized(values.anchorHorizontal || "Center");
      return (
        <Box sx={{ height: 200, position: "relative", width: 320, display: "flex", alignItems: "center", justifyContent: "center", overflow: "visible" }}>
          <Button ref={popRef} variant="outlined">Anchor element</Button>
          <Popover anchorEl={popRef.current} anchorOrigin={{ vertical: anchorV, horizontal: anchorH }} disablePortal open={popOpen && Boolean(popRef.current)} onClose={() => {}}>
            <Box sx={{ p: 2 }}><Typography variant="body2" fontWeight={500}>Popover content</Typography><Typography variant="caption" color="text.secondary">Anchored {anchorV} / {anchorH}</Typography></Box>
          </Popover>
        </Box>
      );
    }
    case "Popper": {
      const popperRef = React.useRef(null);
      const [, forcePopper] = React.useReducer(x => x + 1, 0);
      React.useEffect(() => { if (popperRef.current) forcePopper(); }, []);
      const popperOpen = isOpen(values);
      const rawPlacement = normalized(values.placement || "Bottom");
      const popperPlacement = rawPlacement.replace(" ", "-");
      return (
        <Box sx={{ height: 200, position: "relative", width: 320, display: "flex", alignItems: "center", justifyContent: "center", overflow: "visible" }}>
          <Button ref={popperRef} variant="outlined">Anchor element</Button>
          <Popper anchorEl={popperRef.current} disablePortal open={popperOpen && Boolean(popperRef.current)} placement={popperPlacement}>
            <Paper elevation={3} sx={{ p: 2 }}><Typography variant="body2" fontWeight={500}>Popper content</Typography><Typography variant="caption" color="text.secondary">Placement: {popperPlacement}</Typography></Paper>
          </Popper>
        </Box>
      );
    }
    case "SpeedDial": { const sdDir = normalized(values.direction || "Up"); const sdOpen = isOpen(values); const sdPositions = { up: { bottom: 16, right: 16 }, down: { top: 16, right: 16 }, left: { bottom: 16, right: 16 }, right: { bottom: 16, left: 16 } }; const sdPos = sdPositions[sdDir] || sdPositions.up; return (<Box sx={{ height: 180, position: "relative", width: 260 }}><SpeedDial ariaLabel="SpeedDial preview" direction={sdDir} icon={<SpeedDialIcon icon={iconElement(values.icon || "Add")} />} open={sdOpen} sx={{ position: "absolute", ...sdPos }}><SpeedDialAction icon={<Share />} tooltipTitle="Share" /><SpeedDialAction icon={<Edit />} tooltipTitle="Edit" /><SpeedDialAction icon={<Delete />} tooltipTitle="Delete" /></SpeedDial></Box>); }
    case "SpeedDialAction": { return (<Box sx={{ height: 180, position: "relative", width: 260 }}><SpeedDial ariaLabel="SpeedDialAction preview" direction="up" icon={<SpeedDialIcon />} open={isOpen(values)} sx={{ bottom: 16, position: "absolute", right: 16 }}><SpeedDialAction icon={iconElement(values.icon || "Share")} tooltipTitle="Action" tooltipOpen={values.tooltipOpen === "Always open"} /><SpeedDialAction icon={<Edit />} tooltipTitle="Edit" tooltipOpen={values.tooltipOpen === "Always open"} /></SpeedDial></Box>); }
    case "SpeedDialIcon": { return (<Box sx={{ height: 180, position: "relative", width: 260 }}><SpeedDial ariaLabel="SpeedDialIcon preview" direction="up" icon={<SpeedDialIcon icon={iconElement(values.icon || "Add")} openIcon={<Edit />} />} open={isOpen(values)} sx={{ bottom: 16, position: "absolute", right: 16 }}><SpeedDialAction icon={<Share />} tooltipTitle="Share" /><SpeedDialAction icon={<Edit />} tooltipTitle="Edit" /></SpeedDial></Box>); }
    case "Stepper": { const stepperActive = Number(values.activeStep || 2) - 1; const stepperAlt = values.alternativeLabel !== false && values.orientation !== "Vertical"; return (<Stepper activeStep={stepperActive} orientation={normalized(values.orientation)} alternativeLabel={stepperAlt} sx={{ width: values.orientation === "Vertical" ? 260 : 420, maxWidth: "100%" }}><Step completed={stepperActive > 0}><StepLabel>Install</StepLabel>{normalized(values.orientation) === "vertical" ? <StepContent><Typography variant="body2">Install dependencies</Typography></StepContent> : null}</Step><Step completed={stepperActive > 1}><StepLabel>Configure</StepLabel>{normalized(values.orientation) === "vertical" ? <StepContent><Typography variant="body2">Set up configuration</Typography></StepContent> : null}</Step><Step><StepLabel>Deploy</StepLabel>{normalized(values.orientation) === "vertical" ? <StepContent><Typography variant="body2">Ship to production</Typography></StepContent> : null}</Step></Stepper>); }
    case "Step": { const stepActive = values.stepState === "Active"; const stepCompleted = values.stepState === "Completed"; const stepError = values.stepState === "Error"; const stepDisabled = values.stepState === "Disabled"; return (<Stepper activeStep={stepActive ? 1 : stepCompleted ? 2 : 0} orientation={normalized(values.orientation)} sx={{ width: values.orientation === "Vertical" ? 260 : 380, maxWidth: "100%" }}><Step completed><StepLabel>Before</StepLabel></Step><Step active={stepActive} completed={stepCompleted} disabled={stepDisabled}><StepLabel error={stepError} optional={values.optional !== false ? <Typography variant="caption">Optional</Typography> : undefined}>Current step</StepLabel>{normalized(values.orientation) === "vertical" ? <StepContent><Typography variant="body2">Step content here</Typography></StepContent> : null}</Step><Step><StepLabel>After</StepLabel></Step></Stepper>); }
    case "StepButton": { const sbActive = values.stepState === "Active"; const sbCompleted = values.stepState === "Completed"; return (<Stepper activeStep={sbActive ? 1 : sbCompleted ? 2 : 0} nonLinear orientation={normalized(values.orientation)} sx={{ width: values.orientation === "Vertical" ? 260 : 380, maxWidth: "100%" }}><Step completed><StepButton onClick={() => {}}>Before</StepButton></Step><Step active={sbActive} completed={sbCompleted}><StepButton onClick={() => {}}>{values.stepState || "Active"} step</StepButton></Step><Step><StepButton onClick={() => {}}>After</StepButton></Step></Stepper>); }
    case "StepConnector": { const scActive = values.stepState === "Active"; const scCompleted = values.stepState === "Completed"; return (<Stepper activeStep={scActive ? 1 : scCompleted ? 2 : 0} orientation={normalized(values.orientation)} connector={<StepConnector />} sx={{ width: values.orientation === "Vertical" ? 260 : 380, maxWidth: "100%" }}><Step completed><StepLabel>Step 1</StepLabel></Step><Step active={scActive} completed={scCompleted}><StepLabel>Step 2</StepLabel></Step><Step><StepLabel>Step 3</StepLabel></Step></Stepper>); }
    case "StepContent": { const sctActive = values.stepState === "Active"; const sctCompleted = values.stepState === "Completed"; return (<Stepper activeStep={sctActive ? 1 : sctCompleted ? 2 : 0} orientation="vertical" sx={{ width: 280 }}><Step completed><StepLabel>First step</StepLabel><StepContent><Typography variant="body2">First step content.</Typography></StepContent></Step><Step active={sctActive} completed={sctCompleted}><StepLabel>StepContent</StepLabel><StepContent><Typography variant="body2">{values.labelText || "Step content text here."}</Typography><Box sx={{ mt: 1 }}><Button size="small" variant="contained">Continue</Button><Button size="small" sx={{ ml: 1 }}>Back</Button></Box></StepContent></Step><Step><StepLabel>Final step</StepLabel><StepContent><Typography variant="body2">Last step content.</Typography></StepContent></Step></Stepper>); }
    case "StepIcon": { const siActive = values.stepState === "Active"; const siCompleted = values.stepState === "Completed"; const siError = values.stepState === "Error"; return (<Stack direction="row" spacing={3} alignItems="center"><Stack alignItems="center" spacing={0.5}><StepIcon icon={1} active={false} completed={true} error={false} /><Typography variant="caption">Completed</Typography></Stack><Stack alignItems="center" spacing={0.5}><StepIcon icon={Number(values.iconNum || 1)} active={siActive} completed={siCompleted} error={siError} /><Typography variant="caption">{values.stepState || "Active"}</Typography></Stack><Stack alignItems="center" spacing={0.5}><StepIcon icon={3} active={false} completed={false} error={false} /><Typography variant="caption">Default</Typography></Stack></Stack>); }
    case "StepLabel": { const slActive = values.stepState === "Active"; const slCompleted = values.stepState === "Completed"; const slError = values.stepState === "Error"; const slDisabled = values.stepState === "Disabled"; return (<Stepper activeStep={slActive ? 1 : slCompleted ? 2 : 0} orientation={normalized(values.orientation)} sx={{ width: values.orientation === "Vertical" ? 260 : 380, maxWidth: "100%" }}><Step completed><StepLabel>Before</StepLabel></Step><Step active={slActive} completed={slCompleted} disabled={slDisabled}><StepLabel error={slError} optional={values.optional !== false ? <Typography variant="caption">Optional</Typography> : undefined}>{values.labelText || "StepLabel"}</StepLabel></Step><Step><StepLabel>After</StepLabel></Step></Stepper>); }
    case "Tab": { const tabDisabled = isDisabled(values); const tabSelected = isSelected(values); const tabIcon = values.iconVisible !== "Hide" ? iconElement(values.icon || "Star", { fontSize: "small" }) : undefined; const tabIconPos = normalized(values.iconPosition || "Start"); return (<Tabs value={tabSelected ? 1 : 0} sx={{ borderBottom: 1, borderColor: "divider" }}><Tab icon={values.iconVisible !== "Hide" ? <Home fontSize="small" /> : undefined} iconPosition={tabIconPos} label="Home" /><Tab icon={tabIcon} iconPosition={tabIconPos} label={values.labelText || "Tab"} disabled={tabDisabled} /><Tab icon={values.iconVisible !== "Hide" ? <Settings fontSize="small" /> : undefined} iconPosition={tabIconPos} label="Settings" /></Tabs>); }
    case "Tabs": { const tabsVariant = values.variant === "FullWidth" ? "fullWidth" : values.variant === "Scrollable" ? "scrollable" : "standard"; const tabsTextColor = normalized(values.textColor || "Primary"); const tabsIndicator = normalized(values.indicatorColor || "Primary"); const tabsOrientation = normalized(values.orientation); const tabsIconPos = normalized(values.iconPosition || "Start"); const tabsIcon = values.iconVisible !== "Hide" ? iconElement(values.icon || "Star", { fontSize: "small" }) : undefined; return (<Tabs value={1} variant={tabsVariant} textColor={tabsTextColor} indicatorColor={tabsIndicator} orientation={tabsOrientation} scrollButtons="auto" sx={{ borderRight: tabsOrientation === "vertical" ? 1 : 0, borderBottom: tabsOrientation === "vertical" ? 0 : 1, borderColor: "divider", maxWidth: tabsOrientation === "vertical" ? 200 : 420 }}><Tab icon={values.iconVisible !== "Hide" ? <Home fontSize="small" /> : undefined} iconPosition={tabsIconPos} label="One" /><Tab icon={tabsIcon} iconPosition={tabsIconPos} label="Tabs" /><Tab icon={values.iconVisible !== "Hide" ? <Settings fontSize="small" /> : undefined} iconPosition={tabsIconPos} label="Three" /></Tabs>); }
    case "TabScrollButton": { return (<Stack direction="row" spacing={2} alignItems="center"><TabScrollButton direction="left" orientation={normalized(values.orientation)} disabled={isDisabled(values)} /><Typography variant="caption" color="text.secondary">Scroll button</Typography><TabScrollButton direction="right" orientation={normalized(values.orientation)} disabled={isDisabled(values)} /></Stack>); }
    case "Toolbar": return renderSurfacePreview("Toolbar", values);
    default:
      return null;
  }
}

function renderLayoutPreview(component, values) {
  const spacing = Number(values.spacing || 2);
  const direction = values.orientation === "Vertical" ? "column" : "row";

  if (component === "Box") {
    const sxByVariant = {
      Filled: { bgcolor: "primary.main", color: "primary.contrastText" },
      Outlined: { border: 1, borderColor: "primary.main", color: "primary.main" },
      Dashed: { border: 1, borderColor: "primary.main", borderStyle: "dashed", color: "primary.main" },
    };
    return <Box sx={{ borderRadius: 1, p: 3, ...sxByVariant[values.variant] }}>Box layout primitive</Box>;
  }

  if (["Container", "PigmentContainer"].includes(component)) {
    const ContainerComponent = component === "PigmentContainer" ? PigmentContainerPreview : Container;
    return <ContainerComponent maxWidth={values.variant || "xs"} sx={{ border: 1, borderColor: "divider", p: 2 }}><Typography>{component}</Typography><ColorBars /></ContainerComponent>;
  }

  if (["Grid", "PigmentGrid"].includes(component)) {
    const GridComponent = component === "PigmentGrid" ? PigmentGridPreview : Grid;
    return (
      <Stack spacing={1}>
        {component === "PigmentGrid" && <Typography variant="caption" color="text.secondary" sx={{ fontStyle: "italic" }}>Pigment CSS variant — same API as Grid</Typography>}
        <GridComponent container spacing={spacing} sx={{ width: 320 }}>
          {[1, 2, 3, 4].map((item) => <GridComponent key={item} size={6}><Paper sx={{ p: 1, textAlign: "center" }}>{item}</Paper></GridComponent>)}
        </GridComponent>
      </Stack>
    );
  }

  if (["Stack", "PigmentStack"].includes(component)) {
    const StackComponent = component === "PigmentStack" ? PigmentStackPreview : Stack;
    return (
      <Stack spacing={1}>
        {component === "PigmentStack" && <Typography variant="caption" color="text.secondary" sx={{ fontStyle: "italic" }}>Pigment CSS variant — same API as Stack</Typography>}
        <StackComponent direction={direction} spacing={spacing}><Chip label="One" /><Chip label="Two" /><Chip label="Three" /></StackComponent>
      </Stack>
    );
  }

  return null;
}

function renderUtilityPreview(component, values, mediaQueryResult) {
  if (component === "ClickAwayListener") {
    return <ClickAwayListener onClickAway={() => {}}><Surface width={260}>ClickAwayListener target</Surface></ClickAwayListener>;
  }

  if (["Collapse", "Fade", "Grow", "Slide", "Zoom"].includes(component)) {
    const Transition = { Collapse, Fade, Grow, Slide, Zoom }[component];
    const transitionProps = component === "Slide" ? { direction: normalized(values.placement || "Top") === "bottom" ? "up" : normalized(values.placement || "Top") } : {};
    return <Transition in={isOpen(values)} timeout={250} {...transitionProps}><Paper sx={{ p: 2 }}>{component} transition</Paper></Transition>;
  }

  if (component === "CssBaseline") {
    return <Surface width={300}>CssBaseline is active in this explorer.</Surface>;
  }

  if (component === "DefaultPropsProvider") {
    return <DefaultPropsProvider value={{ MuiButton: { defaultProps: { variant: "outlined" } } }}><Button>DefaultPropsProvider</Button></DefaultPropsProvider>;
  }

  if (component === "GlobalStyles") {
    return <><GlobalStyles styles={{ ".global-styles-sample": { textTransform: "uppercase" } }} /><Surface width={280}><span className="global-styles-sample">GlobalStyles sample</span></Surface></>;
  }

  if (component === "InitColorSchemeScript") {
    return <Surface width={320}><Typography variant="subtitle2">InitColorSchemeScript</Typography><Typography variant="body2">Theme bootstrapping helper</Typography></Surface>;
  }

  if (component === "NoSsr") {
    return <NoSsr><Surface width={240}>NoSsr rendered content</Surface></NoSsr>;
  }

  if (component === "Portal") {
    return <Portal disablePortal><Surface width={240}>Portal content</Surface></Portal>;
  }

  if (component === "ScopedCssBaseline") {
    return <ScopedCssBaseline sx={{ border: 1, borderColor: "divider", borderRadius: 1, p: 2 }}>ScopedCssBaseline content</ScopedCssBaseline>;
  }

  if (component === "Unstable_TrapFocus") {
    return <Unstable_TrapFocus open={isOpen(values)} disableAutoFocus disableEnforceFocus><Surface width={260}>TrapFocus utility target</Surface></Unstable_TrapFocus>;
  }

  if (component === "useMediaQuery") {
    return <Surface width={300}>useMediaQuery result: {mediaQueryResult ? "wide viewport" : "compact viewport"}</Surface>;
  }

  return null;
}

function ComponentPreview({ component, values }) {
  const mediaQueryResult = useMediaQuery("(min-width:700px)");
  const group = Object.entries(catalog).find(([, names]) => names.includes(component))?.[0];
  const rendered =
    renderInputPreview(component, values) ||
    renderDataDisplayPreview(component, values) ||
    renderFeedbackPreview(component, values) ||
    renderSurfacePreview(component, values) ||
    renderNavigationPreview(component, values) ||
    renderLayoutPreview(component, values) ||
    renderUtilityPreview(component, values, mediaQueryResult);

  return (
    <StateFrame values={values}>
      {rendered || <Surface width={300}>{component} is exported from MUI and grouped under {group}.</Surface>}
    </StateFrame>
  );
}

function ControlPanel({ controls: activeControls, values, onChange }) {
  if (!activeControls.length) {
    return <div className="clean-controls-empty">This utility has no interactive props to configure.</div>;
  }

  const hasStartIcon = activeControls.some(({ key }) => key === "startIcon");
  const hasEndIcon = activeControls.some(({ key }) => key === "endIcon");
  const hasSingleIcon = activeControls.some(({ key }) => key === "icon");
  const hasIconVisible = activeControls.some(({ key }) => key === "iconVisible");

  function sideEnabled(side) {
    if (side === "start") return ["Start", "Both", "Icon only"].includes(values.iconMode);
    return ["End", "Both"].includes(values.iconMode);
  }

  function updateIconMode(side, enabled) {
    const start = side === "start" ? enabled : sideEnabled("start");
    const end = side === "end" ? enabled : sideEnabled("end");
    onChange("iconMode", start && end ? "Both" : start ? "Start" : end ? "End" : "None");
  }

  const rows = activeControls
    .filter(({ key }) => !["iconMode", "startIcon", "endIcon", "iconVisible", "icon"].includes(key))
    .map(({ key, label, options, type }) => {
      if (type === "text") {
        return (
          <label className="control-row" key={`${key}-${label}`}>
            <span>{label}</span>
            <input className="control-text-input" value={values[key] ?? ""} onChange={(event) => onChange(key, event.target.value)} type="text" />
          </label>
        );
      }

      if (type === "boolean") {
        return (
          <label className="control-row control-row-inline" key={`${key}-${label}`}>
            <span>{label}</span>
            <div className="control-inline control-inline-toggle">
              <input checked={values[key] !== false} onChange={(event) => onChange(key, event.target.checked)} type="checkbox" />
              <span>{values[key] !== false ? "Shown" : "Hidden"}</span>
            </div>
          </label>
        );
      }

      return (
        <label className="control-row" key={`${key}-${label}`}>
          <span>{key === "state" ? "State preview" : label}</span>
          <select value={values[key] ?? ""} onChange={(event) => onChange(key, event.target.value)}>
            {options.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
        </label>
      );
    });

  if (hasSingleIcon) {
    rows.push(
      <label className="control-row control-row-inline" key="icon-visible">
        <span>Icon</span>
        <div className="control-inline">
          {hasIconVisible && (
            <input checked={values.iconVisible !== "Hide"} onChange={(event) => onChange("iconVisible", event.target.checked ? "Show" : "Hide")} type="checkbox" />
          )}
          <select value={values.icon ?? "Star"} onChange={(event) => onChange("icon", event.target.value)}>
            {controlOptions.iconNames.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
        </div>
      </label>
    );
  }

  if (hasStartIcon) {
    rows.push(
      <label className="control-row control-row-inline" key="icon-left">
        <span>Icon left</span>
        <div className="control-inline">
          <input checked={sideEnabled("start")} onChange={(event) => updateIconMode("start", event.target.checked)} type="checkbox" />
          <select value={values.startIcon ?? "Save"} onChange={(event) => onChange("startIcon", event.target.value)}>
            {controlOptions.iconNames.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
        </div>
      </label>
    );
  }

  if (hasEndIcon) {
    rows.push(
      <label className="control-row control-row-inline" key="icon-right">
        <span>Icon right</span>
        <div className="control-inline">
          <input checked={sideEnabled("end")} onChange={(event) => updateIconMode("end", event.target.checked)} type="checkbox" />
          <select value={values.endIcon ?? "Share"} onChange={(event) => onChange("endIcon", event.target.value)}>
            {controlOptions.iconNames.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
        </div>
      </label>
    );
  }

  return rows;
}

const tokenViewId = "__design_tokens__";

function groupBy(items, getKey) {
  return items.reduce((groups, item) => {
    const key = getKey(item);
    groups[key] = groups[key] ?? [];
    groups[key].push(item);
    return groups;
  }, {});
}

function isPaintValue(value) {
  return value.startsWith("#") || value.startsWith("rgb") || value.startsWith("hsl");
}

function TokenSection({ eyebrow, title, children, summary }) {
  return (
    <section className="tokens-section">
      <div className="tokens-section-head">
        <div>
          <p>{eyebrow}</p>
          <h2>{title}</h2>
        </div>
        {summary ? <span>{summary}</span> : null}
      </div>
      {children}
    </section>
  );
}

function TokenSwatch({ token, compact = false }) {
  return (
    <article className={compact ? "token-card token-card-compact" : "token-card"}>
      <div className="token-swatch" style={{ background: isPaintValue(token.value) ? token.value : "#f3f4f6" }} />
      <div>
        <strong>{token.name}</strong>
        <code>{token.value}</code>
        {!compact ? <p>{token.usage}</p> : null}
      </div>
    </article>
  );
}

function PrimitivePalette() {
  const families = groupBy(tokenData.primitiveColors, (token) => token.family);
  return (
    <div className="palette-family-list">
      {Object.entries(families).map(([family, colors]) => (
        <article className="palette-family" key={family}>
          <div className="palette-family-head">
            <strong>{family}</strong>
            <span>{colors.length} steps</span>
          </div>
          <div className="palette-strip">
            {colors.map((token) => (
              <div className="palette-step" key={token.name}>
                <div className="palette-chip" style={{ background: token.value }} title={`${token.name}: ${token.value}`} />
                <span>{token.step}</span>
              </div>
            ))}
          </div>
          <p>{colors.find((token) => token.step === "500")?.usage ?? colors[0]?.usage}</p>
        </article>
      ))}
    </div>
  );
}

function SemanticColors({ mode }) {
  const tokens = tokenData.semanticColors[mode];
  const groups = groupBy(tokens, (token) => token.group);
  return (
    <div className="semantic-mode">
      <h3>{mode === "light" ? "Light theme" : "Dark theme"}</h3>
      {Object.entries(groups).map(([group, colors]) => (
        <div className="semantic-group" key={`${mode}-${group}`}>
          <div className="semantic-group-title">{group}</div>
          <div className="token-grid">
            {colors.map((token) => <TokenSwatch compact key={`${mode}-${token.name}`} token={token} />)}
          </div>
        </div>
      ))}
    </div>
  );
}

function ThemeComponentColors({ mode }) {
  const groups = groupBy(tokenData.themeComponentColors[mode], (token) => token.component);
  return (
    <div className="component-color-groups">
      {Object.entries(groups).map(([component, tokens]) => (
        <article className="component-token-group" key={`${mode}-${component}`}>
          <div className="component-token-title">
            <strong>{component}</strong>
            <span>{tokens.length}</span>
          </div>
          <div className="component-token-list">
            {tokens.map((token) => (
              <div className="component-token-row" key={`${mode}-${token.name}`}>
                <span className="mini-swatch" style={{ background: isPaintValue(token.value) ? token.value : "#eef0f4" }} />
                <code>{token.name}</code>
                <span>{token.value}</span>
              </div>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}

function TypographyTokens() {
  return (
    <div className="type-token-list">
      {tokenData.typography.map((token) => (
        <article className="type-token-row" key={token.name}>
          <div className="type-sample" style={{
            fontSize: token.desktop.size,
            fontWeight: token.desktop.weight,
            letterSpacing: token.desktop.letterSpacing,
            lineHeight: token.desktop.lineHeight,
          }}>
            {token.name}
          </div>
          <div className="type-token-detail">
            <strong>{token.name}</strong>
            <p>{token.usage}</p>
            <div className="type-spec-grid">
              <div>
                <span>Desktop</span>
                <code>{token.desktop.size} / {token.desktop.lineHeight} / {token.desktop.weight}</code>
              </div>
              <div>
                <span>Mobile</span>
                <code>{token.mobile.size} / {token.mobile.lineHeight} / {token.mobile.weight}</code>
              </div>
              <div>
                <span>Letter</span>
                <code>{token.desktop.letterSpacing}</code>
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

function ScaleTokens({ type, tokens }) {
  return (
    <div className={`scale-grid scale-grid-${type}`}>
      {tokens.map((token) => (
        <article className="scale-card" key={token.name}>
          {type === "spacing" ? <span className="space-preview" style={{ width: token.value }} /> : null}
          {type === "radius" ? <span className="radius-preview" style={{ borderRadius: token.value }} /> : null}
          {type === "breakpoints" ? <span className="breakpoint-preview" style={{ width: `min(100%, calc(${token.value} / 8))` }} /> : null}
          <strong>{token.name}</strong>
          <code>{token.value}</code>
          <p>{token.usage}</p>
        </article>
      ))}
    </div>
  );
}

function ElevationAndMotion() {
  return (
    <div className="elevation-motion-grid">
      <div className="elevation-list">
        {tokenData.elevation.map((token) => (
          <article className="elevation-card" key={token.name} style={{ boxShadow: token.value === "none" ? "none" : token.value }}>
            <strong>{token.name}</strong>
            <code>{token.value}</code>
          </article>
        ))}
      </div>
      <div className="motion-list">
        {tokenData.motion.map((token) => (
          <article className="motion-row" key={token.name}>
            <strong>{token.name}</strong>
            <code>{token.value}</code>
            <p>{token.usage}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

function ComponentTokens() {
  const groups = groupBy(tokenData.componentTokens, (token) => token.component);
  return (
    <div className="component-token-groups">
      {Object.entries(groups).map(([component, tokens]) => (
        <article className="component-token-group" key={component}>
          <div className="component-token-title">
            <strong>{component}</strong>
            <span>{tokens.length} tokens</span>
          </div>
          <div className="component-token-list">
            {tokens.map((token) => (
              <div className="component-token-row" key={token.name}>
                <code>{token.name}</code>
                <span>{token.value}</span>
                <em>{token.usage}</em>
              </div>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}

function DesignTokensPage() {
  const total = Object.values(tokenData.counts).reduce((sum, count) => sum + count, 0);
  return (
    <section className="tokens-page">
      <div className="tokens-hero">
        <div>
          <p>Generated from package tokens</p>
          <h2>{total} documented token records</h2>
        </div>
        <div className="tokens-stats">
          <span>{tokenData.counts.primitiveColors} primitive colors</span>
          <span>{tokenData.counts.lightSemanticColors + tokenData.counts.darkSemanticColors} semantic colors</span>
          <span>{tokenData.counts.typography} type styles</span>
          <span>{tokenData.counts.componentTokens} component tokens</span>
        </div>
      </div>

      <TokenSection eyebrow="Colors" title="Semantic Colors" summary="Light and dark usage roles">
        <div className="semantic-grid">
          <SemanticColors mode="light" />
          <SemanticColors mode="dark" />
        </div>
      </TokenSection>

      <TokenSection eyebrow="Colors" title="Primitive Palette" summary={`${tokenData.counts.primitiveColors} swatches`}>
        <PrimitivePalette />
      </TokenSection>

      <TokenSection eyebrow="Typography" title="Desktop and Mobile Type" summary="MUI type scale">
        <TypographyTokens />
      </TokenSection>

      <TokenSection eyebrow="Layout" title="Spacing, Radius, and Breakpoints" summary="Responsive foundations">
        <div className="foundation-grid">
          <div>
            <h3>Spacing</h3>
            <ScaleTokens type="spacing" tokens={tokenData.spacing} />
          </div>
          <div>
            <h3>Radius</h3>
            <ScaleTokens type="radius" tokens={tokenData.radius} />
          </div>
          <div>
            <h3>Breakpoints</h3>
            <ScaleTokens type="breakpoints" tokens={tokenData.breakpoints} />
          </div>
        </div>
      </TokenSection>

      <TokenSection eyebrow="Behavior" title="Elevation and Motion" summary="Surface and animation tokens">
        <ElevationAndMotion />
      </TokenSection>

      <TokenSection eyebrow="Component Color Usage" title="Theme Component Colors" summary="Light theme">
        <ThemeComponentColors mode="light" />
      </TokenSection>

      <TokenSection eyebrow="Component Color Usage" title="Theme Component Colors" summary="Dark theme">
        <ThemeComponentColors mode="dark" />
      </TokenSection>

      <TokenSection eyebrow="Components" title="Component Tokens" summary={`${tokenData.counts.componentTokens} implementation tokens`}>
        <ComponentTokens />
      </TokenSection>
    </section>
  );
}

function CleanExplorer() {
  const groups = Object.entries(catalog);
  const firstComponent = "Button";
  const params = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : new URLSearchParams();

  // ── Sandbox mode: render arbitrary pre-compiled JSX ──────────────────────
  const sandboxMode = params.get("mode") === "sandbox";
  const sandboxCode = params.get("code");
  if (sandboxMode && sandboxCode) {
    return (
      <>
        <CssBaseline />
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: "100vh",
            bgcolor: "background.default",
            p: 4,
          }}
        >
          <Box className="sandbox-canvas">
            <SandboxPreview encodedCode={sandboxCode} />
          </Box>
        </Box>
      </>
    );
  }

  const componentParam = params.get("component");
  const allComponents = Object.values(catalog).flat();
  const initialSelected = params.get("view") === "tokens" ? tokenViewId : allComponents.includes(componentParam) ? componentParam : firstComponent;
  const urlValues = Object.fromEntries(
    [...params.entries()].filter(([key]) => !["component", "view", "mode", "code"].includes(key)),
  );
  const [selected, setSelected] = React.useState(initialSelected);
  const [values, setValues] = React.useState(
    initialSelected === tokenViewId
      ? defaultsFor(firstComponent)
      : { ...defaultsFor(initialSelected), ...urlValues },
  );
  const isTokenView = selected === tokenViewId;
  const selectedGroup = isTokenView ? "Foundations" : groups.find(([, names]) => names.includes(selected))?.[0] ?? "Inputs";
  const activeControls = isTokenView ? [] : componentControls(selected);

  function chooseComponent(name) {
    setSelected(name);
    if (name !== tokenViewId) {
      setValues(defaultsFor(name));
    }
  }

  function updateValue(key, value) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  const recipe = activeControls
    .filter(({ key, recipe }) => {
      if (recipe === false) return false;
      if (key === "startIcon") return ["Start", "Both", "Icon only"].includes(values.iconMode);
      if (key === "endIcon") return ["End", "Both"].includes(values.iconMode);
      if (key === "icon") return values.iconVisible !== "Hide";
      return true;
    })
    .map(({ key }) => values[key])
    .filter((value) => value !== undefined && value !== null && value !== "")
    .join(" / ");

  return (
    <>
      <CssBaseline />
      <div className="clean-shell">
        <aside className="clean-sidebar">
          <div className="clean-brand">
            <strong>UI Next</strong>
            <span>MUI component explorer</span>
          </div>
          <nav className="clean-nav">
            <div className="clean-nav-group">
              <span>Foundations</span>
              <button className={isTokenView ? "is-active" : ""} onClick={() => chooseComponent(tokenViewId)} type="button">
                Design Tokens
              </button>
            </div>
            {groups.map(([group, names]) => (
              <div className="clean-nav-group" key={group}>
                <span>{group}</span>
                {names.map((name) => (
                  <button className={name === selected ? "is-active" : ""} key={name} onClick={() => chooseComponent(name)} type="button">
                    {name}
                  </button>
                ))}
              </div>
            ))}
          </nav>
        </aside>
        <main className="clean-main">
          <header className="clean-topbar">
            <div>
              <p>{isTokenView ? "Foundations" : `MUI ${selectedGroup}`}</p>
              <h1>{isTokenView ? "Design Tokens" : selected}</h1>
            </div>
            <span>{isTokenView ? "Colors / type / layout / motion" : `MUI for Figma v7.2 - ${Object.values(catalog).flat().length} components`}</span>
          </header>
          {isTokenView ? (
            <DesignTokensPage />
          ) : (
            <section className="clean-component-layout">
              <div className="clean-preview-panel">
                <div className="clean-panel-toolbar">
                  <span>Canvas</span>
                  <code>{recipe || "default render"}</code>
                </div>
                <div className="clean-preview-canvas">
                  <ComponentPreview component={selected} values={values} />
                </div>
              </div>
              <div className="clean-controls-panel">
                <ControlPanel controls={activeControls} values={values} onChange={updateValue} />
              </div>
            </section>
          )}
        </main>
      </div>
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <ThemeProvider theme={muiTheme}>
    <CleanExplorer />
  </ThemeProvider>
);
