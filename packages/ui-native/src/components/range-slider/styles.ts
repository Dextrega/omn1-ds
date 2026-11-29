import { cn } from "../../lib/cn";

/** Figma: _SliderHandler (2538:17777) is 24×24 (System/x3). */
export const SLIDER_HANDLER_PX = 24;

export const clampSliderValue = (n: number, min: number, max: number, step: number) => {
  const snapped = Math.round((n - min) / step) * step + min;
  return Math.min(max, Math.max(min, Number.isFinite(snapped) ? snapped : min));
};

/** Pointer travel (px) → value, given the usable track width (track minus handlers). */
export const sliderValueFromTravel = (
  startValue: number,
  dx: number,
  usable: number,
  min: number,
  max: number,
  step: number,
) =>
  usable > 0
    ? clampSliderValue(startValue + (dx / usable) * (max - min), min, max, step)
    : startValue;

/** Figma: _SliderHandler — Enabled / Pressed / Disabled (Focused has no touch equivalent). 1px OUTSIDE stroke → inside border. */
export const sliderHandler = (pressed: boolean, disabled: boolean) =>
  cn(
    "h-x3 w-x3 rounded-very-subtle border border-very-subtle",
    disabled
      ? "border-stroke-neutral-subtle bg-surface-neutral-subtle"
      : pressed
        ? "border-alpha-inverse-subtle bg-surface-neutral-subtle"
        : "border-alpha-inverse-very-subtle bg-surface-neutral-very-subtle",
  );

export const sliderBar = (tone: "active" | "idle", end?: "start" | "end") =>
  cn(
    "h-x1 min-w-0",
    tone === "active" ? "bg-surface-primary-medium" : "bg-alpha-inverse-very-subtle",
    end === "start" && "rounded-l-extra-subtle",
    end === "end" && "rounded-r-extra-subtle",
  );

export const sliderRoot = "w-full gap-very-subtle";
export const sliderValueRow = "flex-row items-center gap-subtle";
export const sliderValueText =
  "font-sans text-body-sm font-medium text-surface-on-neutral-very-strong";
export const sliderTrack = "flex-row items-center py-ultra-subtle";
export const sliderLabelRow = "flex-row items-center gap-very-subtle";
export const sliderLabelText =
  "flex-1 font-sans text-caption font-medium text-surface-on-neutral-medium";
