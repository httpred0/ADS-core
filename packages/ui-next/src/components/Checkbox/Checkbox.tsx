import { useEffect, useRef } from "react";
import type { InputHTMLAttributes } from "react";
import "./Checkbox.tokens.css";

export type CheckboxColor =
  | "default"
  | "primary"
  | "secondary"
  | "error"
  | "success"
  | "warning"
  | "info";

export type CheckboxSize = "small" | "medium" | "large";

export type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> & {
  color?: CheckboxColor;
  size?: CheckboxSize;
  indeterminate?: boolean;
};

export function Checkbox({
  color = "primary",
  size = "medium",
  indeterminate = false,
  disabled = false,
  className,
  ...props
}: CheckboxProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate;
    }
  }, [indeterminate]);

  const wrapperClasses = [
    "ui-checkbox",
    `ui-checkbox--${color}`,
    `ui-checkbox--${size}`,
    indeterminate ? "ui-checkbox--indeterminate" : "",
    disabled ? "ui-checkbox--disabled" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={wrapperClasses}>
      <span className="ui-checkbox__ripple">
        <input
          {...props}
          ref={inputRef}
          type="checkbox"
          className="ui-checkbox__input"
          disabled={disabled}
        />
        <span className="ui-checkbox__box" aria-hidden="true" />
      </span>
    </span>
  );
}
