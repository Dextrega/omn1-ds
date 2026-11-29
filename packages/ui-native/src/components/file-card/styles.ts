import { cn } from "../../lib/cn";

export type FileCardState = "enabled" | "active" | "filled" | "error";

export interface FileMeta {
  name: string;
  size: number;
  /** Platform URI of the picked file (native pickers return one). */
  uri?: string;
}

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

/** Figma: _FileCard frame per State (1px OUTSIDE strokes → inside border on native). */
export const fileCardFrame = (state: FileCardState, disabled: boolean, single = true) =>
  cn(
    "items-start justify-start rounded-very-subtle border border-very-subtle px-very-subtle",
    single && "max-h-x6 overflow-hidden",
    disabled
      ? "border-alpha-inverse-subtle bg-surface-neutral-very-subtle"
      : {
          enabled: "border-transparent",
          active: "border-alpha-primary-very-subtle bg-surface-neutral-very-subtle",
          filled: "border-alpha-inverse-subtle bg-surface-neutral-very-subtle",
          error: "border-stroke-danger-medium bg-surface-danger-very-subtle",
        }[state],
  );

/** Figma: the row inside the frame (Container: padding 2px vertical, gap VerySubtle, centred). */
export const fileCardRow = "min-h-x6 w-full flex-row items-center gap-very-subtle py-ultra-subtle";

export const fileCardTitle = (state: FileCardState, disabled: boolean) =>
  cn(
    "font-sans text-body-sm font-medium",
    disabled || state === "enabled"
      ? "text-surface-on-neutral-subtle"
      : "text-surface-on-neutral-very-strong",
  );

export const fileCardLabel = (disabled: boolean) =>
  cn(
    "font-sans text-caption font-medium",
    disabled ? "text-surface-on-neutral-subtle" : "text-surface-on-neutral-medium",
  );

export const fileCardIconTone = (state: FileCardState, disabled: boolean) =>
  // Figma: LeadingIcon fill is Surface/OnNeutral/Subtle (Enabled, Disabled) and Opacity/Inverse/Strong (Actived, Filled, Error).
  disabled || state === "enabled" ? "text-surface-on-neutral-subtle" : "text-alpha-inverse-strong";
