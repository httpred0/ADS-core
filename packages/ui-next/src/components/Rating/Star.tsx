import React from "react";

// ─── Shared SVG paths ────────────────────────────────────────────────────────

/** StarSharp — filled solid star (MUI StarSharp icon path). */
const STAR_FILLED_PATH = "M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27z";

/** StarBorderSharp — outline star with inner cutout (MUI StarBorderSharp icon path). */
const STAR_OUTLINE_PATH =
  "M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24z" +
  "M12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z";

// ─── Types ──────────────────────────────────────────────────────────────────

export interface StarProps {
  /** Fill state of the star. */
  active?: "empty" | "half" | "full";
  /** Star icon size. Maps to 18 / 24 / 30 px. */
  size?: "small" | "medium" | "large";
  /** Forces the hover ripple ring to show (for previewing). */
  hovered?: boolean;
  className?: string;
  style?: React.CSSProperties;
  onClick?: React.MouseEventHandler<HTMLSpanElement>;
  onMouseEnter?: React.MouseEventHandler<HTMLSpanElement>;
  onMouseLeave?: React.MouseEventHandler<HTMLSpanElement>;
  "aria-hidden"?: boolean | "true" | "false";
}

// ─── Component ──────────────────────────────────────────────────────────────

export function Star({
  active = "empty",
  size = "medium",
  hovered = false,
  className,
  style,
  onClick,
  onMouseEnter,
  onMouseLeave,
  ...ariaProps
}: StarProps) {
  const classes = [
    "ui-star",
    `ui-star--${size}`,
    `ui-star--${active}`,
    hovered ? "ui-star--hovered" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span
      className={classes}
      style={style}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      {...ariaProps}
    >
      {active === "half" ? (
        <>
          {/* Outline star behind — grey, full width */}
          <svg
            className="ui-star__base-icon"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d={STAR_OUTLINE_PATH} />
          </svg>
          {/* Filled star overlay — gold, clipped to left 50% */}
          <span className="ui-star__half-fill" aria-hidden="true">
            <svg className="ui-star__icon" viewBox="0 0 24 24">
              <path d={STAR_FILLED_PATH} />
            </svg>
          </span>
        </>
      ) : active === "full" ? (
        <svg className="ui-star__icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d={STAR_FILLED_PATH} />
        </svg>
      ) : (
        <svg className="ui-star__icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d={STAR_OUTLINE_PATH} />
        </svg>
      )}
    </span>
  );
}
