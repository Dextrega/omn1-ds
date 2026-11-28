import { DragDrop } from "@omn1/ui-web";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { iconControl } from "../icon-control";

const meta: Meta<typeof DragDrop> = {
  title: "Inputs/DragDrop",
  component: DragDrop,
  tags: ["autodocs"],
  args: { label: "Documents", hint: "PDF, PNG or JPG" },
  argTypes: {
    label: { control: "text" },
    title1: { control: "text" },
    title2: { control: "text" },
    browseLabel: { control: "text" },
    hint: { control: "text" },
    error: { control: "text" },
    helper: { control: "boolean" },
    required: { control: "boolean" },
    disabled: { control: "boolean" },
    multiple: { control: "boolean" },
    attachment: { control: "boolean" },
    leadingIcon: iconControl,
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
          "Figma: **Drag&Drop** (2666:11915) — drop zone with a Browse link. Dragging a file over it shows the Pressed look. Provisional: drag-over alignment and the Attachment list.",
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const WithAttachments: Story = { args: { attachment: true, multiple: true } };
export const Required: Story = { args: { required: true, hint: "Required" } };
export const Error: Story = { args: { error: "Unsupported file type" } };
export const Disabled: Story = { args: { disabled: true } };
