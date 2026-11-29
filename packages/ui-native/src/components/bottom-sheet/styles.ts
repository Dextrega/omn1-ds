import { nativeShadow } from "@omn1/tokens";
import { cn } from "../../lib/cn";

/** Figma: BottomSheet (2090:2953) — Overlay `Opacity/Inverse/Medium`, top padding Spacement/Strong (48). */
export const bottomSheetOverlay = (background: boolean) =>
  cn("flex-1 justify-end pt-strong", background && "bg-alpha-inverse-medium");
/** Container: fill `Surface/Neutral/VerySubtle`, top radius Border Radius/Strong, `Expanded` fills the height. */
export const bottomSheetContainer = (expanded: boolean) =>
  cn(
    "w-full overflow-hidden rounded-t-strong bg-surface-neutral-very-subtle",
    expanded && "flex-1",
  );
export const bottomSheetHandler =
  "w-full flex-row items-center justify-center gap-very-subtle px-subtle py-very-subtle";
export const bottomSheetBar = "h-x0-5 w-x8 rounded-corner-very-subtle bg-alpha-inverse-subtle";
export const bottomSheetHeader =
  "min-h-x8 flex-row items-center gap-very-subtle px-subtle py-very-subtle";
export const bottomSheetSlot = (expanded: boolean) =>
  cn("items-start gap-subtle p-subtle", expanded ? "flex-1" : "min-h-x10");
export const bottomSheetFooter =
  "flex-row items-center gap-very-subtle border-t-very-subtle border-alpha-inverse-subtle px-subtle pb-medium pt-subtle";
/** Figma ButtonTertiary: 48×48, padX VerySubtle, radius Border Radius/Subtle. */
export const bottomSheetTertiary =
  "h-x6 w-x6 items-center justify-center overflow-hidden rounded-subtle px-very-subtle";
/** Figma effect style DropShadow/Level 4 (native keeps its strongest layer — see `nativeShadow`). */
export const bottomSheetShadow = nativeShadow("level-4");
