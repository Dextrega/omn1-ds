import { Icon, type IconName } from "@omn1/icons";
import { cva } from "class-variance-authority";
import { useId, useRef, type MouseEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { cn } from "../../lib/cn";
import { useDialog } from "../../lib/use-dialog";
import { ButtonCTA } from "../button-cta/button-cta";
import { ButtonIcon } from "../button-icon/button-icon";

/**
 * Figma: Drawer (component set 2609:1556, web only) — Size SM (280) / MD (560) / LG (960), full height, docked to the
 * right over an Overlay.
 *
 * Verified against Figma (variable bindings read via MCP): Overlay `Opacity/Inverse/Medium`; panel fill
 * `Surface/Neutral/VerySubtle`; Header (min h 64, padX Spacement/Medium, padY VerySubtle, gap VerySubtle) with optional
 * ButtonBack, LeadingIcon 16, Title Body MD `Surface/OnNeutral/VeryStrong`, Badge, Description Overline
 * `Opacity/Inverse/VeryStrong`, ButtonExtra, ButtonSelect and a SM Neutral Ghost ButtonIcon (`x`); optional Tabs row
 * (padX Medium); Slot (flex 1, pad Medium, gap Subtle); optional LoaderLine (4px, `Opacity/Inverse/VerySubtle`, first third
 * `Surface/Primary/Medium`); Footer (min h 64, padX Medium, padY Subtle, gap VerySubtle) with a MD Neutral Outlined
 * ButtonCTA (secondary) and a MD Neutral Solid ButtonCTA (primary) on the right, plus a MD Neutral Ghost ButtonCTA on the
 * left on MD / LG.
 * Provisional: Figma sets the Title in the Display font (IBM Plex Sans), which is not in the token pipeline, so
 * `font-sans` (Barlow) is used; the `tabs`, `badge`, `headerActions` and `loader` content is passed in by the caller;
 * dialog behaviour (portal, Escape / overlay click, focus trap, scroll lock) is code-only.
 */
export const drawerSize = cva("", {
  variants: { size: { sm: "w-x35", md: "w-x70", lg: "w-x120" } },
  defaultVariants: { size: "sm" },
});

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  size?: "sm" | "md" | "lg";
  /** Figma: Header (boolean, default true). */
  header?: boolean;
  /** Figma: ButtonBack — shown when given. */
  onBack?: () => void;
  backLabel?: string;
  leadingIcon?: IconName;
  title?: ReactNode;
  /** Figma: Badge. */
  badge?: ReactNode;
  description?: ReactNode;
  /** Figma: ButtonExtra / ButtonSelect — trailing header content. */
  headerActions?: ReactNode;
  /** Figma: ButtonClosable (boolean, default true). */
  closable?: boolean;
  closeLabel?: string;
  /** Figma: Tabs row below the Header. */
  tabs?: ReactNode;
  /** Figma: LoaderLine under the Slot. */
  loader?: boolean;
  /** Figma: Footer (default true). */
  footer?: boolean;
  /** Figma: footer ButtonClosable (MD / LG only) text. */
  closeButtonLabel?: ReactNode;
  secondaryLabel?: ReactNode;
  onSecondary?: () => void;
  primaryLabel?: ReactNode;
  onPrimary?: () => void;
  closeOnOverlayClick?: boolean;
  className?: string;
  /** Figma: `<> Slot`. */
  children?: ReactNode;
}

export function Drawer({
  open,
  onClose,
  size = "sm",
  header = true,
  onBack,
  backLabel = "Back",
  leadingIcon,
  title,
  badge,
  description,
  headerActions,
  closable = true,
  closeLabel = "Close",
  tabs,
  loader = false,
  footer = true,
  closeButtonLabel = "Close",
  secondaryLabel = "Cancel",
  onSecondary,
  primaryLabel = "Save",
  onPrimary,
  closeOnOverlayClick = true,
  className,
  children,
}: DrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  useDialog(open, panelRef, onClose);
  if (!open || typeof document === "undefined") return null;

  const onOverlay = (e: MouseEvent<HTMLDivElement>) => {
    if (closeOnOverlayClick && e.target === e.currentTarget) onClose();
  };

  return createPortal(
    <div
      data-slot="drawer-overlay"
      onMouseDown={onOverlay}
      className="fixed inset-0 z-50 flex items-stretch justify-end bg-alpha-inverse-medium"
    >
      <div
        ref={panelRef}
        data-slot="drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby={header && title ? titleId : undefined}
        tabIndex={-1}
        className={cn(
          "flex h-full max-w-full flex-col overflow-clip bg-surface-neutral-very-subtle font-sans outline-none",
          drawerSize({ size }),
          className,
        )}
      >
        {header && (
          <div
            data-slot="drawer-header"
            className="flex min-h-x8 shrink-0 items-center gap-very-subtle px-medium py-very-subtle"
          >
            {onBack && (
              <ButtonIcon
                size="sm"
                variant="neutral"
                appearance="ghost"
                icon="arrow-left"
                aria-label={backLabel}
                onClick={onBack}
              />
            )}
            <div className="flex min-w-0 flex-1 flex-col justify-center gap-extra-subtle">
              <div className="flex w-full items-center gap-very-subtle">
                {leadingIcon && (
                  <Icon
                    name={leadingIcon}
                    size={16}
                    className="shrink-0 text-surface-on-neutral-very-strong"
                  />
                )}
                {title && (
                  <p
                    id={titleId}
                    className="truncate text-body-md text-surface-on-neutral-very-strong"
                  >
                    {title}
                  </p>
                )}
                {badge}
              </div>
              {description && (
                <p className="w-full truncate text-overline text-alpha-inverse-very-strong">
                  {description}
                </p>
              )}
            </div>
            {headerActions}
            {closable && (
              <ButtonIcon
                size="sm"
                variant="neutral"
                appearance="ghost"
                icon="x"
                aria-label={closeLabel}
                onClick={onClose}
              />
            )}
          </div>
        )}
        {tabs && (
          <div data-slot="drawer-tabs" className="flex shrink-0 flex-col items-start px-medium">
            {tabs}
          </div>
        )}
        <div
          data-slot="drawer-slot"
          className="flex min-h-0 flex-1 flex-col items-start gap-subtle overflow-y-auto p-medium"
        >
          {children}
        </div>
        {loader && (
          <div
            data-slot="drawer-loader"
            role="progressbar"
            aria-busy="true"
            className="flex h-x0-5 min-h-x0-5 shrink-0 items-center overflow-clip bg-alpha-inverse-very-subtle"
          >
            <span className="h-full min-w-px flex-1 bg-surface-primary-medium" />
            <span className="h-full min-w-px flex-1" />
            <span className="h-full min-w-px flex-1" />
          </div>
        )}
        {footer && (
          <div
            data-slot="drawer-footer"
            className="flex min-h-x8 shrink-0 items-center gap-very-subtle px-medium py-subtle"
          >
            {size !== "sm" && (
              <ButtonCTA size="md" variant="neutral" appearance="ghost" onClick={onClose}>
                {closeButtonLabel}
              </ButtonCTA>
            )}
            <div className="flex min-w-0 flex-1 items-center justify-end gap-very-subtle">
              <ButtonCTA
                size="md"
                variant="neutral"
                appearance="outlined"
                onClick={onSecondary ?? onClose}
              >
                {secondaryLabel}
              </ButtonCTA>
              <ButtonCTA size="md" variant="neutral" appearance="solid" onClick={onPrimary}>
                {primaryLabel}
              </ButtonCTA>
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
