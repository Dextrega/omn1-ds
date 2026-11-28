import { cn } from "../../lib/cn";

/**
 * Figma: SideMenu (6:11182) — Opened On 280 (System/x35) | Off 68 (provisional `w-x8` = 64), fill Background/Neutral/Subtle,
 * 1px right stroke Opacity/Inverse/Subtle. Same tokens as @omn1/ui-web.
 */
export const sideMenuRoot = (opened: boolean) =>
  cn(
    "h-full shrink-0 border-r border-very-subtle border-alpha-inverse-subtle bg-background-neutral-subtle",
    opened ? "w-x35" : "w-x8",
  );
export const sideMenuHeader = (opened: boolean) =>
  cn("h-x8 flex-row items-center gap-subtle p-subtle", !opened && "justify-center");
export const sideMenuTop =
  "gap-very-subtle border-b border-very-subtle border-alpha-inverse-subtle p-very-subtle";
export const sideMenuMain = (opened: boolean) =>
  cn("flex-1 p-very-subtle", opened ? "gap-very-subtle" : "gap-subtle");
export const sideMenuBottom = "gap-very-subtle p-very-subtle";
export const sideMenuAccount = "min-h-x9 justify-center px-very-subtle py-subtle";
