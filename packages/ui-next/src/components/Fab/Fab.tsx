import React from "react";

// ─── Types ──────────────────────────────────────────────────────────────────

export interface FabProps {
  /**
   * Content rendered inside the FAB.
   * Round: pass a single icon element.
   * Extended: pass <span className="ui-fab__icon">…</span> + <span className="ui-fab__label">…</span>.
   */
  children?: React.ReactNode;
  /** Round = circular icon-only. Extended = pill-shaped with label. */
  variant?: "round" | "extended";
  /** Controls dimensions. Large is the default. */
  size?: "small" | "medium" | "large";
  /** Palette role for the background and text color. */
  color?: "default" | "primary" | "secondary" | "inherit";
  /** Renders at 38% opacity and disables pointer events. */
  disabled?: boolean;
  /** Accessible label — required for Round FABs that have no visible text. */
  "aria-label"?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  className?: string;
  style?: React.CSSProperties;
}

// ─── Component ──────────────────────────────────────────────────────────────

export function Fab({
  children,
  variant = "round",
  size = "large",
  color = "default",
  disabled = false,
  className,
  style,
  ...props
}: FabProps) {
  const classes = [
    "ui-fab",
    `ui-fab--${variant}`,
    `ui-fab--${size}`,
    color !== "default" ? `ui-fab--${color}` : "",
    disabled ? "ui-fab--disabled" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      className={classes}
      style={style}
      disabled={disabled}
      type="button"
      {...props}
    >
      {children}
    </button>
  );
}
