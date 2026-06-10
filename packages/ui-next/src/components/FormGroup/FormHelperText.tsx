import type { HTMLAttributes } from "react";

export type FormHelperTextProps = HTMLAttributes<HTMLParagraphElement> & {
  /** Dims the text to the disabled palette color. */
  disabled?: boolean;
  /** Switches the text to the error palette color. */
  error?: boolean;
};

/**
 * Assistive text rendered below a FormGroup (or any form field).
 * Color adapts to enabled / disabled / error state.
 * Typography: 0.75rem / 1.66 / 400 / 0.4px — matches MUI caption.
 */
export function FormHelperText({
  disabled = false,
  error = false,
  className,
  children,
  ...props
}: FormHelperTextProps) {
  const classes = [
    "ui-form-helper-text",
    disabled ? "ui-form-helper-text--disabled" : "",
    error ? "ui-form-helper-text--error" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <p className={classes} {...props}>
      {children}
    </p>
  );
}
