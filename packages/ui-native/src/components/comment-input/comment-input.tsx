import { Icon, type IconName } from "@omn1/icons/native";
import { useState, type ReactNode } from "react";
import {
  Text,
  TextInput as RNTextInput,
  View,
  type TextInputProps as RNTextInputProps,
} from "react-native";
import { cn } from "../../lib/cn";
import { fieldActiveRing, fieldFrame, type FieldFrameState } from "../../lib/field-states";

/**
 * Figma: CommentInput (18:1033). Same tokens and props as @omn1/ui-web (see its notes); multiline field, min height
 * System/x11. Active → focused (state), Hovered does not exist on touch.
 * Provisional: Figma's Required / Error Hint colour is `Surface/OnSecondary/Medium` (followed as drawn); the 12px resize
 * Handler is not drawn on native (no resizing on touch; use `rows`).
 */
export interface CommentInputProps extends Omit<
  RNTextInputProps,
  "className" | "editable" | "multiline"
> {
  label?: string;
  helper?: boolean;
  hint?: string;
  error?: string;
  counter?: boolean;
  leadingIcon?: IconName;
  trailingIcon?: IconName;
  helperExtra?: ReactNode;
  rows?: number;
  required?: boolean;
  disabled?: boolean;
  /** Class for the outer wrapper. */
  className?: string;
}

export function CommentInput({
  label,
  helper = true,
  hint,
  error,
  counter,
  leadingIcon,
  trailingIcon,
  helperExtra,
  required = false,
  disabled = false,
  rows = 2,
  className,
  maxLength,
  value,
  defaultValue,
  onChangeText,
  onFocus,
  onBlur,
  accessibilityLabel,
  ...rest
}: CommentInputProps) {
  const [focused, setFocused] = useState(false);
  const [length, setLength] = useState(String(value ?? defaultValue ?? "").length);
  const currentLength = value !== undefined ? value.length : length;
  const filled = currentLength > 0;
  const invalid = Boolean(error);
  const message = error ?? hint;
  const state: FieldFrameState = disabled
    ? "disabled"
    : invalid
      ? "error"
      : focused
        ? "active"
        : filled
          ? "filled"
          : required
            ? "required"
            : "enabled";
  const dangerHint = invalid || (required && !filled);
  const tone = disabled ? "text-surface-on-neutral-subtle" : "text-alpha-inverse-strong";
  return (
    <View className={cn("w-full gap-extra-subtle", className)}>
      {label && <Text className={cn("font-sans text-caption font-medium", tone)}>{label}</Text>}
      <View
        className={cn(
          fieldFrame(state, "min-h-x11 items-start px-subtle py-very-subtle"),
          state === "error" && "bg-background-secondary-subtle",
        )}
      >
        {state === "active" && <View className={fieldActiveRing} />}
        {leadingIcon && (
          <Icon name={leadingIcon} size={16} className={cn("mt-extra-subtle", tone)} />
        )}
        <RNTextInput
          multiline
          numberOfLines={rows}
          textAlignVertical="top"
          editable={!disabled}
          maxLength={maxLength}
          value={value}
          defaultValue={defaultValue}
          onChangeText={(t) => {
            setLength(t.length);
            onChangeText?.(t);
          }}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          accessibilityLabel={accessibilityLabel ?? label}
          accessibilityState={{ disabled }}
          className={cn(
            "min-h-x4 min-w-0 flex-1 py-extra-subtle font-sans text-body-sm font-medium",
            disabled
              ? "text-surface-on-neutral-subtle placeholder:text-surface-on-neutral-subtle"
              : "text-surface-on-neutral-very-strong placeholder:text-alpha-inverse-strong",
          )}
          {...rest}
        />
        {trailingIcon && (
          <Icon name={trailingIcon} size={16} className={cn("mt-extra-subtle", tone)} />
        )}
      </View>
      {helper && (
        <View className="min-h-x2 flex-row items-center gap-very-subtle">
          <Text
            accessibilityRole={invalid ? "alert" : undefined}
            className={cn(
              "flex-1 font-sans text-caption",
              disabled
                ? "text-surface-on-neutral-subtle"
                : dangerHint
                  ? "text-surface-on-secondary-medium"
                  : "text-surface-on-neutral-medium",
            )}
          >
            {message}
          </Text>
          {counter && maxLength ? (
            <Text
              className={cn(
                "font-sans text-caption",
                disabled ? "text-surface-on-neutral-subtle" : "text-surface-on-neutral-medium",
              )}
            >
              {currentLength}/{maxLength}
            </Text>
          ) : null}
          {helperExtra}
        </View>
      )}
    </View>
  );
}
