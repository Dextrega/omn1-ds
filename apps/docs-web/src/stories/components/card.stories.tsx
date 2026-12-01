import { Avatar, Badge, ButtonCTA, Card } from "@omn1/ui-web";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta: Meta<typeof Card> = {
  title: "Containment/Card",
  component: Card,
  tags: ["autodocs"],
  args: { title: "Title" },
  decorators: [
    (Story) => (
      <div className="w-x40">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          "Figma: **Card** (6:10456, 312 wide) — Appearance Outlined / Solid × Selection × Opened × State × Read only. Selection is `selected` (`aria-pressed`), Opened shows the Slot (the chevron toggles it), Hovered / Pressed are CSS, Disabled and Read only are props. Content is slot-based: `badge`, `headerActions`, `avatarFooter`, `hint`, `footerActions`.",
      },
    },
  },
  render: (args) => (
    <Card {...args}>
      <p className="text-body-sm text-alpha-inverse-very-strong">Card content</p>
    </Card>
  ),
};
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const WithIconAndLabel: Story = {
  args: { leadingIcon: "maximize", bottomLabel: "BottomLabel" },
};
export const Selected: Story = { args: { selected: true } };
export const Solid: Story = { args: { appearance: "solid" } };
export const SolidSelected: Story = {
  args: {
    appearance: "solid",
    selected: true,
    leadingIcon: "maximize",
    bottomLabel: "BottomLabel",
    hint: "Hint",
    avatarFooter: <Avatar size="sm" />,
    footerActions: (
      <ButtonCTA size="sm" variant="inverse" appearance="solid">
        Button
      </ButtonCTA>
    ),
  },
};
export const Closed: Story = { args: { defaultOpened: false } };
export const ReadOnly: Story = { args: { readOnly: true } };
export const Disabled: Story = { args: { disabled: true } };
export const WithFooter: Story = {
  args: {
    badge: (
      <Badge size="md" variant="primary" appearance="subtle">
        Badge
      </Badge>
    ),
    avatarFooter: <Avatar size="sm" />,
    hint: "Hint",
    footerActions: (
      <ButtonCTA size="sm" variant="primary" appearance="solid">
        Button
      </ButtonCTA>
    ),
  },
};
