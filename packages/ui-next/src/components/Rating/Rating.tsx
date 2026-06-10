import React from "react";
import { Star } from "./Star";

// ─── Types ──────────────────────────────────────────────────────────────────

export interface RatingProps {
  /** Current rating value (controlled). Supports half-steps when precision=0.5. */
  value?: number;
  /** Default value for uncontrolled usage. */
  defaultValue?: number;
  /** Highest selectable value / number of stars rendered. Default: 5. */
  max?: number;
  /** Minimum resolution. 1 = whole stars only; 0.5 = half stars. Default: 1. */
  precision?: 0.5 | 1;
  /** Star icon size. */
  size?: "small" | "medium" | "large";
  /** Disables all interaction and applies reduced opacity. */
  disabled?: boolean;
  /** Shows the rating but blocks all interaction. */
  readOnly?: boolean;
  /** Called when the user selects a new rating. */
  onChange?: (value: number) => void;
  /** Accessible label for the widget. */
  "aria-label"?: string;
  className?: string;
  style?: React.CSSProperties;
}

// ─── Helpers ────────────────────────────────────────────────────────────────

function resolveStarActive(
  starIndex: number,
  value: number,
  precision: 0.5 | 1,
): "empty" | "half" | "full" {
  const starValue = starIndex + 1;
  if (value >= starValue) return "full";
  if (precision === 0.5 && value >= starValue - 0.5) return "half";
  return "empty";
}

// ─── Component ──────────────────────────────────────────────────────────────

export function Rating({
  value: valueProp,
  defaultValue = 0,
  max = 5,
  precision = 1,
  size = "medium",
  disabled = false,
  readOnly = false,
  onChange,
  className,
  style,
  ...ariaProps
}: RatingProps) {
  const [internalValue, setInternalValue] = React.useState(defaultValue);
  const [hoverValue, setHoverValue] = React.useState<number | null>(null);

  const isControlled = valueProp !== undefined;
  const value = isControlled ? valueProp! : internalValue;
  const displayValue = hoverValue ?? value;

  const interactive = !disabled && !readOnly;

  const classes = [
    "ui-rating",
    `ui-rating--${size}`,
    disabled ? "ui-rating--disabled" : "",
    readOnly ? "ui-rating--read-only" : "",
    interactive ? "ui-rating--interactive" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  function handleClick(i: number) {
    if (!interactive) return;
    const newValue = i + 1;
    if (!isControlled) setInternalValue(newValue);
    onChange?.(newValue);
  }

  function handleHover(i: number) {
    if (!interactive) return;
    setHoverValue(i + 1);
  }

  function handleMouseLeave() {
    setHoverValue(null);
  }

  return (
    <span
      className={classes}
      style={style}
      role="img"
      aria-label={ariaProps["aria-label"] ?? `${value} out of ${max} stars`}
      onMouseLeave={handleMouseLeave}
    >
      {Array.from({ length: max }, (_, i) => (
        <Star
          key={i}
          active={resolveStarActive(i, displayValue, precision)}
          size={size}
          onClick={() => handleClick(i)}
          onMouseEnter={() => handleHover(i)}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}
