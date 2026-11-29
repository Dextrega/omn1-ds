/**
 * Figma: Calendar (2480:7884) — padding Spacement/VerySubtle, gap ExtraSubtle, radius VerySubtle. Same tokens as @omn1/ui-web.
 */
export const calendarRoot = "w-full rounded-very-subtle";
export const calendarContent = "gap-extra-subtle p-very-subtle";

/**
 * Figma: Calendar min width 312 / max height 284 (raw numbers, not bound to variables, so there is no spacing token).
 * Applied as inline sizes until design binds them to variables. v1.6.1: no border (it only exists on QuickSelect).
 */
export const CALENDAR_MAX_WIDTH_PX = 312;
export const CALENDAR_MAX_HEIGHT_PX = 284;
export const calendarNavigation = "flex-row items-center gap-extra-subtle";
export const calendarLabelsRow = "flex-row";
export const calendarWeekdayCell = "flex-1 items-center justify-center py-very-subtle";
export const calendarWeekdayText = "font-sans text-caption font-medium text-alpha-inverse-strong";
export const calendarRow = "flex-row";
export const calendarGridGap = "gap-very-subtle";
export const calendarHelper = "flex-row items-center gap-very-subtle py-very-subtle";
export const calendarHint =
  "flex-1 font-sans text-caption font-medium text-surface-on-neutral-medium";
export const calendarCounter =
  "font-sans text-caption font-medium text-surface-on-neutral-very-strong";
/** Selected month / year / carousel day (Figma: Actived → Opacity/Inverse/VerySubtle fill). */
export const calendarActived = "bg-alpha-inverse-very-subtle";

export const YEARS_PER_PAGE = 12;

/** Splits a flat list into rows of `size` (native has no CSS grid). */
export const chunk = <T>(items: T[], size: number): T[][] => {
  const rows: T[][] = [];
  for (let i = 0; i < items.length; i += size) rows.push(items.slice(i, i + size));
  return rows;
};
