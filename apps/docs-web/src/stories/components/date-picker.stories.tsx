import { DatePicker } from "@omn1/ui-web";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta: Meta<typeof DatePicker> = {
  title: "Selection/DatePicker",
  component: DatePicker,
  tags: ["autodocs"],
  args: { appearance: "single", inputs: false, quickSelect: true, today: new Date(2026, 0, 15) },
  argTypes: {
    appearance: { control: "inline-radio", options: ["single", "double"] },
    inputs: { control: "boolean" },
    quickSelect: { control: "boolean" },
    format: { control: "select", options: ["dd/mm/yyyy", "mm/dd/yyyy", "yyyy-mm-dd"] },
    locale: { control: "text" },
  },
  parameters: {
    docs: {
      description: {
        component:
          "Figma: **DatePicker** (2509:11015) — Single (one Calendar) | Double (range, two Calendars) with the Inputs and QuickSelect booleans. Grouped under Selection. Provisional: English quick-select labels, range behaviour of Double.",
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const WithoutQuickSelect: Story = { args: { quickSelect: false } };
export const Double: Story = { args: { appearance: "double", inputs: true, quickSelect: true } };
