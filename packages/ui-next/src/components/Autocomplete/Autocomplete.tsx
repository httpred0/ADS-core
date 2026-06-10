import React, { useId } from "react";
import { Chip } from "../Chip/Chip";
import { MenuItem } from "../MenuItem/MenuItem";

export interface AutocompleteProps<T extends boolean = false> {
  options?: string[];
  value?: T extends true ? string[] : string | null;
  multiple?: T;
  size?: "small" | "medium";
  open?: boolean;
  disabled?: boolean;
  error?: boolean;
  label?: string;
  placeholder?: string;
  helperText?: string;
  inputValue?: string;
  startAdornment?: React.ReactNode;
  onInputChange?: (value: string) => void;
  onChange?: (value: T extends true ? string[] : string | null) => void;
  onOpen?: () => void;
  onClose?: () => void;
  className?: string;
  style?: React.CSSProperties;
}

// Down arrow icon (keyboard_arrow_down)
const ArrowDownIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    width="20"
    height="20"
  >
    <path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z" />
  </svg>
);

// Up arrow icon (keyboard_arrow_up)
const ArrowUpIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    width="20"
    height="20"
  >
    <path d="M7.41 15.41 12 10.83l4.59 4.58L18 14l-6-6-6 6 1.41 1.41z" />
  </svg>
);

// Close/clear icon
const ClearIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    width="18"
    height="18"
  >
    <path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z" />
  </svg>
);

export function Autocomplete({
  options = ["Option 1", "Option 2", "Option 3"],
  value = null,
  multiple = false,
  size = "medium",
  open = false,
  disabled = false,
  error = false,
  label = "Option",
  placeholder,
  helperText,
  inputValue = "",
  startAdornment,
  onInputChange,
  onChange,
  onOpen,
  onClose,
  className,
  style,
}: AutocompleteProps) {
  const labelId = useId();
  const listboxId = useId();

  const hasValue = multiple
    ? Array.isArray(value) && (value as string[]).length > 0
    : value !== null && value !== "";

  const rootClasses = [
    "ui-autocomplete",
    `ui-autocomplete--${size}`,
    open ? "ui-autocomplete--open" : "",
    hasValue ? "ui-autocomplete--has-value" : "",
    disabled ? "ui-autocomplete--disabled" : "",
    multiple ? "ui-autocomplete--multiple" : "",
    error ? "ui-autocomplete--error" : "",
    startAdornment ? "ui-autocomplete--has-start-adornment" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  const chips = multiple && Array.isArray(value) ? (value as string[]) : [];

  return (
    <div className={rootClasses} style={style}>
      <div
        className="ui-autocomplete__field"
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-labelledby={labelId}
        aria-controls={listboxId}
        aria-autocomplete="list"
      >
        <span id={labelId} className="ui-autocomplete__label">
          {label}
        </span>
        {startAdornment && (
          <div className="ui-autocomplete__start-adornment">{startAdornment}</div>
        )}
        <div className="ui-autocomplete__input-area">

          {chips.map((chip, i) => (
            <Chip
              key={i}
              label={chip}
              size="small"
              variant="filled"
              color="default"
              disabled={disabled}
              onDelete={() => {
                if (onChange) {
                  onChange((chips.filter((_, idx) => idx !== i) as any));
                }
              }}
            />
          ))}
          <input
            className="ui-autocomplete__input ui-select__value"
            type="text"
            value={inputValue}
            placeholder={chips.length === 0 ? placeholder : undefined}
            disabled={disabled}
            aria-label={label}
            onChange={(e) => onInputChange?.(e.target.value)}
          />
        </div>
        <div className="ui-autocomplete__end-adornment">
          {hasValue && (
            <button
              className="ui-autocomplete__end-btn ui-autocomplete__clear-btn"
              type="button"
              aria-label="Clear"
              tabIndex={-1}
              disabled={disabled}
              onClick={() => onChange?.(multiple ? ([] as any) : null)}
            >
              <ClearIcon />
            </button>
          )}
          <button
            className="ui-autocomplete__end-btn ui-autocomplete__arrow-btn"
            type="button"
            aria-label={open ? "Close" : "Open"}
            tabIndex={-1}
            disabled={disabled}
            onClick={() => (open ? onClose?.() : onOpen?.())}
          >
            {open ? <ArrowUpIcon /> : <ArrowDownIcon />}
          </button>
        </div>
        <fieldset className="ui-autocomplete__fieldset" aria-hidden="true">
          <legend className="ui-autocomplete__legend"><span>{label}</span></legend>
        </fieldset>
        {open && (
          <ul
            id={listboxId}
            className="ui-autocomplete__dropdown"
            role="listbox"
            aria-label={label}
          >
            {options.map((option, i) => {
              const isSelected = multiple
                ? ((value as unknown as string[]) ?? []).includes(option)
                : value === option;
              return (
                <MenuItem
                  key={i}
                  selected={isSelected}
                  onClick={() => {
                    if (multiple) {
                      const current = (value as unknown as string[]) ?? [];
                      const next = isSelected
                        ? current.filter((v) => v !== option)
                        : [...current, option];
                      onChange?.(next as any);
                    } else {
                      onChange?.(option as any);
                      onClose?.();
                    }
                  }}
                >
                  {option}
                </MenuItem>
              );
            })}
          </ul>
        )}
      </div>
      {helperText && (
        <p className={[
          "ui-autocomplete__helper-text",
          error ? "ui-autocomplete__helper-text--error" : "",
        ].filter(Boolean).join(" ")}>
          {helperText}
        </p>
      )}
    </div>
  );
}
