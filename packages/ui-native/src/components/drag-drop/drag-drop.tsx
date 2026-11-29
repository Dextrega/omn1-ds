import { Icon, type IconName } from "@omn1/icons/native";
import { Pressable, Text, View, type ViewProps } from "react-native";
import { useState } from "react";
import { cn } from "../../lib/cn";
import { ButtonLink } from "../button-link/button-link";
import { FileCard, formatFileMeta, type FileMeta } from "../file-card";
import { dragDropBox, type DragDropState } from "./styles";

export * from "./styles";

/**
 * Figma: Drag&Drop (2666:11915). Same tokens and props as @omn1/ui-web (see its notes).
 * Provisional: touch screens have no drag-and-drop target — the whole box and the Browse link call `onBrowse` (open the
 * platform file picker there) and the picked files come back through `files` / `onChange`.
 */
export interface DragDropProps extends Omit<ViewProps, "children"> {
  label?: string;
  title1?: string;
  title2?: string;
  browseLabel?: string;
  leadingIcon?: IconName | false;
  helper?: boolean;
  hint?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  multiple?: boolean;
  attachment?: boolean;
  files?: FileMeta[];
  onChange?: (files: FileMeta[]) => void;
  onBrowse?: () => void;
  className?: string;
}

export function DragDrop({
  label,
  title1 = "Drag & Drop or",
  title2 = "to upload",
  browseLabel = "Browse",
  leadingIcon = "file-down",
  helper = true,
  hint,
  error,
  required = false,
  disabled = false,
  attachment = false,
  files,
  onChange,
  onBrowse,
  className,
  ...rest
}: DragDropProps) {
  const [inner, setInner] = useState<FileMeta[]>([]);
  const list = files ?? inner;
  const invalid = Boolean(error);
  const state: DragDropState = disabled
    ? "disabled"
    : invalid
      ? "error"
      : required && list.length === 0
        ? "required"
        : "enabled";
  const text = disabled ? "text-surface-on-neutral-subtle" : "text-surface-on-neutral-very-strong";
  // Figma (v1.7.0): Title-1 / Title-2 fill is Opacity/Inverse/Strong (Disabled keeps OnNeutral/Subtle).
  const titleTone = disabled ? "text-surface-on-neutral-subtle" : "text-alpha-inverse-strong";
  return (
    <View className={cn("w-full gap-very-subtle", className)} {...rest}>
      <View className="gap-extra-subtle">
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={label ?? browseLabel}
          accessibilityState={{ disabled }}
          disabled={disabled}
          onPress={onBrowse}
          className={dragDropBox(state)}
        >
          {leadingIcon && <Icon name={leadingIcon} size={20} className={text} />}
          <View className="flex-row flex-wrap items-center justify-center gap-extra-subtle">
            <Text className={cn("font-sans text-body-sm font-medium", titleTone)}>{title1}</Text>
            <ButtonLink outline size="md" variant="primary" disabled={disabled} onPress={onBrowse}>
              {browseLabel}
            </ButtonLink>
            <Text className={cn("font-sans text-body-sm font-medium", titleTone)}>{title2}</Text>
          </View>
          {label && (
            <Text
              className={cn(
                "font-sans text-caption font-medium",
                disabled ? "text-surface-on-neutral-subtle" : "text-alpha-inverse-strong",
              )}
            >
              {label}
            </Text>
          )}
        </Pressable>
        {helper && (
          <Text
            accessibilityRole={invalid ? "alert" : undefined}
            className={cn(
              "min-h-x2 font-sans text-caption font-medium",
              disabled
                ? "text-surface-on-neutral-subtle"
                : invalid
                  ? "text-surface-on-danger-medium"
                  : required && list.length === 0
                    ? "text-surface-on-secondary-medium"
                    : "text-surface-on-neutral-medium",
            )}
          >
            {error ?? hint}
          </Text>
        )}
      </View>
      {attachment &&
        list.map((f, i) => (
          <FileCard
            key={`${f.name}-${i}`}
            state={invalid ? "error" : "filled"}
            disabled={disabled}
            title={f.name}
            label={formatFileMeta(f)}
            onCancel={() => {
              const next = list.filter((_, k) => k !== i);
              if (files === undefined) setInner(next);
              onChange?.(next);
            }}
          />
        ))}
    </View>
  );
}
