import React from "react";
import "./Switch.tokens.css";

export type SwitchColor =
  | "default"
  | "primary"
  | "secondary"
  | "error"
  | "warning"
  | "info"
  | "success";

export type SwitchSize = "small" | "medium";

export type SwitchProps = {
  checked?: boolean;
  color?: SwitchColor;
  size?: SwitchSize;
  disabled?: boolean;
  hovered?: boolean;
  onChange?: (checked: boolean) => void;
  className?: string;
};

export function Switch({
  checked = false,
  color = "primary",
  size = "medium",
  disabled = false,
  hovered = false,
  onChange,
  className,
}: SwitchProps) {
  const cls = [
    "ui-switch",
    `ui-switch--${size}`,
    color !== "default" ? `ui-switch--${color}` : "",
    checked   ? "ui-switch--checked"   : "",
    disabled  ? "ui-switch--disabled"  : "",
    hovered   ? "ui-switch--hovered"   : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={cls}
      role="switch"
      aria-checked={checked}
      onClick={!disabled ? () => onChange?.(!checked) : undefined}
    >
      <div className="ui-switch__track" />
      <div className="ui-switch__knob-wrap">
        <div className="ui-switch__thumb" />
      </div>
    </div>
  );
}

export default Switch;
