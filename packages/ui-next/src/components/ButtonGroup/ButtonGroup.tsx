import type { HTMLAttributes, ReactNode } from "react";
import "./ButtonGroup.tokens.css";

export type ButtonGroupVariant = "contained" | "outlined" | "text";
export type ButtonGroupColor =
  | "primary"
  | "secondary"
  | "error"
  | "success"
  | "warning"
  | "info"
  | "inherit";
export type ButtonGroupSize = "small" | "medium" | "large";
export type ButtonGroupOrientation = "horizontal" | "vertical";

export type ButtonGroupProps = HTMLAttributes<HTMLDivElement> & {
  variant?: ButtonGroupVariant;
  color?: ButtonGroupColor;
  size?: ButtonGroupSize;
  orientation?: ButtonGroupOrientation;
  disabled?: boolean;
  children: ReactNode;
};

export function ButtonGroup({
  variant = "outlined",
  color = "primary",
  size = "medium",
  orientation = "horizontal",
  disabled = false,
  children,
  className,
  ...props
}: ButtonGroupProps) {
  const classes = [
    "ui-button-group",
    `ui-button-group--${variant}`,
    `ui-button-group--${color}`,
    `ui-button-group--${orientation}`,
    `ui-button-group--${size}`,
    disabled ? "ui-button-group--disabled" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div role="group" className={classes} {...props}>
      {children}
    </div>
  );
}
