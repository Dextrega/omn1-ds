// Pure helpers (no react-native imports) so the NativeWind-compile test can import them.
export const PAGINATION_MIN = 2;
export const PAGINATION_MAX = 12;

export const clampPaginationAmount = (n: number) =>
  Math.min(PAGINATION_MAX, Math.max(PAGINATION_MIN, Math.round(Number.isFinite(n) ? n : 5)));

export const clampPaginationPage = (page: number, amount: number) =>
  Math.min(amount, Math.max(1, Math.round(Number.isFinite(page) ? page : 1)));

export type PaginationVariant = "pages" | "lines" | "numbers";
export type PaginationAlign = "left" | "center" | "right";

/** Figma: `pages` is 560 wide by default (System/x70); `lines` and `numbers` wrap their content. */
export const paginationWidth = (variant: PaginationVariant) =>
  variant === "pages" ? "w-x70 max-w-full" : "self-auto";

export const paginationAlign = (align: PaginationAlign) =>
  align === "center" ? "self-center" : align === "right" ? "self-end" : "self-start";

export const paginationController = "min-w-0 flex-1 flex-row items-center justify-start gap-subtle";
export const paginationCounter = "text-caption text-alpha-inverse-strong";

export const paginationRoot = "flex-row items-center gap-subtle";
export const paginationPages = "flex-row items-center gap-extra-subtle";
export const paginationLines = "flex-row items-center gap-very-subtle";

export const paginationItem = (active: boolean) =>
  active
    ? "size-x4 items-center justify-center rounded-corner-very-subtle bg-surface-neutral-very-strong"
    : "size-x4 items-center justify-center rounded-corner-very-subtle active:bg-alpha-inverse-subtle";

export const paginationItemLabel = (active: boolean) =>
  active
    ? "text-body-sm text-surface-on-neutral-very-subtle"
    : "text-body-sm text-surface-on-neutral-strong";

export const paginationDot = (active: boolean) =>
  active
    ? "h-x0-75 w-x2-5 rounded-corner-full bg-surface-primary-medium"
    : "h-x0-75 w-x0-75 rounded-corner-full bg-alpha-inverse-very-subtle";

export const paginationNumbers = "min-w-x6 text-center text-caption text-surface-on-neutral-strong";
