import { Icon, type IconName } from "@omn1/icons";
import { cva } from "class-variance-authority";
import { useId, useRef, type MouseEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { cn } from "../../lib/cn";
import { useDialog } from "../../lib/use-dialog";
import { ButtonCTA } from "../button-cta/button-cta";
import {
  splitButton,
  type OverlayBadge,
  type OverlayButton,
  type OverlayIconButton,
  type OverlaySelect,
} from "../../lib/slot-objects";
import { Badge } from "../badge/badge";
import { ButtonIcon } from "../button-icon/button-icon";
import { ButtonSelect } from "../button-select/button-select";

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
 * v1.9.0 (requested; Figma still reads Size / booleans): `type` (select sm · md · lg; `size` stays as a deprecated alias);
 * `header` / `footer` default false; `buttonBack`, `buttonClosable` booleans (default false); `leadingIcon` (select),
 * `title` and `description` (strings) default false; `badge`, `buttonExtra`, `buttonSelect`, `buttonPrimary`,
 * `buttonSecondary`, `tabs` and `loader` are `setObject` props (default false = not rendered).
 * Provisional: Figma sets the Title in the Display font (IBM Plex Sans), which is not in the token pipeline, so
 * `font-sans` (Barlow) is used; the `tabs` content is passed in by the caller;
 * dialog behaviour (portal, Escape / overlay click, focus trap, scroll lock) is code-only.
 */
export const drawerSize = cva("", {
  variants: { size: { sm: "w-x35", md: "w-x70", lg: "w-x120" } },
  defaultVariants: { size: "sm" },
});

export type DrawerLoader = { active?: 1 | 2 | 3 };

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  /** Figma: Size (select). Default `sm`. */
  type?: "sm" | "md" | "lg";
  /** @deprecated Use `type`. */
  size?: "sm" | "md" | "lg";
  /** Figma: Header (boolean, default false). */
  header?: boolean;
  /** Figma: ButtonBack (boolean, default false); `onBack` is its handler. */
  buttonBack?: boolean;
  onBack?: () => void;
  backLabel?: string;
  /** Figma: LeadingIcon (select, default false). */
  leadingIcon?: IconName | false;
  /** Figma: Title (string, default false). */
  title?: ReactNode | false;
  /** Figma: Description (string, default false). */
  description?: ReactNode | false;
  /** Figma: Badge (setObject, default false). */
  badge?: OverlayBadge | false;
  /** Figma: ButtonExtra (setObject, default false). */
  buttonExtra?: OverlayIconButton | false;
  /** Figma: ButtonSelect (setObject, default false). */
  buttonSelect?: OverlaySelect | false;
  /** Figma: ButtonClosable in the Header (boolean, default false). */
  buttonClosable?: boolean;
  closeLabel?: string;
  /** Figma: Tabs row below the Header (setObject, default false). */
  tabs?: ReactNode | false;
  /** Figma: LoaderLine under the Slot (setObject, default false); `true` fills the first cell. */
  loader?: DrawerLoader | boolean;
  /** Figma: Footer (boolean, default false). */
  footer?: boolean;
  /** Figma: footer ButtonClosable (MD / LG only) text. */
  closeButtonLabel?: ReactNode;
  /** Figma: ButtonSecondary (setObject, default false). `onClick` defaults to `onClose`. */
  buttonSecondary?: OverlayButton | false;
  /** Figma: ButtonPrimary (setObject, default false). */
  buttonPrimary?: OverlayButton | false;
  closeOnOverlayClick?: boolean;
  className?: string;
  /** Figma: `<> Slot`. */
  children?: ReactNode;
}

const DrawerBadge = ({ label, ...rest }: OverlayBadge) => (
  <Badge size="md" {...rest}>
    {label}
  </Badge>
);

export function Drawer({
  open,
  onClose,
  type,
  size,
  header = false,
  buttonBack = false,
  onBack,
  backLabel = "Back",
  leadingIcon = false,
  title = false,
  description = false,
  badge = false,
  buttonExtra = false,
  buttonSelect = false,
  buttonClosable = false,
  closeLabel = "Close",
  tabs = false,
  loader = false,
  footer = false,
  closeButtonLabel = "Close",
  buttonSecondary = false,
  buttonPrimary = false,
  closeOnOverlayClick = true,
  className,
  children,
}: DrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const resolved = type ?? size ?? "sm";
  const secondary = buttonSecondary ? splitButton(buttonSecondary) : null;
  const primary = buttonPrimary ? splitButton(buttonPrimary) : null;
  const loaderActive = loader === true ? 1 : loader ? (loader.active ?? 1) : 0;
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
          drawerSize({ size: resolved }),
          className,
        )}
      >
        {header && (
          <div
            data-slot="drawer-header"
            className="flex min-h-x8 shrink-0 items-center gap-very-subtle px-medium py-very-subtle"
          >
            {buttonBack && (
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
                {badge && <DrawerBadge {...badge} />}
              </div>
              {description && (
                <p className="w-full truncate text-overline text-alpha-inverse-very-strong">
                  {description}
                </p>
              )}
            </div>
            {buttonExtra && (
              <ButtonIcon size="sm" variant="neutral" appearance="ghost" {...buttonExtra} />
            )}
            {buttonSelect && (
              <ButtonSelect size="sm" variant="neutral" appearance="ghost" {...buttonSelect} />
            )}
            {buttonClosable && (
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
        {loaderActive > 0 && (
          <div
            data-slot="drawer-loader"
            role="progressbar"
            aria-busy="true"
            className="flex h-x0-5 min-h-x0-5 shrink-0 items-center overflow-clip bg-alpha-inverse-very-subtle"
          >
            {[1, 2, 3].map((cell) => (
              <span
                key={cell}
                className={cn(
                  "h-full min-w-px flex-1",
                  cell === loaderActive && "bg-surface-primary-medium",
                )}
              />
            ))}
          </div>
        )}
        {footer && (
          <div
            data-slot="drawer-footer"
            className="flex min-h-x8 shrink-0 items-center gap-very-subtle px-medium py-subtle"
          >
            {resolved !== "sm" && (
              <ButtonCTA size="md" variant="neutral" appearance="ghost" onClick={onClose}>
                {closeButtonLabel}
              </ButtonCTA>
            )}
            <div className="flex min-w-0 flex-1 items-center justify-end gap-very-subtle">
              {secondary && (
                <ButtonCTA
                  size="md"
                  variant="neutral"
                  appearance="outlined"
                  {...secondary.rest}
                  onClick={secondary.rest.onClick ?? onClose}
                >
                  {secondary.label}
                </ButtonCTA>
              )}
              {primary && (
                <ButtonCTA size="md" variant="neutral" appearance="solid" {...primary.rest}>
                  {primary.label}
                </ButtonCTA>
              )}
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
