import React from "react";

// ─── Types ──────────────────────────────────────────────────────────────────

export type InputLabelColor =
  | "default"
  | "primary"
  | "secondary"
  | "error"
  | "warning"
  | "info"
  | "success";

export interface InputLabelProps {
  /** Palette color — matches the TextField's color prop. */
  color?: InputLabelColor;
  /** Applies disabled (text-disabled) styling. */
  disabled?: boolean;
  /** Applies error (error-main) colour. */
  error?: boolean;
  /** The label text. */
  children?: React.ReactNode;
  /** Associates the label with an input. */
  htmlFor?: string;
  /** When true the label is visually shrunk (0.75rem is always shown; in a real
   *  TextField implementation this prop would control the transform animation). */
  shrink?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

// ─── Component ──────────────────────────────────────────────────────────────

export function InputLabel({
  color = "default",
  disabled = false,
  error = false,
  children,
  htmlFor,
  shrink,
  className,
  style,
}: InputLabelProps) {
  const classes = [
    "ui-input-label",
    color !== "default" ? `ui-input-label--${color}` : "",
    color === "default" && error ? "ui-input-label--error" : "",
    disabled ? "ui-input-label--disabled" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <label className={classes} htmlFor={htmlFor} style={style}>
      {children}
    </label>
  );
}
