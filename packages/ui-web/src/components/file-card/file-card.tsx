import { Icon, type IconName } from "@omn1/icons";
import { forwardRef, useState, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { ButtonIcon } from "../button-icon";

/** "1.4 MB • PDF" — Figma's default Label text is `Size • Extension`. */
export const formatFileMeta = (file: { name: string; size: number }) => {
  const units = ["B", "KB", "MB", "GB"];
  let n = file.size;
  let u = 0;
  while (n >= 1024 && u < units.length - 1) {
    n /= 1024;
    u += 1;
  }
  const ext = file.name.includes(".") ? file.name.split(".").pop()!.toUpperCase() : "";
  const size = `${u === 0 ? n : n.toFixed(1)} ${units[u]}`;
  return ext ? `${size} • ${ext}` : size;
};

export type FileCardState = "enabled" | "active" | "filled" | "error";

const frame: Record<FileCardState, string> = {
  enabled: "text-surface-on-neutral-subtle",
  active:
    "bg-surface-neutral-very-subtle ring-very-subtle ring-alpha-primary-very-subtle text-surface-on-neutral-very-strong",
  filled:
    "bg-surface-neutral-very-subtle ring-very-subtle ring-alpha-inverse-subtle text-surface-on-neutral-very-strong",
  error:
    "bg-surface-danger-very-subtle ring-very-subtle ring-stroke-danger-medium text-surface-on-neutral-very-strong",
};

/**
 * Figma: _FileCard (component set 2661:3514) — Variant Single | Multiple × State Enabled · Actived · Filled · Error ·
 * Disabled; slots LeadingIcon, Title, Label (`Size • Extension`), ButtonRetry, AttachmentList.
 *
 * Verified: 48 high (System/x6), padding Spacement/VerySubtle, gap VerySubtle, radius Border Radius/VerySubtle,
 * fills and 1px OUTSIDE strokes per state (Filled Surface/Neutral/VerySubtle + Opacity/Inverse/Subtle; Actived
 * Opacity/Primary/VerySubtle; Error Surface/Danger/VerySubtle + Stroke/Danger/Medium; Disabled text
 * Surface/OnNeutral/Subtle), 20px file icon, ButtonIcon SM Neutral Ghost actions.
 * Single (v1.6.1): the frame is capped at System/x6 (48) high and aligns its content top-left (Figma: vertical
 * auto-layout, MIN counter axis); LeadingIcon fill is Surface/OnNeutral/Subtle (Enabled, Disabled) or
 * Opacity/Inverse/Strong (Actived, Filled, Error).
 * Provisional: Title / Label text styles (Body SM Medium / Caption) are not read from Figma; Actived is a
 * data state here (`state="active"`, e.g. uploading) because a file card is not pressable; Multiple's toggle uses
 * `chevron-down` / `chevron-up` (Figma shows a ButtonSelect instance).
 */
export interface FileCardProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** Figma: Variant. */
  variant?: "single" | "multiple";
  state?: FileCardState;
  disabled?: boolean;
  /** Figma: Title. */
  title: ReactNode;
  /** Figma: Label (boolean + text), e.g. `1.4 MB • PDF`. */
  label?: ReactNode;
  /** Figma: LeadingIcon (default `file`). */
  leadingIcon?: IconName;
  /** Figma: ButtonRetry (shown with `state="error"` when `onRetry` is given). */
  onRetry?: () => void;
  /** Figma: ButtonCancel. */
  onCancel?: () => void;
  cancelLabel?: string;
  retryLabel?: string;
  /** Figma: AttachmentList slot (Multiple) — `FileCard`s. */
  children?: ReactNode;
  defaultExpanded?: boolean;
  toggleLabel?: string;
}

export const FileCard = forwardRef<HTMLDivElement, FileCardProps>(function FileCard(
  {
    variant = "single",
    state = "filled",
    disabled,
    title,
    label,
    leadingIcon = "file",
    onRetry,
    onCancel,
    cancelLabel = "Remove",
    retryLabel = "Retry",
    children,
    defaultExpanded = false,
    toggleLabel = "Toggle files",
    className,
    ...rest
  },
  ref,
) {
  const [open, setOpen] = useState(defaultExpanded);
  const multiple = variant === "multiple";
  const tone = disabled
    ? "bg-surface-neutral-very-subtle ring-very-subtle ring-alpha-inverse-subtle text-surface-on-neutral-subtle"
    : frame[state];
  // Figma: LeadingIcon fill is Surface/OnNeutral/Subtle (Enabled, Disabled) and Opacity/Inverse/Strong (Actived, Filled, Error).
  const iconTone =
    disabled || state === "enabled"
      ? "text-surface-on-neutral-subtle"
      : "text-alpha-inverse-strong";
  return (
    <div
      ref={ref}
      className={cn("flex w-full flex-col gap-very-subtle font-sans", className)}
      {...rest}
    >
      <div
        data-slot="file-card"
        data-state={disabled ? "disabled" : state}
        className={cn(
          "flex flex-col items-start justify-start rounded-very-subtle px-very-subtle",
          !multiple && "max-h-x6 overflow-hidden",
          tone,
        )}
      >
        <div
          data-slot="file-card-row"
          className="flex min-h-x6 w-full items-center gap-very-subtle py-ultra-subtle"
        >
          <div className="flex min-w-0 flex-1 items-center gap-very-subtle py-extra-subtle">
            <Icon name={leadingIcon} size={20} className={cn("shrink-0", iconTone)} />
            <div className="flex min-w-0 flex-col gap-extra-subtle">
              <p className="m-0 truncate text-body-sm font-medium">{title}</p>
              {label != null && (
                <p
                  className={cn(
                    "m-0 truncate text-caption font-medium",
                    disabled ? "text-surface-on-neutral-subtle" : "text-surface-on-neutral-medium",
                  )}
                >
                  {label}
                </p>
              )}
            </div>
          </div>
          {state === "error" && onRetry && (
            <ButtonIcon
              icon="rotate-ccw"
              aria-label={retryLabel}
              size="sm"
              variant="neutral"
              appearance="ghost"
              disabled={disabled}
              onClick={onRetry}
            />
          )}
          {multiple && (
            <ButtonIcon
              icon={open ? "chevron-up" : "chevron-down"}
              aria-label={toggleLabel}
              aria-expanded={open}
              size="sm"
              variant="neutral"
              appearance="ghost"
              disabled={disabled}
              onClick={() => setOpen((v) => !v)}
            />
          )}
          {onCancel && (
            <ButtonIcon
              icon="x"
              aria-label={cancelLabel}
              size="sm"
              variant="neutral"
              appearance="ghost"
              disabled={disabled}
              onClick={onCancel}
            />
          )}
        </div>
      </div>
      {multiple && open && (
        <div data-slot="list" className="flex flex-col gap-very-subtle">
          {children}
        </div>
      )}
    </div>
  );
});
