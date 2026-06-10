import React from "react";

// ─── Types ──────────────────────────────────────────────────────────────────

export type FormLabelColor =
  | "default"
  | "primary"
  | "secondary"
  | "error"
  | "warning"
  | "info"
  | "success";

export interface FormLabelProps {
  /** Palette color override. "default" uses text-primary. */
  color?: FormLabelColor;
  /** Applies disabled (text-disabled) styling. */
  disabled?: boolean;
  /** Applies error (error-main) styling. Overridden by color="error". */
  error?: boolean;
  /** The label content. */
  children?: React.ReactNode;
  /** Associates the label with an input via id. */
  htmlFor?: string;
  className?: string;
  style?: React.CSSProperties;
}

// ─── Component ──────────────────────────────────────────────────────────────

export function FormLabel({
  color = "default",
  disabled = false,
  error = false,
  children,
  htmlFor,
  className,
  style,
}: FormLabelProps) {
  const classes = [
    "ui-form-label",
    // Palette color modifier (takes precedence over error state)
    color !== "default" ? `ui-form-label--${color}` : "",
    // State modifiers — only when no explicit color override
    color === "default" && error ? "ui-form-label--error" : "",
    disabled ? "ui-form-label--disabled" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return htmlFor ? (
    <label className={classes} htmlFor={htmlFor} style={style}>
      {children}
    </label>
  ) : (
    <span className={classes} style={style} role="presentation">
      {children}
    </span>
  );
}
