import { CommentInput } from "@omn1/ui-web";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { iconControl } from "../icon-control";

const meta: Meta<typeof CommentInput> = {
  title: "Inputs/CommentInput",
  component: CommentInput,
  tags: ["autodocs"],
  args: {
    label: "Comment",
    hint: "Hint",
    placeholder: "Write a comment",
    maxLength: 200,
    counter: true,
  },
  argTypes: {
    label: { control: "text" },
    hint: { control: "text" },
    error: { control: "text" },
    helper: { control: "boolean" },
    counter: { control: "boolean" },
    required: { control: "boolean" },
    disabled: { control: "boolean" },
    rows: { control: { type: "number", min: 1, max: 10 } },
    leadingIcon: iconControl,
    trailingIcon: iconControl,
  },
  decorators: [
    (Story) => (
      <div className="w-x40 max-w-full">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          "Figma: **CommentInput** (18:1033) — multi-line field, min height x11, same state matrix as TextInput (Error on Background/Secondary/Subtle). Hover / pressed / focus are CSS. Provisional: Required / Error hint colour `OnSecondary/Medium` (as drawn), decorative resize handler.",
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Required: Story = { args: { required: true, hint: "Required" } };
export const Filled: Story = { args: { defaultValue: "Looks good to me." } };
export const Error: Story = { args: { defaultValue: "x", error: "Write at least 10 characters" } };
export const Disabled: Story = { args: { disabled: true } };
