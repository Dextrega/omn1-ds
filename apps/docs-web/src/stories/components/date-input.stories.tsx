import { DateInput } from "@omn1/ui-web";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta: Meta<typeof DateInput> = {
  title: "Inputs/DateInput",
  component: DateInput,
  tags: ["autodocs"],
  args: { label: "Date", hint: "dd/mm/yyyy" },
  argTypes: {
    label: { control: "text" },
    hint: { control: "text" },
    error: { control: "text" },
    align: { control: "inline-radio", options: ["bottom", "top"] },
    format: { control: "select", options: ["dd/mm/yyyy", "mm/dd/yyyy", "yyyy-mm-dd"] },
    required: { control: "boolean" },
    disabled: { control: "boolean" },
    loading: { control: "boolean" },
    autoCompleted: { control: "boolean" },
  },
  decorators: [
    (Story) => (
      <div className="min-h-x100 w-x40 max-w-full">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          "Figma: **DateInput** (2471:8982) — TextInput-style field with a calendar button that opens a DatePicker in a PopOver (Align Bottom | Top). Typing is parsed with `format` on blur / Enter. Provisional: typing / validation behaviour.",
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Filled: Story = { args: { defaultValue: new Date(2026, 0, 15) } };
export const Required: Story = { args: { required: true, hint: "Required" } };
export const Error: Story = { args: { error: "Pick a future date" } };
export const AutoCompleted: Story = {
  args: { autoCompleted: true, defaultValue: new Date(2026, 0, 15) },
};
export const Loading: Story = { args: { loading: true } };
export const Disabled: Story = { args: { disabled: true } };
export const AlignTop: Story = {
  args: { align: "top" },
  decorators: [
    (Story) => (
      <div className="pt-x45">
        <Story />
      </div>
    ),
  ],
};
