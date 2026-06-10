import React from "react";
import "./TextField.tokens.css";

// ─── Types ──────────────────────────────────────────────────────────────────

export type TextFieldVariant = "outlined" | "filled" | "standard";
export type TextFieldSize = "medium" | "small";
export type TextFieldState = "enabled" | "hovered" | "focused" | "error" | "disabled";

export interface TextFieldProps {
  /** Visual variant. Outlined = notched border. Filled = tinted background. Standard = underline only. */
  variant?: TextFieldVariant;
  /** Field height: medium = 56 px, small = 40 px (outlined) / 48 px (filled) */
  size?: TextFieldSize;
  /** Explicit state override (for design exploration). Functional apps drive this via focus/error/disabled. */
  state?: TextFieldState;
  /** Floating label */
  label?: string;
  /** Current value. undefined = empty (shows placeholder) */
  value?: string;
  /** Placeholder shown when value is empty */
  placeholder?: string;
  /** Optional helper / validation text below the field */
  helperText?: string;
  /** Icon or element placed before the value */
  startAdornment?: React.ReactNode;
  /** Icon or element placed after the value */
  endAdornment?: React.ReactNode;
  /** Controlled change handler */
  onChange?: (value: string) => void;
  className?: string;
  style?: React.CSSProperties;
}

// ─── Component ──────────────────────────────────────────────────────────────

export function TextField({
  variant = "outlined",
  size = "medium",
  state = "enabled",
  label = "Label",
  value,
  placeholder,
  helperText,
  startAdornment,
  endAdornment,
  onChange,
  className,
  style,
}: TextFieldProps) {
  const hasValue   = value !== undefined && value !== "";
  const disabled   = state === "disabled";
  const error      = state === "error";
  const focused    = state === "focused";
  const hovered    = state === "hovered";
  // Label floats above field when there is a value OR the field is focused
  const isActive   = hasValue || focused;

  const rootClasses = [
    "ui-text-field",
    `ui-text-field--${variant}`,
    size === "small"     ? "ui-text-field--small"    : "",
    hovered              ? "ui-text-field--hovered"  : "",
    focused              ? "ui-text-field--focused"  : "",
    error                ? "ui-text-field--error"    : "",
    disabled             ? "ui-text-field--disabled" : "",
    isActive             ? "ui-text-field--active"   : "",
    startAdornment       ? "ui-text-field--has-start-adornment" : "",
    endAdornment         ? "ui-text-field--has-end-adornment"   : "",
    className ?? "",
  ].filter(Boolean).join(" ");

  return (
    <div className={rootClasses} style={style}>
      <div className="ui-text-field__field">

        {/* Floating label */}
        <span className="ui-text-field__label">{label}</span>

        {/* Start adornment (optional) */}
        {startAdornment && (
          <div className="ui-text-field__start-adornment">{startAdornment}</div>
        )}

        {/* Value / placeholder */}
        <div className="ui-text-field__content">
          {hasValue
            ? <span className="ui-text-field__value">{value}</span>
            : placeholder
              ? <span className="ui-text-field__value ui-text-field__placeholder">{placeholder}</span>
              : null
          }
        </div>

        {/* End adornment (optional) */}
        {endAdornment && (
          <div className="ui-text-field__end-adornment">{endAdornment}</div>
        )}

        {/* Notched fieldset — outlined only */}
        {variant === "outlined" && (
          <fieldset className="ui-text-field__fieldset" aria-hidden="true">
            <legend className="ui-text-field__legend"><span>{label}</span></legend>
          </fieldset>
        )}

        {/* Underline indicator — filled / standard */}
        {variant === "filled" && (
          <div className="ui-text-field__underline" aria-hidden="true" />
        )}
      </div>

      {/* Helper / error text */}
      {helperText && (
        <p className={[
          "ui-text-field__helper",
          error ? "ui-text-field__helper--error" : "",
        ].filter(Boolean).join(" ")}>
          {helperText}
        </p>
      )}
    </div>
  );
}

export default TextField;
