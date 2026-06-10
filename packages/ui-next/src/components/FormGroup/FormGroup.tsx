import type { HTMLAttributes } from "react";
import "./FormGroup.tokens.css";

export type FormGroupProps = HTMLAttributes<HTMLDivElement> & {
  /**
   * Arranges children in a horizontal row instead of the default column.
   * Useful for compact inline checkbox/radio sets.
   */
  row?: boolean;
};

/**
 * Flex container that groups FormControlLabel items (checkboxes, radios, switches).
 * Provides `role="group"` for screen-reader grouping — pair it with a
 * FormLabel above and an optional FormHelperText below.
 *
 * Composition pattern:
 * ```tsx
 * <FormLabel>Notifications</FormLabel>
 * <FormGroup>
 *   <FormControlLabel control={<Checkbox />} label="Email" />
 *   <FormControlLabel control={<Checkbox />} label="SMS" />
 * </FormGroup>
 * <FormHelperText>Choose at least one channel</FormHelperText>
 * ```
 */
export function FormGroup({
  row = false,
  className,
  children,
  ...props
}: FormGroupProps) {
  const classes = [
    "ui-form-group",
    row ? "ui-form-group--row" : "",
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
