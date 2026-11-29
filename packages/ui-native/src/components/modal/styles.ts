import { nativeShadow } from "@omn1/tokens";

export type ModalSize = "sm" | "md" | "lg";

/** Figma Modal widths: SM 280 · MD 480 · LG 640 (System/x35 · x60 · x80). */
export const modalWidth: Record<ModalSize, string> = { sm: "w-x35", md: "w-x60", lg: "w-x80" };

export const modalOverlay = "flex-1 items-center justify-center bg-alpha-inverse-medium p-medium";
export const modalPanel =
  "max-w-full overflow-hidden rounded-corner-subtle border border-very-subtle border-alpha-inverse-subtle bg-surface-neutral-very-subtle";
export const modalHeader =
  "h-x8 flex-row items-center gap-very-subtle border-b-very-subtle border-alpha-inverse-subtle px-subtle py-very-subtle";
export const modalSlot = "items-start gap-medium p-subtle";
export const modalFooter = "flex-row items-center gap-subtle px-subtle pb-medium pt-subtle";
/** Figma effect style DropShadow/Level 3 (native keeps its strongest layer — see `nativeShadow`). */
export const modalShadow = nativeShadow("level-3");
