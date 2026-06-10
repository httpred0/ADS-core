import React from "react";

export type MenuItemState = "enabled" | "hovered" | "selected" | "disabled";

export interface MenuItemProps {
  children?: React.ReactNode;
  selected?: boolean;
  disabled?: boolean;
  dense?: boolean;
  divider?: boolean;
  /** Removes left/right padding — use when parent provides spacing */
  disableGutters?: boolean;
  /** Icon element shown before the label (36px slot, Figma leftSlot) */
  leftIcon?: React.ReactNode;
  /** Secondary text shown after the label — caption size (keyboard shortcuts, etc.) */
  rightText?: React.ReactNode;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLLIElement>;
  style?: React.CSSProperties;
}

export function MenuItem({
  children,
  selected = false,
  disabled = false,
  dense = false,
  divider = false,
  disableGutters = false,
  leftIcon,
  rightText,
  className,
  onClick,
  style,
  ...props
}: MenuItemProps) {
  const classes = [
    "ui-menu-item",
    dense          ? "ui-menu-item--dense"       : "",
    selected       ? "ui-menu-item--selected"    : "",
    disabled       ? "ui-menu-item--disabled"    : "",
    divider        ? "ui-menu-item--divider"     : "",
    disableGutters ? "ui-menu-item--no-gutters"  : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <li
      role="option"
      aria-selected={selected}
      aria-disabled={disabled}
      className={classes}
      style={style}
      onClick={!disabled ? onClick : undefined}
      {...props}
    >
      {leftIcon && <span className="ui-menu-item__icon">{leftIcon}</span>}
      {children}
      {rightText && <span className="ui-menu-item__right-text">{rightText}</span>}
    </li>
  );
}
