import React from "react";

export type ChipSize = "small" | "medium";
export type ChipColor =
  | "default"
  | "primary"
  | "secondary"
  | "error"
  | "success"
  | "warning"
  | "info";
export type ChipVariant = "filled" | "outlined";

export interface ChipProps {
  label: React.ReactNode;
  size?: ChipSize;
  color?: ChipColor;
  variant?: ChipVariant;
  disabled?: boolean;
  onDelete?: () => void;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
  /** Optional avatar/thumbnail element shown before the label (Figma: thumbnail slot) */
  avatar?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

const CancelFilledIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    style={{ display: "block", width: "100%", height: "100%" }}
  >
    <path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z" />
  </svg>
);

export function Chip({
  label,
  size = "medium",
  color = "default",
  variant = "filled",
  disabled = false,
  onDelete,
  onClick,
  avatar,
  className,
  style,
  ...props
}: ChipProps) {
  const classes = [
    "ui-chip",
    `ui-chip--${size}`,
    `ui-chip--${color}`,
    `ui-chip--${variant}`,
    disabled ? "ui-chip--disabled" : "",
    onClick ? "ui-chip--clickable" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={classes}
      style={style}
      role={onClick ? "button" : undefined}
      tabIndex={onClick && !disabled ? 0 : undefined}
      onClick={!disabled ? onClick : undefined}
      {...props}
    >
      {avatar && <div className="ui-chip__avatar">{avatar}</div>}
      <span className="ui-chip__label">{label}</span>
      {onDelete && (
        <button
          className="ui-chip__delete"
          type="button"
          aria-label="Remove"
          tabIndex={disabled ? -1 : 0}
          onClick={(e) => {
            e.stopPropagation();
            if (!disabled) onDelete();
          }}
        >
          <CancelFilledIcon />
        </button>
      )}
    </div>
  );
}
