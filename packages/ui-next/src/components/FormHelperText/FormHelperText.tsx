import React from "react";

// ─── Types ──────────────────────────────────────────────────────────────────

export interface FormHelperTextProps {
  /** Applies disabled (text-disabled) styling. */
  disabled?: boolean;
  /** Applies error (error-main) colour. */
  error?: boolean;
  /** The helper text content. */
  children?: React.ReactNode;
  /** Associates this helper text with an input (via aria-describedby on the input). */
  id?: string;
  className?: string;
  style?: React.CSSProperties;
}

// ─── Component ──────────────────────────────────────────────────────────────

export function FormHelperText({
  disabled = false,
  error = false,
  children,
  id,
  className,
  style,
}: FormHelperTextProps) {
  const classes = [
    "ui-form-helper-text",
    error    ? "ui-form-helper-text--error"    : "",
    disabled ? "ui-form-helper-text--disabled" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <p className={classes} id={id} style={style}>
      {children}
    </p>
  );
}
