import type { LabelHTMLAttributes } from "react";

export type FormLabelProps = LabelHTMLAttributes<HTMLLabelElement> & {
  /** Dims the label to the disabled palette color. */
  disabled?: boolean;
  /** Switches the label to the error palette color. */
  error?: boolean;
};

/**
 * Group label rendered above a FormGroup. Adapts its color to the
 * enabled / disabled / error state of the surrounding FormControl.
 *
 * Renders a <label> by default — pass `as` via className override or wrap
 * in a <fieldset>/<legend> when grouping radio buttons.
 */
export function FormLabel({
  disabled = false,
  error = false,
  className,
  children,
  ...props
}: FormLabelProps) {
  const classes = [
    "ui-form-label",
    disabled ? "ui-form-label--disabled" : "",
    error ? "ui-form-label--error" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <label className={classes} {...props}>
      {children}
    </label>
  );
}
