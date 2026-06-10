import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./IconButton.tokens.css";

export type IconButtonVariant = "contained" | "outlined" | "standard";
export type IconButtonColor = "primary" | "secondary" | "error" | "success" | "warning" | "info" | "inherit" | "inheritWhite";
export type IconButtonSize = "small" | "medium" | "large";
export type IconButtonEdge = "start" | "end" | false;

export type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: IconButtonVariant;
  color?: IconButtonColor;
  size?: IconButtonSize;
  edge?: IconButtonEdge;
  loading?: boolean;
  children?: ReactNode;
};

export function IconButton({
  variant = "standard",
  color = "primary",
  size = "medium",
  edge = false,
  loading = false,
  children,
  disabled,
  className,
  type = "button",
  ...props
}: IconButtonProps) {
  const classes = [
    "ui-icon-button",
    `ui-icon-button--${variant}`,
    `ui-icon-button--${color}`,
    `ui-icon-button--${size}`,
    edge ? `ui-icon-button--edge-${edge}` : "",
    loading ? "ui-icon-button--loading" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      {...props}
      aria-busy={loading || undefined}
      className={classes}
      disabled={disabled || loading}
      type={type}
    >
      <span className="ui-icon-button__icon">{children}</span>
    </button>
  );
}
