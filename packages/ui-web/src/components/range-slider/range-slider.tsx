import {
  forwardRef,
  useCallback,
  useRef,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { cn } from "../../lib/cn";
import { TextInput } from "../text-input";

/** Figma: _SliderHandler (component set 2538:17777) is 24×24 (System/x3). */
export const SLIDER_HANDLER_PX = 24;

export const clampSliderValue = (n: number, min: number, max: number, step: number) => {
  const snapped = Math.round((n - min) / step) * step + min;
  return Math.min(max, Math.max(min, Number.isFinite(snapped) ? snapped : min));
};

export interface SliderHandlerProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  value: number;
  min: number;
  max: number;
  disabled?: boolean;
  /** Accessible name. */
  label: string;
}

/**
 * Figma: _SliderHandler (2538:17777) — State Enabled · Hovered · Pressed · Focused · Disabled.
 * Verified: 24×24, radius Border Radius/VerySubtle, fill Surface/Neutral/VerySubtle, 1px OUTSIDE stroke
 * Opacity/Inverse/VerySubtle; Pressed → fill Surface/Neutral/Subtle + stroke Opacity/Inverse/Subtle; Focused → 4px
 * OUTSIDE Stroke/Secondary/Subtle; Disabled → fill Surface/Neutral/Subtle + stroke Stroke/Neutral/Subtle.
 * Hovered is drawn identical to Enabled in Figma (kept). States are CSS.
 */
export const SliderHandler = forwardRef<HTMLDivElement, SliderHandlerProps>(function SliderHandler(
  { value, min, max, disabled, label, className, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      role="slider"
      tabIndex={disabled ? -1 : 0}
      aria-label={label}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-disabled={disabled || undefined}
      className={cn(
        "size-x3 shrink-0 touch-none select-none rounded-very-subtle outline-none transition-colors duration-100 ease-out",
        disabled
          ? "cursor-not-allowed bg-surface-neutral-subtle ring-very-subtle ring-stroke-neutral-subtle"
          : "cursor-grab bg-surface-neutral-very-subtle ring-very-subtle ring-alpha-inverse-very-subtle active:cursor-grabbing active:bg-surface-neutral-subtle active:ring-alpha-inverse-subtle focus-visible:ring-medium focus-visible:ring-stroke-secondary-subtle",
        className,
      )}
      {...rest}
    />
  );
});

export interface RangeSliderProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "onChange" | "defaultValue"
> {
  /** Figma: Variant. */
  variant?: "single" | "range";
  /** Figma: Content — Text shows the value(s), Input shows editable compact TextInputs. */
  content?: "text" | "input";
  min?: number;
  max?: number;
  step?: number;
  /** One number for `single`, `[from, to]` for `range`. */
  value?: number | [number, number];
  defaultValue?: number | [number, number];
  onValueChange?: (value: number | [number, number]) => void;
  /** Figma: Value (boolean, default true). */
  showValue?: boolean;
  /** Figma: Label (boolean, default true). */
  showLabel?: boolean;
  /** Figma: FirstLabel / SecondLabel. */
  firstLabel?: string;
  secondLabel?: string;
  /** Figma: FirstValue / SecondValue text. Default `String(n)` (Figma shows "R$ 0"). */
  formatValue?: (n: number) => string;
  disabled?: boolean;
  /** Accessible names of the handlers. */
  handlerLabels?: [string, string];
}

const toPair = (
  v: number | [number, number] | undefined,
  min: number,
  max: number,
): [number, number] => (Array.isArray(v) ? v : [v ?? min, max]);

/**
 * Figma: RangeSlider (component set 2538:18881) — Variant Single | Range × Content Text | Input, 312 wide.
 *
 * Verified: root gap Spacement/VerySubtle, Value row (Body SM, Surface/OnNeutral/VeryStrong, gap Subtle) or two compact
 * TextInputs, Slider row 28 high (padding Spacement/UltraSubtle) with 8px bars (active Surface/Primary/Medium,
 * inactive Opacity/Inverse/VerySubtle, outer ends Border Radius/ExtraSubtle) and 24px handlers, Label row
 * (Caption, Surface/OnNeutral/Medium).
 * Provisional: the second value / label are right-aligned; drag, click-to-jump and keyboard (arrows, PageUp / PageDown,
 * Home / End) behaviour and the `step` / `min` / `max` API are code-side; handlers cannot cross.
 */
