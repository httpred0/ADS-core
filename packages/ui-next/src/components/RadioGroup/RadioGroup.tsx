import React from "react";

// ─── Types ──────────────────────────────────────────────────────────────────

export interface RadioGroupProps {
  /**
   * The name attribute applied to every Radio inside the group.
   * Required so browsers enforce single-select behaviour.
   */
  name: string;
  /** The currently selected value (controlled). */
  value?: string;
  /** Called when the user selects a different radio. */
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  /** Palette role applied to every Radio in the group. */
  color?: "default" | "primary" | "secondary" | "error" | "success" | "warning" | "info";
  /** Touch-target size applied to every Radio in the group. */
  size?: "small" | "medium" | "large";
  /** Renders the radio items in a single horizontal row. */
  row?: boolean;
  /** Disables all Radio inputs inside the group. */
  disabled?: boolean;
  /** Optional legend displayed above the group via FormLabel. */
  label?: string;
  /** Optional helper / error message shown below the group. */
  helperText?: string;
  /** Applies error colour to the FormLabel and FormHelperText. */
  error?: boolean;
  /** The Radio + FormControlLabel items to render. */
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

// ─── Component ──────────────────────────────────────────────────────────────

export function RadioGroup({
  name,
  value,
  onChange,
  color = "primary",
  size = "medium",
  row = false,
  disabled = false,
  label,
  helperText,
  error = false,
  children,
  className,
  style,
}: RadioGroupProps) {
  const groupClasses = [
    "ui-radio-group",
    row ? "ui-radio-group--row" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  const labelClasses = [
    "ui-form-label",
    disabled ? "ui-form-label--disabled" : "",
    error ? "ui-form-label--error" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const helperClasses = [
    "ui-form-helper-text",
    disabled ? "ui-form-helper-text--disabled" : "",
    error ? "ui-form-helper-text--error" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div style={style}>
      {label && (
        <label className={labelClasses} id={`${name}-label`}>
          {label}
        </label>
      )}
      <div
        className={groupClasses}
        role="radiogroup"
        aria-labelledby={label ? `${name}-label` : undefined}
        aria-disabled={disabled ? true : undefined}
      >
        {children}
      </div>
      {helperText && <p className={helperClasses}>{helperText}</p>}
    </div>
  );
}
