import React from "react";

// ─── Types ──────────────────────────────────────────────────────────────────

export interface MenuListProps {
  /** MenuItem elements to render inside the list */
  children?: React.ReactNode;
  /**
   * Reduces all child MenuItem heights to 32px and shrinks their font.
   * Propagated via CSS context — individual items do not need dense={true}.
   */
  dense?: boolean;
  /**
   * Removes horizontal padding from all child MenuItems.
   * Use when a parent container already provides horizontal spacing.
   */
  disableGutters?: boolean;
  /** ARIA role — "menu" for action lists, "listbox" for selection lists */
  role?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  className?: string;
  style?: React.CSSProperties;
}

// ─── Component ──────────────────────────────────────────────────────────────

export function MenuList({
  children,
  dense = false,
  disableGutters = false,
  role = "menu",
  className,
  style,
  ...ariaProps
}: MenuListProps) {
  const classes = [
    "ui-menu-list",
    dense          ? "ui-menu-list--dense"           : "",
    disableGutters ? "ui-menu-list--disable-gutters" : "",
    className ?? "",
  ].filter(Boolean).join(" ");

  return (
    <ul className={classes} style={style} role={role} {...ariaProps}>
      {children}
    </ul>
  );
}
