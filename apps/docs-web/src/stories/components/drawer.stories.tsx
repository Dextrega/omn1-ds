import { ButtonCTA, Drawer } from "@omn1/ui-web";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

const meta: Meta<typeof Drawer> = {
  title: "Containment/Drawer",
  component: Drawer,
  tags: ["autodocs"],
  args: { title: "Title", size: "sm" },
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
        <Drawer
          {...args}
          open={open}
          onClose={() => setOpen(false)}
          onPrimary={() => setOpen(false)}
        >
          <p className="text-body-sm text-alpha-inverse-very-strong">Drawer content</p>
        </Drawer>
      </>
    );
  },
};
export default meta;
type Story = StoryObj<typeof meta>;

export const Small: Story = {};
export const Medium: Story = { args: { size: "md", description: "Description" } };
export const Large: Story = { args: { size: "lg", onBack: () => {} } };
export const Loading: Story = { args: { loader: true } };
