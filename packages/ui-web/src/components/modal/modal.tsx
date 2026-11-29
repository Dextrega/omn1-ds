import { Icon, type IconName } from "@omn1/icons";
import { cva } from "class-variance-authority";
import { useId, useRef, type MouseEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { cn } from "../../lib/cn";
import { useDialog } from "../../lib/use-dialog";
import { ButtonCTA } from "../button-cta/button-cta";
import { ButtonIcon } from "../button-icon/button-icon";

/**
 * Figma: Modal (component set 2068:10076) — Size SM (280) / MD (480) / LG (640), centred on an Overlay.
 *
 * Verified against Figma (variable bindings read via MCP): Overlay fill `Opacity/Inverse/Medium` with Spacement/Medium
 * padding; panel fill `Surface/Neutral/VerySubtle`, 1px `Opacity/Inverse/Subtle` stroke, radius Corner Radius/Subtle,
 * effect DropShadow/Level 3 (`shadow-level-3`); Header (h 64, padX Subtle, padY VerySubtle, gap VerySubtle, 1px bottom rule
 * `Opacity/Inverse/Subtle`) with LeadingIcon 16, Title Body MD `Surface/OnNeutral/VeryStrong`, Description Overline
 * `Opacity/Inverse/VeryStrong` and a SM Neutral Ghost ButtonIcon (`x`); Slot (pad Subtle, gap Medium); Footer (padX Subtle,
 * top Subtle, bottom Medium, gap Subtle) with a MD Primary Ghost ButtonCTA (secondary) and a MD Primary Solid ButtonCTA
 * (primary), each filling half the row.
 * Provisional: the dialog behaviour (portal, Escape / overlay click to close, focus trap, scroll lock) is code-only;
 * Figma draws only the static states; the Figma `Footer` has a pointer cursor with no action defined.
 */
export const modalSize = cva("", {
  variants: { size: { sm: "w-x35", md: "w-x60", lg: "w-x80" } },
  defaultVariants: { size: "sm" },
});

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  size?: "sm" | "md" | "lg";
  /** Figma: Header (boolean). */
  header?: boolean;
  /** Figma: LeadingIcon. */
  leadingIcon?: IconName;
  title?: ReactNode;
  description?: ReactNode;
  /** Figma: ButtonClosable (boolean, default true). */
  closable?: boolean;
  closeLabel?: string;
  /** Figma: Footer (boolean, default true). */
  footer?: boolean;
  /** Figma: ButtonSecondary text; `onSecondary` defaults to `onClose`. */
  secondaryLabel?: ReactNode;
  onSecondary?: () => void;
  /** Figma: ButtonPrimary text. */
  primaryLabel?: ReactNode;
  onPrimary?: () => void;
  /** Close when the Overlay is clicked (default true). */
  closeOnOverlayClick?: boolean;
  className?: string;
  /** Figma: `<> Slot`. */
  children?: ReactNode;
}

export function Modal({
  open,
  onClose,
  size = "sm",
  header = true,
  leadingIcon,
  title,
  description,
  closable = true,
  closeLabel = "Close",
  footer = true,
  secondaryLabel = "Cancel",
  onSecondary,
  primaryLabel = "Confirm",
  onPrimary,
  closeOnOverlayClick = true,
  className,
  children,
}: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  useDialog(open, panelRef, onClose);
  if (!open || typeof document === "undefined") return null;

  const onOverlay = (e: MouseEvent<HTMLDivElement>) => {
    if (closeOnOverlayClick && e.target === e.currentTarget) onClose();
  };

  return createPortal(
    <div
      data-slot="modal-overlay"
      onMouseDown={onOverlay}
      className="fixed inset-0 z-50 flex items-center justify-center bg-alpha-inverse-medium p-medium"
    >
      <div
        ref={panelRef}
        data-slot="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={header && title ? titleId : undefined}
        tabIndex={-1}
        className={cn(
          "flex max-h-full max-w-full flex-col overflow-clip rounded-corner-subtle bg-surface-neutral-very-subtle font-sans shadow-level-3 ring-very-subtle ring-inset ring-alpha-inverse-subtle outline-none",
          modalSize({ size }),
          className,
        )}
      >
        {header && (
          <div
            data-slot="modal-header"
            className="flex h-x8 shrink-0 items-center gap-very-subtle border-b-very-subtle border-alpha-inverse-subtle px-subtle py-very-subtle"
          >
            {leadingIcon && (
              <Icon
                name={leadingIcon}
                size={16}
                className="shrink-0 text-surface-on-neutral-very-strong"
              />
            )}
            <div className="flex h-full min-w-0 flex-1 flex-col justify-center gap-extra-subtle">
              {title && (
                <p
                  id={titleId}
                  className="w-full truncate text-body-md font-medium text-surface-on-neutral-very-strong"
                >
                  {title}
                </p>
              )}
              {description && (
                <p className="w-full truncate text-overline font-medium text-alpha-inverse-very-strong">
                  {description}
                </p>
              )}
            </div>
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
        <div
          data-slot="modal-slot"
          className="flex min-h-0 flex-1 flex-col items-start gap-medium overflow-y-auto p-subtle"
        >
          {children}
        </div>
        {footer && (
          <div
            data-slot="modal-footer"
            className="flex shrink-0 items-center gap-subtle px-subtle pb-medium pt-subtle"
          >
            <ButtonCTA
              size="md"
              variant="primary"
              appearance="ghost"
              className="flex-1"
              onClick={onSecondary ?? onClose}
            >
              {secondaryLabel}
            </ButtonCTA>
            <ButtonCTA
              size="md"
              variant="primary"
              appearance="solid"
              className="flex-1"
              onClick={onPrimary}
            >
              {primaryLabel}
            </ButtonCTA>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
