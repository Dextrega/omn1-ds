import { FileCard } from "@omn1/ui-web";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { iconControl } from "../icon-control";

const meta: Meta<typeof FileCard> = {
  title: "Inputs/FileCard",
  component: FileCard,
  tags: ["autodocs"],
  args: { title: "proposal.pdf", label: "1.4 MB • PDF", state: "filled" },
  argTypes: {
    variant: { control: "inline-radio", options: ["single", "multiple"] },
    state: { control: "select", options: ["enabled", "active", "filled", "error"] },
    disabled: { control: "boolean" },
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
          "Figma: **_FileCard** (2661:3514) — code-only helper of FileUploader / Drag&Drop, grouped under Inputs (see docs/FIGMA-SYNC.md). Provisional: text styles, Actived as a data state, Multiple toggle icon.",
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { args: { onCancel: () => {} } };
export const Error: Story = { args: { state: "error", onRetry: () => {}, onCancel: () => {} } };
export const Disabled: Story = { args: { disabled: true, onCancel: () => {} } };
export const Multiple: Story = {
  args: { variant: "multiple", title: "2 files", label: undefined, defaultExpanded: true },
  render: (args) => (
    <FileCard {...args}>
      <FileCard title="a.pdf" label="1.4 MB • PDF" />
      <FileCard title="b.png" label="320 KB • PNG" />
    </FileCard>
  ),
};
