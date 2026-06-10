import React from "react";
import { MenuItem } from "../MenuItem/MenuItem";

// ─── Icons ─────────────────────────────────────────────────────────────────

const ArrowDownIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"
    aria-hidden="true" width="20" height="20">
    <path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z" />
  </svg>
);

const ArrowUpIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"
    aria-hidden="true" width="20" height="20">
    <path d="M7.41 15.41 12 10.83l4.59 4.58L18 14l-6-6-6 6 1.41 1.41z" />
  </svg>
);

const ClearIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"
    aria-hidden="true" width="18" height="18">
    <path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z" />
  </svg>
);

// ─── Types ──────────────────────────────────────────────────────────────────

export type SelectSize = "medium" | "small";

export interface SelectProps {
  /** Option strings shown in the dropdown */
  options?: string[];
  /** Controlled selected value. null = nothing selected. */
  value?: string | null;
  /** Whether the dropdown is open */
  open?: boolean;
  /** Disabled — no interaction */
  disabled?: boolean;
  /** Error state — red border and label */
  error?: boolean;
  /** Floating label */
  label?: string;
  /** Shown inside the field when no value is selected */
  placeholder?: string;
  /** Helper text below the field */
  helperText?: string;
  /** medium = 56px field, small = 40px field */
  size?: SelectSize;
  /** Show a clear (×) button when a value is selected */
  clearable?: boolean;
  /** Optional icon/element before the value text */
  startAdornment?: React.ReactNode;
  /** Called with the new value when an option is selected, null on clear */
  onChange?: (value: string | null) => void;
  onOpen?: () => void;
  onClose?: () => void;
  className?: string;
  style?: React.CSSProperties;
}

// ─── Component ──────────────────────────────────────────────────────────────

export function Select({
  options = ["Option 1", "Option 2", "Option 3"],
  value = null,
  open = false,
  disabled = false,
  error = false,
  label = "Label",
  placeholder,
  helperText,
  size = "medium",
  clearable = false,
  startAdornment,
  onChange,
  onOpen,
  onClose,
  className,
  style,
}: SelectProps) {
  const hasValue = value !== null && value !== "";

  // Root carries .ui-autocomplete so ALL Autocomplete CSS applies.
  // .ui-select overrides the few differences (cursor, right-padding).
  const rootClasses = [
    "ui-autocomplete",
    "ui-select",
    open     ? "ui-autocomplete--open"               : "",
    hasValue ? "ui-autocomplete--has-value"           : "",
    disabled ? "ui-autocomplete--disabled"            : "",
    error    ? "ui-autocomplete--error"               : "",
    size === "small"      ? "ui-autocomplete--small"  : "",
    startAdornment        ? "ui-autocomplete--has-start-adornment" : "",
    className ?? "",
  ].filter(Boolean).join(" ");

  const handleFieldClick = () => {
    if (disabled) return;
    open ? onClose?.() : onOpen?.();
  };

  return (
    <div className={rootClasses} style={style}>
      <div
        className="ui-autocomplete__field"
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={label}
        onClick={handleFieldClick}
      >
        {/* Floating label — identical to Autocomplete */}
        <span className="ui-autocomplete__label">{label}</span>

        {/* Optional start adornment */}
        {startAdornment && (
          <div className="ui-autocomplete__start-adornment">{startAdornment}</div>
        )}

        {/* Input area — contains the value display */}
        <div className="ui-autocomplete__input-area">
          {/*
           * VALUE DISPLAY
           * Same element type and CSS class as Autocomplete's text input
           * (.ui-autocomplete__input). The only addition is .ui-select__value
           * which adds user-select:none / pointer-events:none.
           * Visually: identical to how "Option 1" renders in the Autocomplete.
           */}
          <div className="ui-autocomplete__input ui-select__value">
            {hasValue
              ? value
              : placeholder
                ? <span className="ui-select__placeholder">{placeholder}</span>
                : null
            }
          </div>
        </div>

        {/* End adornment — clear (optional) + arrow */}
        <div className="ui-autocomplete__end-adornment">
          {clearable && hasValue && (
            <button
              className="ui-autocomplete__end-btn ui-autocomplete__clear-btn"
              type="button"
              aria-label="Clear"
              tabIndex={-1}
              disabled={disabled}
              onClick={(e) => {
                e.stopPropagation();
                onChange?.(null);
              }}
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
            onClick={(e) => {
              e.stopPropagation();
              open ? onClose?.() : onOpen?.();
            }}
          >
            {open ? <ArrowUpIcon /> : <ArrowDownIcon />}
          </button>
        </div>

        {/* Notched fieldset border — same technique as Autocomplete */}
        <fieldset className="ui-autocomplete__fieldset" aria-hidden="true">
          <legend className="ui-autocomplete__legend"><span>{label}</span></legend>
        </fieldset>

        {/* Dropdown — inside .field so top:100% is from field bottom */}
        {open && (
          <ul className="ui-autocomplete__dropdown" role="listbox" aria-label={label}>
            {options.map((opt, i) => (
              <MenuItem
                key={i}
                selected={value === opt}
                onClick={() => {
                  onChange?.(value === opt ? null : opt);
                  onClose?.();
                }}
              >
                {opt}
              </MenuItem>
            ))}
          </ul>
        )}
      </div>

      {/* Helper text — outside .field so it doesn't shift the dropdown */}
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
