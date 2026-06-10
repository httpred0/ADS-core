import React from "react";
import { MenuList } from "../MenuList/MenuList";

// ─── Types ──────────────────────────────────────────────────────────────────

export interface MenuProps {
  /** MenuItem elements — rendered inside a MenuList */
  children?: React.ReactNode;
  /**
   * Limits the list height and enables vertical scrolling.
   * Pass true for the default 176px cap, or a number for a custom px value.
   */
  maxHeight?: boolean | number;
  /**
   * When true the menu shrinks to the width of its widest item.
   * When false (default) a min-width of 112px is applied; set width via style.
   */
  autoWidth?: boolean;
  /** Propagates dense styling down to all MenuItems via MenuList context. */
  dense?: boolean;
  /** Removes horizontal padding from all MenuItems. */
  disableGutters?: boolean;
  /** ARIA role for the inner list — "menu" (actions) or "listbox" (selections) */
  listRole?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  className?: string;
  style?: React.CSSProperties;
}

// ─── Component ──────────────────────────────────────────────────────────────

export function Menu({
  children,
  maxHeight = false,
  autoWidth = false,
  dense = false,
  disableGutters = false,
  listRole = "menu",
  className,
  style,
  ...ariaProps
}: MenuProps) {
  const paperClasses = [
    "ui-menu",
    autoWidth  ? "ui-menu--auto-width"   : "ui-menu--fixed-width",
    maxHeight  ? "ui-menu--max-height"   : "",
    className ?? "",
  ].filter(Boolean).join(" ");

  // Allow numeric maxHeight as an inline override
  const inlineStyle: React.CSSProperties = {
    ...style,
    ...(typeof maxHeight === "number"
      ? ({ "--menu-max-height": `${maxHeight}px` } as React.CSSProperties)
      : {}),
  };

  return (
    <div className={paperClasses} style={inlineStyle}>
      <MenuList
        dense={dense}
        disableGutters={disableGutters}
        role={listRole}
        {...ariaProps}
      >
        {children}
      </MenuList>
    </div>
  );
}
