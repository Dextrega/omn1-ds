import { Calendar } from "@omn1/ui-web";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta: Meta<typeof Calendar> = {
  title: "Selection/Calendar",
  component: Calendar,
  tags: ["autodocs"],
  args: {
    variant: "days",
    mode: "single",
    today: new Date(2026, 0, 15),
    defaultMonth: new Date(2026, 0, 1),
  },
  argTypes: {
    variant: { control: "select", options: ["days", "months", "years", "month-years", "carousel"] },
    mode: { control: "inline-radio", options: ["single", "range"] },
    navigation: { control: "boolean" },
    labels: { control: "boolean" },
    helper: { control: "boolean" },
    weekStart: { control: "inline-radio", options: [0, 1] },
    locale: { control: "text" },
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
          "Figma: **Calendar** (2480:7884) — Days · Months · Years · Month+Years · Carroussel. Grouped under Selection. Provisional: view drilling through the Period button, `Intl` labels (`locale`), `weekStart`, `minDate` / `maxDate`, range mode, 320px width (no 312 token).",
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Range: Story = {
  args: {
    mode: "range",
    defaultRangeValue: { start: new Date(2026, 0, 8), end: new Date(2026, 0, 14) },
  },
};
export const Months: Story = { args: { variant: "months" } };
export const Years: Story = { args: { variant: "years" } };
export const MonthYears: Story = { args: { variant: "month-years" } };
export const Carousel: Story = { args: { variant: "carousel" } };
export const WithHelper: Story = { args: { helper: true, hint: "Pick a day", counter: "1/1" } };
