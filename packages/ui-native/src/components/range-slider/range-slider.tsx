import { useMemo, useRef, useState } from "react";
import { PanResponder, Text, View, type LayoutChangeEvent, type ViewProps } from "react-native";
import { cn } from "../../lib/cn";
import { TextInput } from "../text-input";
import {
  SLIDER_HANDLER_PX,
  clampSliderValue,
  sliderBar,
  sliderHandler,
  sliderLabelRow,
  sliderLabelText,
  sliderRoot,
  sliderTrack,
  sliderValueFromTravel,
  sliderValueRow,
  sliderValueText,
} from "./styles";

export * from "./styles";

export interface SliderHandlerProps extends Omit<ViewProps, "children"> {
  value: number;
  min: number;
  max: number;
  disabled?: boolean;
  pressed?: boolean;
  /** Accessible name. */
  label: string;
  onIncrement?: () => void;
  onDecrement?: () => void;
}

/** Figma: _SliderHandler (2538:17777). 24×24; Pressed → neutral/subtle fill. Provisional: no Focused / Hovered on touch. */
export function SliderHandler({
  value,
  min,
  max,
  disabled = false,
  pressed = false,
  label,
  onIncrement,
  onDecrement,
  ...rest
}: SliderHandlerProps) {
  return (
    <View
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={label}
      accessibilityValue={{ min, max, now: value }}
      accessibilityState={{ disabled }}
      accessibilityActions={[{ name: "increment" }, { name: "decrement" }]}
      onAccessibilityAction={(e) => {
        if (e.nativeEvent.actionName === "increment") onIncrement?.();
        else onDecrement?.();
      }}
      className={sliderHandler(pressed, disabled)}
      {...rest}
    />
  );
}

export interface RangeSliderProps extends Omit<ViewProps, "children"> {
  variant?: "single" | "range";
  content?: "text" | "input";
  min?: number;
  max?: number;
  step?: number;
  value?: number | [number, number];
  defaultValue?: number | [number, number];
  onValueChange?: (value: number | [number, number]) => void;
  showValue?: boolean;
  showLabel?: boolean;
  firstLabel?: string;
  secondLabel?: string;
  formatValue?: (n: number) => string;
  disabled?: boolean;
  handlerLabels?: [string, string];
  className?: string;
}

const toPair = (
  v: number | [number, number] | undefined,
  min: number,
  max: number,
): [number, number] => (Array.isArray(v) ? v : [v ?? min, max]);

/**
 * Figma: RangeSlider (2538:18881). Same tokens and props as @omn1/ui-web (see its notes).
 * Provisional: drag is a PanResponder on each handler (no click-to-jump on the bar); the VoiceOver / TalkBack
 * increment / decrement actions move by `step`; handlers cannot cross.
 */
