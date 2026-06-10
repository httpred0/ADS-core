import React from "react";
import { Switch, SwitchColor, SwitchSize } from "../Switch/Switch";
// Switch.tokens.css is already imported by Switch.tsx and covers .ui-switch-fcl styles.

export type FCLSwitchPlacement = "end" | "start" | "top" | "bottom";

export type SwitchFormControlLabelProps = {
  label?: string;
  placement?: FCLSwitchPlacement;
  checked?: boolean;
  color?: SwitchColor;
  size?: SwitchSize;
  disabled?: boolean;
  hovered?: boolean;
  onChange?: (checked: boolean) => void;
};

export function SwitchFormControlLabel({
  label = "Label",
  placement = "end",
  checked = false,
  color = "primary",
  size = "medium",
  disabled = false,
  hovered = false,
  onChange,
}: SwitchFormControlLabelProps) {
  const isColumn = placement === "top" || placement === "bottom";

  const cls = [
    "ui-switch-fcl",
    isColumn ? "ui-switch-fcl--column" : "",
    disabled ? "ui-switch-fcl--disabled" : "",
  ]
    .filter(Boolean)
    .join(" ");

  // End/Bottom: switch first, then label
  // Start/Top: label first, then switch
  const isReversed = placement === "start" || placement === "top";

  const switchEl = (
    <Switch
      checked={checked}
      color={color}
      size={size}
      disabled={disabled}
      hovered={hovered}
      onChange={onChange}
    />
  );
  const labelEl = <span className="ui-switch-fcl__label">{label}</span>;

  return (
    <label className={cls}>
      {!isReversed && switchEl}
      {labelEl}
      {isReversed && switchEl}
    </label>
  );
}

export default SwitchFormControlLabel;
