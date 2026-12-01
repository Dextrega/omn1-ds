import { cn } from "../../lib/cn";

export type CardAppearance = "outlined" | "solid";
export type CardState = "interactive" | "readOnly" | "disabled";

/** Same tokens as @omn1/ui-web (Figma Card 6:10456). Strokes are inside borders on native. */
export const cardRoot = (appearance: CardAppearance, selected: boolean, state: CardState) =>
  cn(
    "w-full overflow-hidden rounded-corner-subtle",
    appearance === "outlined" &&
      state === "disabled" &&
      (selected
        ? "border-subtle border-stroke-neutral-medium bg-surface-neutral-subtle"
        : "border border-very-subtle border-stroke-neutral-subtle bg-surface-neutral-very-subtle"),
    appearance === "outlined" &&
      state !== "disabled" &&
      (selected
        ? "border-subtle border-stroke-primary-medium bg-surface-primary-very-subtle"
        : "border border-very-subtle border-alpha-inverse-subtle bg-surface-neutral-very-subtle" +
          (state === "interactive"
            ? " active:bg-surface-neutral-subtle active:border-subtle"
            : "")),
    appearance === "solid" &&
      state === "disabled" &&
      (selected ? "bg-surface-neutral-subtle" : "bg-surface-neutral-very-subtle"),
    appearance === "solid" &&
      state !== "disabled" &&
      (selected
        ? "bg-surface-primary-medium" +
          (state === "interactive"
            ? " active:bg-surface-primary-very-strong active:border-medium active:border-stroke-primary-medium"
            : "")
        : "bg-alpha-inverse-very-subtle" +
          (state === "interactive" ? " active:bg-alpha-inverse-medium" : "")),
  );

export const cardHeader = "h-x7 flex-row items-center gap-very-subtle px-subtle py-very-subtle";
export const cardSlot = "min-h-x8 items-start gap-subtle p-subtle";
export const cardFooter =
  "max-h-x8 min-h-x6 flex-row items-center justify-end gap-very-subtle border-t-very-subtle p-subtle";

export const cardTone = (appearance: CardAppearance, selected: boolean, disabled: boolean) => {
  if (disabled)
    return {
      title: "text-surface-on-neutral-subtle",
      label: "text-surface-on-neutral-subtle",
      hint: "text-surface-on-neutral-subtle",
      rule: "border-alpha-inverse-subtle",
      icon: "text-surface-on-neutral-subtle",
    };
  if (selected && appearance === "solid")
    return {
      title: "text-surface-on-primary-very-strong",
      label: "text-alpha-neutral-strong",
      hint: "text-alpha-neutral-strong",
      rule: "border-alpha-neutral-subtle",
      icon: "text-surface-on-primary-very-strong",
    };
  if (selected)
    return {
      title: "text-surface-on-primary-medium",
      label: "text-alpha-inverse-strong",
      hint: "text-alpha-inverse-strong",
      rule: "border-alpha-primary-subtle",
      icon: "text-surface-on-primary-medium",
    };
  return {
    title: "text-alpha-inverse-very-strong",
    label: "text-alpha-inverse-strong",
    hint: "text-alpha-inverse-strong",
    rule: "border-alpha-inverse-subtle",
    icon: "text-alpha-inverse-very-strong",
  };
};
