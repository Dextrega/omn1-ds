import { useState, type ReactNode } from "react";
import {
  Text,
  TextInput as RNTextInput,
  View,
  type TextInputProps as RNTextInputProps,
} from "react-native";
import { cn } from "../../lib/cn";
import { fieldActiveRing, fieldFrame, type FieldFrameState } from "../../lib/field-states";
import { ButtonIcon } from "../button-icon/button-icon";

/**
 * Figma: MessageInput (6:10129). Same tokens and props as @omn1/ui-web (see its notes); touch handlers are `on…Press`.
 * Provisional: ButtonSubmit drawn as ButtonIcon SM Primary Solid `send`; Disabled is not in Figma (shared disabled frame);
 * the icon swaps (smile, paperclip, camera, mic, send) are Lucide library icons and need `<IconProvider icons={allIcons}>`.
 */
export interface MessageInputProps extends Omit<
  RNTextInputProps,
  "className" | "editable" | "onSubmitEditing" | "multiline"
> {
  buttonSubmit?: boolean;
  buttonEmoji?: boolean;
  buttonAttachment?: boolean;
  buttonCamera?: boolean;
  buttonMicrophone?: boolean;
  onEmojiPress?: () => void;
  onAttachmentPress?: () => void;
  onCameraPress?: () => void;
  onMicrophonePress?: () => void;
  /** Called with the text when the submit button is pressed or the keyboard "send" key is hit. */
  onSubmit?: (value: string) => void;
  helper?: boolean;
  hint?: string;
  counter?: boolean;
  link?: ReactNode;
  disabled?: boolean;
  labels?: Partial<Record<"emoji" | "attachment" | "camera" | "microphone" | "submit", string>>;
  /** Class for the outer wrapper. */
  className?: string;
}

const defaultLabels = {
  emoji: "Emoji",
  attachment: "Attach a file",
  camera: "Camera",
  microphone: "Microphone",
  submit: "Send",
};

export function MessageInput({
  buttonSubmit = true,
  buttonEmoji = true,
  buttonAttachment = true,
  buttonCamera = true,
  buttonMicrophone = true,
  onEmojiPress,
  onAttachmentPress,
  onCameraPress,
  onMicrophonePress,
  onSubmit,
  helper = false,
  hint,
  counter,
  link,
  disabled = false,
  labels,
  className,
  maxLength,
  value,
  defaultValue,
  onChangeText,
  onFocus,
  onBlur,
  ...rest
}: MessageInputProps) {
  const l = { ...defaultLabels, ...labels };
  const [focused, setFocused] = useState(false);
  const [text, setText] = useState(String(value ?? defaultValue ?? ""));
  const current = value !== undefined ? value : text;
  const state: FieldFrameState = disabled
    ? "disabled"
    : focused
      ? "active"
      : current.length > 0
        ? "filled"
        : "enabled";
  const submit = () => {
    if (!disabled && current.trim()) onSubmit?.(current);
  };
  const ghost = (
    icon: "smile" | "paperclip" | "camera" | "mic",
    label: string,
    on?: () => void,
  ) => (
    <ButtonIcon
      icon={icon}
      accessibilityLabel={label}
      size="sm"
      variant="neutral"
      appearance="ghost"
      disabled={disabled}
      onPress={on}
    />
  );
  return (
    <View className={cn("w-full gap-extra-subtle", className)}>
      <View
        className={fieldFrame(state, "h-x6 items-center gap-extra-subtle pl-subtle pr-very-subtle")}
      >
        {state === "active" && <View className={fieldActiveRing} />}
        <RNTextInput
          editable={!disabled}
          maxLength={maxLength}
          value={value}
          defaultValue={defaultValue}
          returnKeyType="send"
          onSubmitEditing={submit}
          onChangeText={(t) => {
            setText(t);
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
          className={cn(
            "min-w-0 flex-1 font-sans text-body-sm font-medium",
            disabled
              ? "text-surface-on-neutral-subtle placeholder:text-surface-on-neutral-subtle"
              : "text-surface-on-neutral-very-strong placeholder:text-alpha-inverse-strong",
          )}
          {...rest}
        />
        {buttonEmoji && ghost("smile", l.emoji, onEmojiPress)}
        {buttonAttachment && ghost("paperclip", l.attachment, onAttachmentPress)}
        {buttonCamera && ghost("camera", l.camera, onCameraPress)}
        {buttonMicrophone && ghost("mic", l.microphone, onMicrophonePress)}
        {buttonSubmit && (
          <ButtonIcon
            icon="send"
            accessibilityLabel={l.submit}
            size="sm"
            variant="primary"
            appearance="solid"
            disabled={disabled || !current.trim()}
            onPress={submit}
          />
        )}
      </View>
      {helper && (
        <View className="min-h-x2 flex-row items-center gap-very-subtle">
          <Text className="flex-1 font-sans text-caption text-alpha-inverse-strong">{hint}</Text>
          {counter && maxLength ? (
            <Text className="font-sans text-caption text-alpha-inverse-strong">
              {current.length}/{maxLength}
            </Text>
          ) : null}
          {link}
        </View>
      )}
    </View>
  );
}
