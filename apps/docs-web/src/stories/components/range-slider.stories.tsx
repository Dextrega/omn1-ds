import { RangeSlider } from "@omn1/ui-web";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta: Meta<typeof RangeSlider> = {
  title: "Selection/RangeSlider",
  component: RangeSlider,
  tags: ["autodocs"],
  args: {
    variant: "single",
    content: "text",
    min: 0,
    max: 100,
    step: 1,
    defaultValue: 40,
    firstLabel: "Min",
    secondLabel: "Max",
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["single", "range"] },
    content: { control: "inline-radio", options: ["text", "input"] },
    showValue: { control: "boolean" },
    showLabel: { control: "boolean" },
    disabled: { control: "boolean" },
    min: { control: "number" },
    max: { control: "number" },
    step: { control: "number" },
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
          "Figma: **RangeSlider** (2538:18881) with its `_SliderHandler` (2538:17777, exported as `SliderHandler`). Single | Range × Text | Input. Grouped under Selection (value selection). Provisional: drag / keyboard behaviour and the right-aligned second value.",
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Range: Story = { args: { variant: "range", defaultValue: [20, 70] } };
export const InputContent: Story = {
  args: { variant: "range", content: "input", defaultValue: [20, 70] },
};
export const Currency: Story = {
  args: {
    variant: "range",
    defaultValue: [100, 800],
    max: 1000,
    step: 50,
    formatValue: (n: number) => `$ ${n}`,
  },
};
export const Disabled: Story = {
  args: { variant: "range", defaultValue: [20, 70], disabled: true },
};
