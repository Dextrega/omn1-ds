import { ItemSelect, SideMenu } from "@omn1/ui-web";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta: Meta<typeof SideMenu> = {
  title: "Navigation/SideMenu",
  component: SideMenu,
  tags: ["autodocs"],
  args: {
    defaultOpened: true,
    expandable: true,
    header: true,
    account: true,
    topMenu: false,
    bottomMenu: false,
    logo: <strong className="font-sans text-body-md">OMN1</strong>,
    accountProps: { username: "Ana Souza", label: "Designer" },
  },
  argTypes: {
    opened: { control: "boolean" },
    expandable: { control: "boolean" },
    header: { control: "boolean" },
    account: { control: "boolean" },
    topMenu: { control: "boolean" },
    bottomMenu: { control: "boolean" },
  },
  decorators: [
    (Story) => (
      <div className="h-x100 w-x45 max-w-full">
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Figma: **SideMenu** (6:11182) — Opened On (280) | Off. Slots: logo, TopMenu, MainMenu (children), BottomMenu; Header / Account / Expandable booleans. Provisional: collapsed width 64 (no 68 token), library icons for the expand button, items are caller slots.",
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof meta>;

const items = (
  <>
    <ItemSelect
      size="md"
      appearance="rounded"
      leadingIcon="house"
      text="Home"
      selected
      variant="primary"
    />
    <ItemSelect size="md" appearance="rounded" leadingIcon="search" text="Search" />
    <ItemSelect size="md" appearance="rounded" leadingIcon="settings" text="Settings" />
  </>
);

export const Playground: Story = { render: (args) => <SideMenu {...args}>{items}</SideMenu> };
export const Collapsed: Story = {
  args: { defaultOpened: false },
  render: (args) => <SideMenu {...args}>{items}</SideMenu>,
};
export const WithTopAndBottom: Story = {
  args: {
    topMenu: true,
    bottomMenu: true,
    topMenuContent: (
      <ItemSelect size="md" appearance="rounded" leadingIcon="search" text="Quick find" />
    ),
    bottomMenuContent: (
      <ItemSelect size="md" appearance="rounded" leadingIcon="settings" text="Settings" />
    ),
  },
  render: (args) => <SideMenu {...args}>{items}</SideMenu>,
};
