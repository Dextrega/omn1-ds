import { Icon, type IconName } from "@omn1/icons/native";
import { Pressable, Text, View, type ViewProps } from "react-native";
import { useState } from "react";
import { cn } from "../../lib/cn";
import { fieldFrame, type FieldFrameState } from "../../lib/field-states";
import { ButtonIcon } from "../button-icon/button-icon";
import { FileCard, formatFileMeta, type FileMeta } from "../file-card";

/**
 * Figma: FileUploader (2666:11913). Same tokens and props as @omn1/ui-web (see its notes).
 * Native has no built-in file picker (it needs a platform module): the app opens its own picker from `onBrowse` and passes
 * the picked files back through `files` / `onChange`. Provisional: that contract, the `FileMeta` shape.
 */
export interface FileUploaderProps extends Omit<ViewProps, "children"> {
  label?: string;
  placeholder?: string;
  helper?: boolean;
  hint?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  multiple?: boolean;
  leadingIcon?: IconName;
  trailingIcon?: IconName;
  files?: FileMeta[];
  onChange?: (files: FileMeta[]) => void;
  onRetry?: (file: FileMeta) => void;
  /** Called when the field or its button is pressed — open the platform file picker here. */
  onBrowse?: () => void;
  browseLabel?: string;
  className?: string;
}

export function FileUploader({
  label,
  placeholder = "Choose a file",
  helper = true,
  hint,
  error,
  required = false,
  disabled = false,
  multiple = false,
  leadingIcon,
  trailingIcon = "upload",
  files,
  onChange,
  onRetry,
  onBrowse,
  browseLabel = "Choose a file",
  className,
  ...rest
}: FileUploaderProps) {
  const [inner, setInner] = useState<FileMeta[]>([]);
  const list = files ?? inner;
  const set = (next: FileMeta[]) => {
    if (files === undefined) setInner(next);
    onChange?.(next);
  };
  const invalid = Boolean(error);
  const state: FieldFrameState = disabled
    ? "disabled"
    : invalid
      ? "error"
      : required
        ? "required"
        : "enabled";
  const card = (f: FileMeta, i: number) => (
    <FileCard
      key={`${f.name}-${i}`}
      state={invalid ? "error" : "filled"}
      disabled={disabled}
      title={f.name}
      label={formatFileMeta(f)}
      onCancel={() => set(list.filter((_, k) => k !== i))}
      onRetry={onRetry ? () => onRetry(f) : undefined}
    />
  );
  return (
    <View className={cn("w-full gap-extra-subtle", className)} {...rest}>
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
      {list.length === 0 ? (
        <View className={fieldFrame(state, "h-x6 items-center pl-subtle pr-very-subtle")}>
          {leadingIcon && (
            <Icon name={leadingIcon} size={16} className="text-alpha-inverse-strong" />
          )}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={label ? `${label}: ${browseLabel}` : browseLabel}
            accessibilityState={{ disabled }}
            disabled={disabled}
            onPress={onBrowse}
            className="min-w-0 flex-1"
          >
            <Text
              numberOfLines={1}
              className={cn(
                "font-sans text-body-sm font-medium",
                disabled ? "text-surface-on-neutral-subtle" : "text-alpha-inverse-strong",
              )}
            >
              {placeholder}
            </Text>
          </Pressable>
          <ButtonIcon
            icon={trailingIcon}
            accessibilityLabel={browseLabel}
            size="sm"
            variant="neutral"
            appearance="ghost"
            disabled={disabled}
            onPress={onBrowse}
          />
        </View>
      ) : multiple && list.length > 1 ? (
        <FileCard
          variant="multiple"
          state={invalid ? "error" : "filled"}
          disabled={disabled}
          title={`${list.length} files`}
          defaultExpanded
          onCancel={() => set([])}
          cancelLabel="Remove all"
        >
          {list.map(card)}
        </FileCard>
      ) : (
        list.map(card)
      )}
      {helper && (
        <View className="min-h-x2 flex-row items-center gap-very-subtle">
          <Text
            accessibilityRole={invalid ? "alert" : undefined}
            className={cn(
              "flex-1 font-sans text-caption",
              disabled
                ? "text-surface-on-neutral-subtle"
                : invalid || (required && list.length === 0)
                  ? "text-surface-on-danger-medium"
                  : "text-surface-on-neutral-medium",
            )}
          >
            {error ?? hint}
          </Text>
        </View>
      )}
    </View>
  );
}
