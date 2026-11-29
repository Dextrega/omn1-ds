import { MessageInput } from "@omn1/ui-web";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta: Meta<typeof MessageInput> = {
  title: "Inputs/MessageInput",
  component: MessageInput,
  tags: ["autodocs"],
  args: { placeholder: "Message", "aria-label": "Message" },
  argTypes: {
    buttonSubmit: { control: "boolean" },
    buttonEmoji: { control: "boolean" },
    buttonAttachment: { control: "boolean" },
    buttonCamera: { control: "boolean" },
    buttonMicrophone: { control: "boolean" },
    helper: { control: "boolean" },
    counter: { control: "boolean" },
    hint: { control: "text" },
    disabled: { control: "boolean" },
  },
  decorators: [
    (Story) => (
      <div className="w-x45 max-w-full">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          "Figma: **MessageInput** (6:10129) — 48px field with ghost icon buttons (emoji, attachment, camera, microphone) and a submit button; `onSubmit(text)` fires on Enter or the send button. Provisional: submit button style, Disabled, library icons (smile, paperclip, camera, mic, send need `allIcons`).",
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const WithHelper: Story = {
  args: { helper: true, hint: "Enter to send", counter: true, maxLength: 140 },
};
export const Minimal: Story = {
  args: {
    buttonEmoji: false,
    buttonAttachment: false,
    buttonCamera: false,
    buttonMicrophone: false,
  },
};
export const Disabled: Story = { args: { disabled: true } };
