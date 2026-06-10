import React from "react";
import { SwitchFormControlLabel } from "../SwitchFormControlLabel/SwitchFormControlLabel";
import { SwitchColor } from "../Switch/Switch";

export type SwitchGroupState = "enabled" | "disabled" | "error";

export type SwitchGroupProps = {
  count?: 3 | 5;
  state?: SwitchGroupState;
  row?: boolean;
  label?: string;
  helperText?: string;
  showLabel?: boolean;
  showHelper?: boolean;
  checkedIndices?: number[];
  color?: SwitchColor;
};

export function SwitchGroup({
  count = 3,
  state = "enabled",
  row = false,
  label = "Label",
  helperText = "Helper text",
  showLabel = true,
  showHelper = true,
  checkedIndices = [0],
  color = "primary",
}: SwitchGroupProps) {
  const disabled = state === "disabled";
  const error    = state === "error";

  const cls = [
    "ui-switch-group",
    row      ? "ui-switch-group--row"      : "",
    disabled ? "ui-switch-group--disabled" : "",
    error    ? "ui-switch-group--error"    : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={cls} role="group">
      {showLabel && (
        <span className="ui-switch-group__label">{label}</span>
      )}

      {Array.from({ length: count }, (_, i) => (
        <SwitchFormControlLabel
          key={i}
          label="Label"
          checked={checkedIndices.includes(i)}
          disabled={disabled}
          color={error ? "error" : color}
        />
      ))}

      {showHelper && (
        <span className="ui-switch-group__helper">{helperText}</span>
      )}
    </div>
  );
}

export default SwitchGroup;
