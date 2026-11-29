import { Icon, type IconName } from "@omn1/icons/native";
import { useState, type ReactNode } from "react";
import { Text, View, type ViewProps } from "react-native";
import { cn } from "../../lib/cn";
import { ButtonIcon } from "../button-icon/button-icon";
import {
  fileCardFrame,
  fileCardIconTone,
  fileCardLabel,
  fileCardRow,
  fileCardTitle,
  type FileCardState,
} from "./styles";

export * from "./styles";

/**
 * Figma: _FileCard (2661:3514). Same tokens and props as @omn1/ui-web (see its notes); `onRetry` / `onCancel` are
 * ButtonIcon SM Neutral Ghost actions. Single: capped at System/x6 (48) high, content aligned top-left, LeadingIcon `Opacity/Inverse/Strong` unless Enabled / Disabled. Provisional: Title / Label text styles, Actived as a data state, Multiple toggle.
 */
export interface FileCardProps extends Omit<ViewProps, "children"> {
  variant?: "single" | "multiple";
  state?: FileCardState;
  disabled?: boolean;
  title: ReactNode;
  label?: ReactNode;
  leadingIcon?: IconName;
  onRetry?: () => void;
  onCancel?: () => void;
  cancelLabel?: string;
  retryLabel?: string;
  children?: ReactNode;
  defaultExpanded?: boolean;
  toggleLabel?: string;
  className?: string;
}

export function FileCard({
  variant = "single",
  state = "filled",
  disabled = false,
  title,
  label,
  leadingIcon = "file",
  onRetry,
  onCancel,
  cancelLabel = "Remove",
  retryLabel = "Retry",
  children,
  defaultExpanded = false,
  toggleLabel = "Toggle files",
  className,
  ...rest
}: FileCardProps) {
  const [open, setOpen] = useState(defaultExpanded);
  const multiple = variant === "multiple";
  return (
    <View className={cn("w-full gap-very-subtle", className)} {...rest}>
      <View className={fileCardFrame(state, disabled, !multiple)}>
        <View className={fileCardRow}>
          <View className="min-w-0 flex-1 flex-row items-center gap-very-subtle py-extra-subtle">
            <Icon name={leadingIcon} size={20} className={fileCardIconTone(state, disabled)} />
            <View className="min-w-0 flex-1 gap-extra-subtle">
              <Text numberOfLines={1} className={fileCardTitle(state, disabled)}>
                {title}
              </Text>
              {label != null && (
                <Text numberOfLines={1} className={fileCardLabel(disabled)}>
                  {label}
                </Text>
              )}
            </View>
          </View>
          {state === "error" && onRetry && (
            <ButtonIcon
              icon="rotate-ccw"
              accessibilityLabel={retryLabel}
              size="sm"
              variant="neutral"
              appearance="ghost"
              disabled={disabled}
              onPress={onRetry}
            />
          )}
          {multiple && (
            <ButtonIcon
              icon={open ? "chevron-up" : "chevron-down"}
              accessibilityLabel={toggleLabel}
              size="sm"
              variant="neutral"
              appearance="ghost"
              disabled={disabled}
              onPress={() => setOpen((v) => !v)}
            />
          )}
          {onCancel && (
            <ButtonIcon
              icon="x"
              accessibilityLabel={cancelLabel}
              size="sm"
              variant="neutral"
              appearance="ghost"
              disabled={disabled}
              onPress={onCancel}
            />
          )}
        </View>
      </View>
      {multiple && open && <View className="gap-very-subtle">{children}</View>}
    </View>
  );
}
