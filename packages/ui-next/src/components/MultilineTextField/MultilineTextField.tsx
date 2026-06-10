import React from "react";
// TextField.tokens.css covers all .ui-text-field classes including multiline
import "../TextField/TextField.tokens.css";

// ─── Types ──────────────────────────────────────────────────────────────────

export type MultilineRowMode =
  | "flexible"  // auto height, grows with content
  | "rows"      // fixed exact rows (clips at max)
  | "minRows"   // grows from min, no max
  | "maxRows";  // grows up to max, then scrolls

export type MultilineRowCount = 4 | 6 | 8;

export interface MultilineTextFieldProps {
  /** Visual variant */
  variant?: "outlined" | "filled" | "standard";
  /** Field height: medium (default) or small */
  size?: "medium" | "small";
  /** Explicit state for design exploration */
  state?: "enabled" | "hovered" | "focused" | "error" | "disabled";
  /** Floating label */
  label?: string;
  /** Current value */
  value?: string;
  /** Placeholder text when value is empty */
  placeholder?: string;
  /** Optional helper / validation text */
  helperText?: string;
  /** Row-height mode */
  rowMode?: MultilineRowMode;
  /** Number of rows (used with rows / minRows / maxRows modes) */
  rowCount?: MultilineRowCount;
  onChange?: (value: string) => void;
  className?: string;
  style?: React.CSSProperties;
}

// ─── Component ──────────────────────────────────────────────────────────────

export function MultilineTextField({
  variant = "outlined",
  size = "medium",
  state = "enabled",
  label = "Label",
  value,
  placeholder,
  helperText,
  rowMode = "flexible",
  rowCount = 4,
  onChange,
  className,
  style,
}: MultilineTextFieldProps) {
  const hasValue = value !== undefined && value !== "";
  const disabled = state === "disabled";
  const error    = state === "error";
  const focused  = state === "focused";
  const hovered  = state === "hovered";
  const isActive = hasValue || focused;

  // Row modifier: rows / minRows / maxRows each map to a BEM modifier + count
  const rowModifierMap: Record<MultilineRowMode, string> = {
    flexible: "",
    rows:     `ui-text-field--rows-${rowCount}`,
    minRows:  `ui-text-field--min-rows-${rowCount}`,
    maxRows:  `ui-text-field--max-rows-${rowCount}`,
  };

  const rootClasses = [
    "ui-text-field",
    "ui-text-field--multiline",
    `ui-text-field--${variant}`,
    size === "small" ? "ui-text-field--small"    : "",
    hovered          ? "ui-text-field--hovered"  : "",
    focused          ? "ui-text-field--focused"  : "",
    error            ? "ui-text-field--error"    : "",
    disabled         ? "ui-text-field--disabled" : "",
    isActive         ? "ui-text-field--active"   : "",
    rowModifierMap[rowMode],
    className ?? "",
  ].filter(Boolean).join(" ");

  return (
    <div className={rootClasses} style={style}>
      <div className="ui-text-field__field">

        {/* Floating label */}
        <span className="ui-text-field__label">{label}</span>

        {/* Value / placeholder */}
        <div className="ui-text-field__content">
          {hasValue
            ? <span className="ui-text-field__value">{value}</span>
            : placeholder
              ? <span className="ui-text-field__value ui-text-field__placeholder">{placeholder}</span>
              : null
          }
        </div>

        {/* Notched fieldset — outlined only */}
        {variant === "outlined" && (
          <fieldset className="ui-text-field__fieldset" aria-hidden="true">
            <legend className="ui-text-field__legend"><span>{label}</span></legend>
          </fieldset>
        )}

        {/* Underline indicator — filled only */}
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

export default MultilineTextField;
