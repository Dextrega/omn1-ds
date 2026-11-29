import { cn } from "../../lib/cn";

export type DateCellPosition = "single" | "start" | "middle" | "end";

/**
 * Figma: _DateCell (2480:6320) — 32×32 (System/x4). Selection On: Surface/Primary/Medium (Pressed → VeryStrong) with
 * Surface/OnPrimary/VerySubtle text; RangeMiddle Opacity/Primary/Subtle (Pressed → Strong) with OnPrimary/Strong text;
 * Today 2px inside Opacity/Primary/Strong. Hovered / Focused do not exist on touch.
 * Provisional: radius of RangeStart / RangeEnd (outer side only) and RangeMiddle (square).
 */
export const dateCellContainer = (
  selected: boolean,
  position: DateCellPosition,
  today: boolean,
  disabled: boolean,
) =>
  cn(
    "h-x4 min-w-x4 items-center justify-center",
    selected
      ? {
          single:
            "rounded-corner-very-subtle bg-surface-primary-medium active:bg-surface-primary-very-strong",
          start:
            "rounded-l-corner-very-subtle bg-surface-primary-medium active:bg-surface-primary-very-strong",
          end: "rounded-r-corner-very-subtle bg-surface-primary-medium active:bg-surface-primary-very-strong",
          middle: "bg-alpha-primary-subtle active:bg-alpha-primary-strong",
        }[position]
      : "rounded-corner-very-subtle active:bg-alpha-inverse-subtle",
    disabled && selected && "bg-surface-neutral-subtle",
    today && "border border-subtle border-alpha-primary-strong",
  );

export const dateCellLabel = (selected: boolean, position: DateCellPosition, disabled: boolean) =>
  cn(
    "font-sans text-body-sm font-medium",
    disabled
      ? "text-surface-on-neutral-subtle"
      : selected
        ? position === "middle"
          ? "text-surface-on-primary-strong"
          : "text-surface-on-primary-very-subtle"
        : "text-surface-on-neutral-very-strong",
  );
