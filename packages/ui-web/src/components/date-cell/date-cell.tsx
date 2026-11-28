import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "../../lib/cn";

export type DateCellPosition = "single" | "start" | "middle" | "end";

/**
 * Figma: _DateCell (component set 2480:6320) — Selection Off | On × Variant Single | RangeStart | RangeMiddle |
 * RangeEnd × State Enabled · Hovered · Pressed · Focused · Disabled, plus the Today stroke. 32×32 (System/x4), Body SM.
 *
 * Verified: Off — text Surface/OnNeutral/VeryStrong, Hovered fill Opacity/Inverse/VerySubtle, Pressed Opacity/Inverse/Subtle,
 * Focused 4px OUTSIDE Stroke/Secondary/Medium, Disabled text Surface/OnNeutral/Subtle; On (Single / Start / End) —
 * Surface/Primary/Medium → Strong → VeryStrong with Surface/OnPrimary/VerySubtle text, Disabled Surface/Neutral/Subtle;
 * RangeMiddle — Opacity/Primary/Subtle → Medium → Strong with Surface/OnPrimary/Strong text; Today — 2px INSIDE
 * Opacity/Primary/Strong.
 * States are CSS (hover / active / focus-visible); Selection On is `aria-pressed`; Disabled is a prop.
 * Provisional: radius of RangeStart / RangeEnd (rounded on the outer side only) and RangeMiddle (square).
 */
export interface DateCellProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** Figma: Text. */
  children: string | number;
  /** Figma: Selection=On. */
  selected?: boolean;
  /** Figma: Variant (only meaningful when selected). */
  position?: DateCellPosition;
  /** Figma: Today. */
  today?: boolean;
}

const on = {
  single:
    "rounded-corner-very-subtle bg-surface-primary-medium text-surface-on-primary-very-subtle hover:bg-surface-primary-strong active:bg-surface-primary-very-strong disabled:bg-surface-neutral-subtle disabled:text-surface-on-neutral-subtle",
  start:
    "rounded-l-corner-very-subtle bg-surface-primary-medium text-surface-on-primary-very-subtle hover:bg-surface-primary-strong active:bg-surface-primary-very-strong disabled:bg-surface-neutral-subtle disabled:text-surface-on-neutral-subtle",
  end: "rounded-r-corner-very-subtle bg-surface-primary-medium text-surface-on-primary-very-subtle hover:bg-surface-primary-strong active:bg-surface-primary-very-strong disabled:bg-surface-neutral-subtle disabled:text-surface-on-neutral-subtle",
  middle:
    "bg-alpha-primary-subtle text-surface-on-primary-strong hover:bg-alpha-primary-medium active:bg-alpha-primary-strong disabled:bg-surface-neutral-subtle disabled:text-surface-on-neutral-subtle",
} as const;

export const DateCell = forwardRef<HTMLButtonElement, DateCellProps>(function DateCell(
  {
    children,
    selected = false,
    position = "single",
    today = false,
    className,
    type = "button",
    ...rest
  },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      aria-pressed={selected}
      data-today={today || undefined}
      className={cn(
        "relative inline-flex h-x4 min-w-x4 select-none items-center justify-center font-sans text-body-sm font-medium transition-colors duration-100 ease-out",
        "focus-visible:z-10 focus-visible:outline-none focus-visible:ring-medium focus-visible:ring-stroke-secondary-medium",
        "disabled:cursor-not-allowed",
        selected
          ? on[position]
          : "rounded-corner-very-subtle text-surface-on-neutral-very-strong hover:bg-alpha-inverse-very-subtle active:bg-alpha-inverse-subtle disabled:text-surface-on-neutral-subtle disabled:hover:bg-transparent",
        today &&
          "outline outline-subtle -outline-offset-2 outline-alpha-primary-strong focus-visible:outline-transparent",
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
});
