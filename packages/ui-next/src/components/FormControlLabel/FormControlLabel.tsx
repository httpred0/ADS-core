import { cloneElement } from "react";
import type { LabelHTMLAttributes, ReactElement, ReactNode } from "react";
import "./FormControlLabel.tokens.css";

export type LabelPlacement = "end" | "start" | "top" | "bottom";

export type FormControlLabelProps = Omit<LabelHTMLAttributes<HTMLLabelElement>, "children"> & {
  /** The control element (e.g. <Checkbox />, <Radio />, <Switch />). */
  control: ReactElement<{ disabled?: boolean }>;
  /** The label content rendered next to the control. */
  label: ReactNode;
  /** Position of the label relative to the control. @default "end" */
  labelPlacement?: LabelPlacement;
  /** Disables the control and dims the label. Passed down to the control via cloneElement. */
  disabled?: boolean;
  className?: string;
};

export function FormControlLabel({
  control,
  label,
  labelPlacement = "end",
  disabled = false,
  className,
  ...props
}: FormControlLabelProps) {
  const classes = [
    "ui-form-control-label",
    `ui-form-control-label--${labelPlacement}`,
    disabled ? "ui-form-control-label--disabled" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  // Inject disabled into the control without overriding an explicit disabled=true on it.
  const controlEl = cloneElement(control, {
    disabled: disabled || !!control.props.disabled,
  });

  const labelEl = (
    <span className="ui-form-control-label__label">{label}</span>
  );

  // end / bottom: control comes first (left or top)
  // start / top : label comes first (left or top)
  const controlFirst = labelPlacement === "end" || labelPlacement === "bottom";

  return (
    <label className={classes} {...props}>
      {controlFirst ? controlEl : labelEl}
      {controlFirst ? labelEl : controlEl}
    </label>
  );
}
