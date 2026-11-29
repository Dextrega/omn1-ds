import { FileUploader } from "@omn1/ui-web";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { iconControl } from "../icon-control";

const meta: Meta<typeof FileUploader> = {
  title: "Inputs/FileUploader",
  component: FileUploader,
  tags: ["autodocs"],
  args: { label: "Attachment", hint: "PDF up to 10 MB", placeholder: "Choose a file" },
  argTypes: {
    label: { control: "text" },
    hint: { control: "text" },
    error: { control: "text" },
    helper: { control: "boolean" },
    required: { control: "boolean" },
    disabled: { control: "boolean" },
    multiple: { control: "boolean" },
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
          "Figma: **FileUploader** (2666:11913) — a field that opens the file dialog and lists the chosen files as FileCards. Provisional: filled / error presentation and the trailing `upload` button.",
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Required: Story = { args: { required: true, hint: "Required" } };
export const Multiple: Story = { args: { multiple: true } };
export const Error: Story = { args: { error: "File is too large" } };
export const Disabled: Story = { args: { disabled: true } };
