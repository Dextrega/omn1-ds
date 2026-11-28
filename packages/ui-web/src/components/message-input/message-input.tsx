import {
  forwardRef,
  useId,
  useState,
  type ChangeEvent,
  type InputHTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { cn } from "../../lib/cn";
import { fieldStates, type FieldState } from "../../lib/field-states";
import { ButtonIcon } from "../button-icon";

/**
 * Figma: MessageInput (component set 6:10129) — State Enabled · Hovered · Pressed · Active · Filled, 312 × 48.
 *
 * Verified: field 48 high (System/x6), padding Subtle left / VerySubtle right, gap Spacement/ExtraSubtle, radius
 * Border Radius/VerySubtle, fills / strokes per state (Opacity/Inverse/VerySubtle → Subtle → Medium; Active ring
 * Stroke/Primary/Medium 4px OUTSIDE; Filled 1px Stroke/Neutral/Strong), Placeholder / text Body SM, the action buttons
 * (ButtonIcon SM Neutral Ghost: emoji, attachment, camera, microphone), Helper with Hint / Counter / ButtonLink.
 * Provisional: the ButtonSubmit (Figma property, default on) is drawn as ButtonIcon SM Primary Solid `send`; Disabled is
 * not in Figma (uses the shared disabled frame); icon swaps (smile, paperclip, camera, mic, send) are Lucide library
 * icons and need `<IconProvider icons={allIcons}>`.
 */
export interface MessageInputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "size" | "onSubmit"
> {
  /** Figma: ButtonSubmit (default true). */
  buttonSubmit?: boolean;
  /** Figma: ButtonEmoji / ButtonAttachment / ButtonCamera / ButtonMicrophone (default true). */
  buttonEmoji?: boolean;
  buttonAttachment?: boolean;
  buttonCamera?: boolean;
  buttonMicrophone?: boolean;
  onEmojiClick?: () => void;
  onAttachmentClick?: () => void;
  onCameraClick?: () => void;
  onMicrophoneClick?: () => void;
  /** Called with the text when the submit button is clicked or Enter is pressed. */
  onSubmit?: (value: string) => void;
  /** Figma: Helper (boolean, default false). */
  helper?: boolean;
  hint?: string;
  /** Figma: Counter — `n/maxLength` (requires `maxLength`). */
  counter?: boolean;
  /** Figma: Buttonlink inside the Helper. */
  link?: ReactNode;
  wrapperClassName?: string;
  /** Accessible names. */
  labels?: Partial<Record<"emoji" | "attachment" | "camera" | "microphone" | "submit", string>>;
}

const defaultLabels = {
  emoji: "Emoji",
  attachment: "Attach a file",
  camera: "Camera",
  microphone: "Microphone",
  submit: "Send",
};

export const MessageInput = forwardRef<HTMLInputElement, MessageInputProps>(function MessageInput(
  {
    buttonSubmit = true,
    buttonEmoji = true,
    buttonAttachment = true,
    buttonCamera = true,
    buttonMicrophone = true,
    onEmojiClick,
    onAttachmentClick,
    onCameraClick,
    onMicrophoneClick,
    onSubmit,
    helper = false,
    hint,
    counter,
    link,
    wrapperClassName,
    labels,
    disabled,
    maxLength,
    value,
    defaultValue,
    onChange,
    onKeyDown,
    className,
    id,
    ...rest
  },
  ref,
) {
  const uid = useId();
  const inputId = id ?? `omn1-message-${uid}`;
  const l = { ...defaultLabels, ...labels };
  const [text, setText] = useState(String(value ?? defaultValue ?? ""));
  const current = value !== undefined ? String(value) : text;
  const state: FieldState = disabled ? "disabled" : current.length > 0 ? "filled" : "enabled";
  const handle = (e: ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
    onChange?.(e);
  };
  const submit = () => {
    if (!disabled && current.trim()) onSubmit?.(current);
  };
  const keyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(e);
    if (e.key === "Enter" && !e.defaultPrevented) submit();
  };
  const ghost = (
    icon: "smile" | "paperclip" | "camera" | "mic",
    label: string,
    on?: () => void,
  ) => (
    <ButtonIcon
      icon={icon}
      aria-label={label}
      size="sm"
      variant="neutral"
      appearance="ghost"
      disabled={disabled}
      onClick={on}
    />
  );
  return (
    <div className={cn("flex w-full flex-col gap-extra-subtle font-sans", wrapperClassName)}>
      <div
        data-slot="input"
        data-state={state}
        className={cn(
          "flex h-x6 items-center gap-extra-subtle rounded-very-subtle pl-subtle pr-very-subtle text-body-sm font-medium transition-colors duration-100 ease-out",
          fieldStates[state],
        )}
      >
        <input
          ref={ref}
          id={inputId}
          type="text"
          enterKeyHint="send"
          disabled={disabled}
          maxLength={maxLength}
          value={value}
          defaultValue={defaultValue}
          onChange={handle}
          onKeyDown={keyDown}
          className={cn(
            "min-w-0 flex-1 bg-transparent text-inherit outline-none placeholder:text-alpha-inverse-strong disabled:cursor-not-allowed disabled:placeholder:text-surface-on-neutral-subtle",
            className,
          )}
          {...rest}
        />
        {buttonEmoji && ghost("smile", l.emoji, onEmojiClick)}
        {buttonAttachment && ghost("paperclip", l.attachment, onAttachmentClick)}
        {buttonCamera && ghost("camera", l.camera, onCameraClick)}
        {buttonMicrophone && ghost("mic", l.microphone, onMicrophoneClick)}
        {buttonSubmit && (
          <ButtonIcon
            icon="send"
            aria-label={l.submit}
            size="sm"
            variant="primary"
            appearance="solid"
            disabled={disabled || !current.trim()}
            onClick={submit}
          />
        )}
      </div>
      {helper && (
        <div data-slot="helper" className="flex min-h-x2 items-center gap-very-subtle text-caption">
          <p className="flex-1 text-alpha-inverse-strong">{hint}</p>
          {counter && maxLength ? (
            <span aria-hidden="true" className="shrink-0 text-alpha-inverse-strong">
              {current.length}/{maxLength}
            </span>
          ) : null}
          {link}
        </div>
      )}
    </div>
  );
});
