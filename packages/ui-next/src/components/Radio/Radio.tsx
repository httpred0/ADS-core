import React from "react";

// ─── Types ──────────────────────────────────────────────────────────────────

export interface RadioProps {
  /** Whether the radio is selected. */
  checked?: boolean;
  /** Change handler — called with the native input change event. */
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  /** Palette role. Sets the ring color and inner-dot fill. */
  color?: "default" | "primary" | "secondary" | "error" | "success" | "warning" | "info";
  /** Controls the touch-target size. small=38px, medium=42px, large=46px. */
  size?: "small" | "medium" | "large";
  /** Prevents interaction and renders in the disabled palette color. */
  disabled?: boolean;
  /** Name attribute for grouping radios in a form. */
  name?: string;
  /** Value submitted with the form when this radio is selected. */
  value?: string;
  /** Accessible label — use when there is no visible sibling label. */
  "aria-label"?: string;
  "aria-labelledby"?: string;
  id?: string;
  className?: string;
  style?: React.CSSProperties;
}

// ─── Component ──────────────────────────────────────────────────────────────

export function Radio({
  checked,
  onChange,
  color = "primary",
  size = "medium",
  disabled = false,
  name,
  value,
  id,
  className,
  style,
  ...ariaProps
}: RadioProps) {
  const rootClasses = [
    "ui-radio",
    `ui-radio--${color}`,
    `ui-radio--${size}`,
    disabled ? "ui-radio--disabled" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={rootClasses} style={style}>
      <span className="ui-radio__ripple">
        <input
          type="radio"
          id={id}
          name={name}
          value={value}
          checked={checked}
          disabled={disabled}
          onChange={onChange}
          className="ui-radio__input"
          {...ariaProps}
        />
        <span className="ui-radio__circle" aria-hidden="true" />
      </span>
    </span>
  );
}
