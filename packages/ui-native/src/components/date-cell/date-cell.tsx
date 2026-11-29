import { Pressable, Text, type PressableProps } from "react-native";
import { dateCellContainer, dateCellLabel, type DateCellPosition } from "./styles";

export * from "./styles";

/** Figma: _DateCell (2480:6320). Same tokens and props as @omn1/ui-web (see its notes); Selection On → `selected`. */
export interface DateCellProps extends Omit<PressableProps, "children" | "className" | "disabled"> {
  children: string | number;
  selected?: boolean;
  position?: DateCellPosition;
  today?: boolean;
  disabled?: boolean;
  className?: string;
}

export function DateCell({
  children,
  selected = false,
  position = "single",
  today = false,
  disabled = false,
  className,
  ...rest
}: DateCellProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected, disabled }}
      disabled={disabled}
      className={
        dateCellContainer(selected, position, today, disabled) + (className ? ` ${className}` : "")
      }
      {...rest}
    >
      <Text className={dateCellLabel(selected, position, disabled)}>{children}</Text>
    </Pressable>
  );
}
