import { DateCell } from "@omn1/ui-web";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta: Meta<typeof DateCell> = {
  title: "Selection/DateCell",
  component: DateCell,
  tags: ["autodocs"],
  args: { children: 15 },
  argTypes: {
    selected: { control: "boolean" },
    position: { control: "inline-radio", options: ["single", "start", "middle", "end"] },
    today: { control: "boolean" },
    disabled: { control: "boolean" },
  },
  parameters: {
    docs: {
      description: {
        component:
          "Figma: **_DateCell** (2480:6320) — 32×32 day cell of the Calendar, grouped under Selection (see docs/FIGMA-SYNC.md). Hovered / Pressed / Focused are CSS; Selection On is `aria-pressed`. Provisional: Start / End / Middle radii.",
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Selected: Story = { args: { selected: true } };
export const Today: Story = { args: { today: true } };
export const Disabled: Story = { args: { disabled: true } };
export const Range: Story = {
  render: () => (
    <div className="flex">
      <DateCell selected position="start">
        10
      </DateCell>
      <DateCell selected position="middle">
        11
      </DateCell>
      <DateCell selected position="end">
        12
      </DateCell>
    </div>
  ),
};
