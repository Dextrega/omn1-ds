import type { IconName } from "@omn1/icons";
import { forwardRef, useState, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Account, type AccountProps } from "../account";
import { ButtonIcon } from "../button-icon";

/**
 * Figma: SideMenu (component set 6:11182) — Opened On (280 wide, `System/x35`) | Off (68 wide), 800 high, fill
 * Background/Neutral/Subtle, 1px right stroke Opacity/Inverse/Subtle. Header (64 high, padding Subtle, gap Subtle:
 * Logo slot + ButtonExpandable = ButtonIcon SM Neutral Ghost), TopMenu slot (hidden by default; padding / gap VerySubtle,
 * bottom stroke), MainMenu slot (padding / gap VerySubtle; Off gap Subtle), BottomMenu slot (hidden by default),
 * Account (padding Subtle / VerySubtle, min height x9; Full when On, Compact when Off).
 * Booleans: Expandable (default true), Account (true), Header (true), TopMenu, BottomMenu.
 *
 * Verified: structure, geometry, fills / strokes and the booleans.
 * Provisional: the menu items are slots (pass ItemSelect / ButtonCTA rows — in the collapsed state it is up to the caller
 * to render icon-only rows, `data-collapsed` is exposed on the root); the 68px collapsed width has no token and uses
 * `w-x8` (64) plus the 1px stroke; the expand button uses the library icons `panel-left-close` / `panel-left-open`
 * (needs `IconProvider icons={allIcons}`); height defaults to the parent (`h-full`), Figma draws 800.
 */
export interface SideMenuProps extends Omit<HTMLAttributes<HTMLElement>, "children"> {
  /** Figma: Opened (On = expanded). Controlled. */
  opened?: boolean;
  defaultOpened?: boolean;
  onOpenedChange?: (opened: boolean) => void;
  /** Figma: Expandable (boolean, default true) — the ButtonExpandable. */
  expandable?: boolean;
  /** Figma: Header (boolean, default true). */
  header?: boolean;
  /** Figma: Account (boolean, default true). */
  account?: boolean;
  /** Figma: TopMenu (boolean, default false). */
  topMenu?: boolean;
  /** Figma: BottomMenu (boolean, default false). */
  bottomMenu?: boolean;
  /** Slots. */
  logo?: ReactNode;
  topMenuContent?: ReactNode;
  children?: ReactNode;
  bottomMenuContent?: ReactNode;
  accountProps?: Omit<AccountProps, "appearance">;
  expandLabel?: string;
  collapseLabel?: string;
  expandIcon?: IconName;
  collapseIcon?: IconName;
}

export const SideMenu = forwardRef<HTMLElement, SideMenuProps>(function SideMenu(
  {
    opened,
    defaultOpened = true,
    onOpenedChange,
    expandable = true,
    header = true,
    account = true,
    topMenu = false,
    bottomMenu = false,
    logo,
    topMenuContent,
    children,
    bottomMenuContent,
    accountProps,
    expandLabel = "Expand menu",
    collapseLabel = "Collapse menu",
    expandIcon = "panel-left-open",
    collapseIcon = "panel-left-close",
    className,
    ...rest
  },
  ref,
) {
  const [inner, setInner] = useState(defaultOpened);
  const isOpen = opened ?? inner;
  const toggle = () => {
    if (opened === undefined) setInner(!isOpen);
    onOpenedChange?.(!isOpen);
  };
  return (
    <nav
      ref={ref}
      data-slot="side-menu"
      data-collapsed={!isOpen}
      className={cn(
        "flex h-full shrink-0 flex-col bg-background-neutral-subtle font-sans ring-inset ring-very-subtle ring-alpha-inverse-subtle",
        isOpen ? "w-x35" : "w-x8",
        className,
      )}
      {...rest}
    >
      {header && (
        <div
          data-slot="header"
          className={cn("flex h-x8 items-center gap-subtle p-subtle", !isOpen && "justify-center")}
        >
          {isOpen && (
            <div data-slot="logo" className="flex min-w-0 flex-1 items-center">
              {logo}
            </div>
          )}
          {expandable && (
            <ButtonIcon
              icon={isOpen ? collapseIcon : expandIcon}
              aria-label={isOpen ? collapseLabel : expandLabel}
              aria-expanded={isOpen}
              size="sm"
              variant="neutral"
              appearance="ghost"
              onClick={toggle}
            />
          )}
        </div>
      )}
      {topMenu && (
        <div
          data-slot="top-menu"
          className="flex flex-col gap-very-subtle border-b border-very-subtle border-alpha-inverse-subtle p-very-subtle"
        >
          {topMenuContent}
        </div>
      )}
      <div
        data-slot="main-menu"
        className={cn(
          "flex flex-1 flex-col overflow-y-auto p-very-subtle",
          isOpen ? "gap-very-subtle" : "gap-subtle",
        )}
      >
        {children}
      </div>
      {bottomMenu && (
        <div data-slot="bottom-menu" className="flex flex-col gap-very-subtle p-very-subtle">
          {bottomMenuContent}
        </div>
      )}
      {account && (
        <div data-slot="account" className="flex min-h-x9 items-center px-very-subtle py-subtle">
          <Account {...accountProps} appearance={isOpen ? "full" : "compact"} />
        </div>
      )}
    </nav>
  );
});