export function RangeSlider({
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
  disabled = false,
  handlerLabels,
  className,
  ...rest
}: RangeSliderProps) {
  const range = variant === "range";
  const [inner, setInner] = useState<[number, number]>(() => toPair(defaultValue, min, max));
  const pair = value !== undefined ? toPair(value, min, max) : inner;
  const [a, b] = range ? pair : [min, pair[0]];
  const names = handlerLabels ?? (range ? ["Minimum", "Maximum"] : ["Value", "Value"]);
  const [width, setWidth] = useState(0);
  const [drag, setDrag] = useState<0 | 1 | null>(null);
  const live = useRef({ pair, min, max, step, range, width, value, onValueChange });
  live.current = { pair, min, max, step, range, width, value, onValueChange };
  const start = useRef<[number, number]>(pair);

  const commit = (index: 0 | 1, raw: number) => {
    const s = live.current;
    const n = clampSliderValue(raw, s.min, s.max, s.step);
    const next: [number, number] = s.range
      ? index === 0
        ? [Math.min(n, s.pair[1]), s.pair[1]]
        : [s.pair[0], Math.max(n, s.pair[0])]
      : [n, s.max];
    if (s.value === undefined) setInner(next);
    if (next[0] !== s.pair[0] || next[1] !== s.pair[1]) s.onValueChange?.(s.range ? next : next[0]);
  };

  const responder = (index: 0 | 1) =>
    PanResponder.create({
      onStartShouldSetPanResponder: () => !disabled,
      onMoveShouldSetPanResponder: () => !disabled,
      onPanResponderGrant: () => {
        start.current = live.current.pair;
        setDrag(index);
      },
      onPanResponderMove: (_, g) => {
        const s = live.current;
        const usable = s.width - (s.range ? 2 : 1) * SLIDER_HANDLER_PX;
        const from = index === 0 ? start.current[0] : start.current[1];
        commit(index, sliderValueFromTravel(from, g.dx, usable, s.min, s.max, s.step));
      },
      onPanResponderRelease: () => setDrag(null),
      onPanResponderTerminate: () => setDrag(null),
    }).panHandlers;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const first = useMemo(() => responder(0), [disabled]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const second = useMemo(() => responder(1), [disabled]);

  const grow = (n: number) => ({ flexGrow: Math.max(0, n), flexBasis: 0 });
  const nudge = (index: 0 | 1, dir: 1 | -1) =>
    commit(index, (range ? pair[index] : pair[0]) + dir * step);

  const inputFor = (index: 0 | 1, n: number) => (
    <View key={`${index}-${n}`} className="min-w-0 flex-1">
      <TextInput
        appearance="compact"
        label={index === 0 ? (range ? "Minimum" : "Value") : "Maximum"}
        defaultValue={formatValue(n)}
        disabled={disabled}
        keyboardType="decimal-pad"
        onEndEditing={(e) => {
          const parsed = Number(e.nativeEvent.text.replace(/[^\d.,-]/g, "").replace(",", "."));
          if (Number.isFinite(parsed)) commit(index, parsed);
        }}
      />
    </View>
  );

  return (
    <View className={cn(sliderRoot, className)} {...rest}>
      {showValue && (
        <View className={sliderValueRow}>
          {content === "input" ? (
            <>
              {inputFor(0, range ? a : pair[0])}
              {range && inputFor(1, b)}
            </>
          ) : (
            <>
              <Text className={cn("flex-1", sliderValueText)}>
                {formatValue(range ? a : pair[0])}
              </Text>
              {range && (
                <Text className={cn("flex-1 text-right", sliderValueText)}>{formatValue(b)}</Text>
              )}
            </>
          )}
        </View>
      )}
      <View
        className={sliderTrack}
        onLayout={(e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width)}
      >
        {range ? (
          <>
            <View className={sliderBar("idle", "start")} style={grow(a - min)} />
            <SliderHandler
              value={a}
              min={min}
              max={pair[1]}
              disabled={disabled}
              pressed={drag === 0}
              label={names[0]}
              onIncrement={() => nudge(0, 1)}
              onDecrement={() => nudge(0, -1)}
              {...first}
            />
            <View className={sliderBar("active")} style={grow(b - a)} />
            <SliderHandler
              value={b}
              min={pair[0]}
              max={max}
              disabled={disabled}
              pressed={drag === 1}
              label={names[1]}
              onIncrement={() => nudge(1, 1)}
              onDecrement={() => nudge(1, -1)}
              {...second}
            />
            <View className={sliderBar("idle", "end")} style={grow(max - b)} />
          </>
        ) : (
          <>
            <View className={sliderBar("active", "start")} style={grow(pair[0] - min)} />
            <SliderHandler
              value={pair[0]}
              min={min}
              max={max}
              disabled={disabled}
              pressed={drag === 0}
              label={names[0]}
              onIncrement={() => nudge(0, 1)}
              onDecrement={() => nudge(0, -1)}
              {...first}
            />
            <View className={sliderBar("idle", "end")} style={grow(max - pair[0])} />
          </>
        )}
      </View>
      {showLabel && (
        <View className={sliderLabelRow}>
          <Text className={sliderLabelText}>{firstLabel}</Text>
          {range || secondLabel ? (
            <Text className={cn(sliderLabelText, "text-right")}>{secondLabel}</Text>
          ) : null}
        </View>
      )}
    </View>
  );
}
