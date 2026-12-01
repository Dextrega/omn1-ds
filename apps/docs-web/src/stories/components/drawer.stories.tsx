import { ButtonCTA, Drawer } from "@omn1/ui-web";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

const meta: Meta<typeof Drawer> = {
  title: "Containment/Drawer",
  component: Drawer,
  tags: ["autodocs"],
  args: {
    type: "sm",
    header: true,
    title: "Title",
    buttonClosable: true,
    footer: true,
    buttonPrimary: { label: "Save" },
    buttonSecondary: { label: "Cancel" },
  },
  argTypes: { type: { control: "inline-radio", options: ["sm", "md", "lg"] } },
  parameters: {
    docs: {
      description: {
        component:
          "Figma: **Drawer** (2609:1556, web only) — Size SM 280 / MD 560 / LG 960, full height, docked right over an Overlay. Header (ButtonBack, LeadingIcon, Title, Badge, Description, extra actions, ButtonClosable), optional Tabs, `Slot`, optional LoaderLine and a Footer (MD / LG add a Ghost close button on the left). The Title uses `font-sans` (the Display font is not in the token pipeline — provisional).",
      },
    },
  },
  render: (args) => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <ButtonCTA variant="primary" onClick={() => setOpen(true)}>
          Open drawer
        </ButtonCTA>
        <Drawer {...args} open={open} onClose={() => setOpen(false)}>
          <p className="text-body-sm text-alpha-inverse-very-strong">Drawer content</p>
        </Drawer>
      </>
    );
  },
};
export default meta;
type Story = StoryObj<typeof meta>;

export const Small: Story = {};
export const Medium: Story = {
  args: { type: "md", description: "Description", badge: { label: "Badge" } },
};
export const Large: Story = { args: { type: "lg", buttonBack: true, onBack: () => {} } };
export const Loading: Story = { args: { loader: { active: 1 } } };
export const WithActions: Story = {
  args: {
    type: "md",
    buttonExtra: { icon: "info", "aria-label": "Info" },
    buttonSelect: { label: "Select", leadingIcon: "info" },
    tabs: <div className="p-subtle text-body-md">Tabs</div>,
  },
};
