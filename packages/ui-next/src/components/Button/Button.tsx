import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./Button.tokens.css";

export type ButtonVariant = "contained" | "outlined" | "text";
export type ButtonColor = "primary" | "secondary" | "error" | "success" | "warning" | "info" | "inherit" | "inheritWhite";
export type ButtonSize = "small" | "medium" | "large";
export type ButtonDensity = "comfortable" | "compact";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  color?: ButtonColor;
  size?: ButtonSize;
  density?: ButtonDensity;
  loading?: boolean;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
};

export function Button({
  variant = "contained",
  color = "primary",
  size = "medium",
  density = "comfortable",
  loading = false,
  leadingIcon,
  trailingIcon,
  children,
  disabled,
  className,
  type = "button",
  ...props
}: ButtonProps) {
  const classes = [
    "ui-button",
    `ui-button--${variant}`,
    `ui-button--${color}`,
    `ui-button--${size}`,
    `ui-button--${density}`,
    loading ? "ui-button--loading" : "",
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
      {leadingIcon ? <span className="ui-button__icon">{leadingIcon}</span> : null}
      <span className="ui-button__label">{children}</span>
      {trailingIcon ? <span className="ui-button__icon">{trailingIcon}</span> : null}
    </button>
  );
}