export const RangeSlider = forwardRef<HTMLDivElement, RangeSliderProps>(function RangeSlider(
  {
    variant = "single",
    content = "text",
    min = 0,
    max = 100,
    step = 1,
    value,
    defaultValue,
    onValueChange,
    showValue = true,
    showLabel = true,
    firstLabel,
    secondLabel,
    formatValue = String,
    disabled,
    handlerLabels,
    className,
    ...rest
  },
  ref,
) {
  const range = variant === "range";
  const [inner, setInner] = useState<[number, number]>(() => toPair(defaultValue, min, max));
  const pair = value !== undefined ? toPair(value, min, max) : inner;
  const [a, b] = range ? pair : [min, pair[0]];
  const trackRef = useRef<HTMLDivElement>(null);
  const [drag, setDrag] = useState<number | null>(null);
  const names = handlerLabels ?? (range ? ["Minimum", "Maximum"] : ["Value", "Value"]);

  const commit = useCallback(
    (index: 0 | 1, raw: number) => {
      const n = clampSliderValue(raw, min, max, step);
      const next: [number, number] = range
        ? index === 0
          ? [Math.min(n, pair[1]), pair[1]]
          : [pair[0], Math.max(n, pair[0])]
        : [n, max];
      if (value === undefined) setInner(next);
      if (next[0] !== pair[0] || next[1] !== pair[1]) onValueChange?.(range ? next : next[0]);
    },
    [min, max, step, range, pair, value, onValueChange],
  );

  const fromPointer = (index: 0 | 1, clientX: number) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect) return;
    const handlers = range ? 2 : 1;
    const usable = rect.width - handlers * SLIDER_HANDLER_PX;
    if (usable <= 0) return;
    const x = clientX - rect.left - index * SLIDER_HANDLER_PX - SLIDER_HANDLER_PX / 2;
    commit(index, min + (Math.min(usable, Math.max(0, x)) / usable) * (max - min));
  };

  const onKey = (index: 0 | 1) => (e: KeyboardEvent) => {
    if (disabled) return;
    const cur = index === 0 && range ? pair[0] : range ? pair[1] : pair[0];
    const big = step * 10;
    const map: Record<string, number> = {
      ArrowRight: cur + step,
      ArrowUp: cur + step,
      ArrowLeft: cur - step,
      ArrowDown: cur - step,
      PageUp: cur + big,
      PageDown: cur - big,
      Home: min,
      End: max,
    };
    if (e.key in map) {
      e.preventDefault();
      commit(index, map[e.key]!);
    }
  };

  const down = (index: 0 | 1) => (e: PointerEvent<HTMLDivElement>) => {
    if (disabled) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setDrag(index);
  };
  const move = (index: 0 | 1) => (e: PointerEvent<HTMLDivElement>) => {
    if (drag === index) fromPointer(index, e.clientX);
  };
  const up = () => setDrag(null);

  const bar = "h-x1 min-w-0";
  const active = "bg-surface-primary-medium";
  const idle = "bg-alpha-inverse-very-subtle";
  const grow = (n: number) => ({ flexGrow: Math.max(0, n), flexBasis: 0 });
  const handlerIndex = (i: 0 | 1): 0 | 1 => (range ? i : 0);
  const display = (n: number) => formatValue(n);
  const second = range ? b : undefined;

  const inputFor = (index: 0 | 1, n: number) => (
    <TextInput
      key={`${index}-${n}`}
      appearance="compact"
      label={index === 0 ? (range ? "Minimum" : "Value") : "Maximum"}
      defaultValue={display(n)}
      disabled={disabled}
      wrapperClassName="min-w-0 flex-1"
      inputMode="decimal"
      onBlur={(e) => {
        const parsed = Number(e.currentTarget.value.replace(/[^\d.,-]/g, "").replace(",", "."));
        if (Number.isFinite(parsed)) commit(index, parsed);
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter") e.currentTarget.blur();
      }}
    />
  );

  return (
    <div
      ref={ref}
      data-slot="range-slider"
      className={cn("flex w-full flex-col gap-very-subtle font-sans", className)}
      {...rest}
    >
      {showValue && (
        <div data-slot="value" className="flex items-center gap-subtle">
          {content === "input" ? (
            <>
              {inputFor(0, range ? a : pair[0])}
              {range && inputFor(1, b)}
            </>
          ) : (
            <>
              <p className="m-0 flex-1 text-body-sm font-medium text-surface-on-neutral-very-strong">
                {display(range ? a : pair[0])}
              </p>
              {range && (
                <p className="m-0 flex-1 text-right text-body-sm font-medium text-surface-on-neutral-very-strong">
                  {display(second as number)}
                </p>
              )}
            </>
          )}
        </div>
      )}
      <div
        ref={trackRef}
        data-slot="slider"
        className="flex items-center py-ultra-subtle"
        onPointerDown={(e) => {
          if (disabled || e.target !== e.currentTarget) return;
          const rect = e.currentTarget.getBoundingClientRect();
          const mid = (e.clientX - rect.left) / rect.width;
          const nearest: 0 | 1 =
            range &&
            Math.abs(mid - (pair[0] - min) / (max - min)) >
              Math.abs(mid - (pair[1] - min) / (max - min))
              ? 1
              : 0;
          fromPointer(nearest, e.clientX);
        }}
      >
        {range ? (
          <>
            <div className={cn(bar, idle, "rounded-l-extra-subtle")} style={grow(a - min)} />
            <SliderHandler
              value={a}
              min={min}
              max={pair[1]}
              disabled={disabled}
              label={names[0]}
              onKeyDown={onKey(0)}
              onPointerDown={down(0)}
              onPointerMove={move(0)}
              onPointerUp={up}
            />
            <div className={cn(bar, active)} style={grow(b - a)} />
            <SliderHandler
              value={b}
              min={pair[0]}
              max={max}
              disabled={disabled}
              label={names[1]}
              onKeyDown={onKey(1)}
              onPointerDown={down(1)}
              onPointerMove={move(1)}
              onPointerUp={up}
            />
            <div className={cn(bar, idle, "rounded-r-extra-subtle")} style={grow(max - b)} />
          </>
        ) : (
          <>
            <div
              className={cn(bar, active, "rounded-l-extra-subtle")}
              style={grow(pair[0] - min)}
            />
            <SliderHandler
              value={pair[0]}
              min={min}
              max={max}
              disabled={disabled}
              label={names[0]}
              onKeyDown={onKey(handlerIndex(0))}
              onPointerDown={down(0)}
              onPointerMove={move(0)}
              onPointerUp={up}
            />
            <div className={cn(bar, idle, "rounded-r-extra-subtle")} style={grow(max - pair[0])} />
          </>
        )}
      </div>
      {showLabel && (
        <div
          data-slot="label"
          className="flex items-center gap-very-subtle text-caption font-medium text-surface-on-neutral-medium"
        >
          <span className="flex-1">{firstLabel}</span>
          {range || secondLabel ? <span className="flex-1 text-right">{secondLabel}</span> : null}
        </div>
      )}
    </div>
  );
});
