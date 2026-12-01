import { ButtonCTA, Modal } from "@omn1/ui-web";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

const meta: Meta<typeof Modal> = {
  title: "Containment/Modal",
  component: Modal,
  tags: ["autodocs"],
  args: {
    type: "sm",
    header: true,
    title: "Title",
    footer: true,
    buttonPrimary: { label: "Confirm" },
    buttonSecondary: { label: "Cancel" },
  },
  argTypes: { type: { control: "inline-radio", options: ["sm", "md", "lg"] } },
  parameters: {
    docs: {
      description: {
        component:
          "Figma: **Modal** (2068:10076) — Size SM 280 / MD 480 / LG 640, centred on an Overlay (`Opacity/Inverse/Medium`), shadow `shadow-level-3`. Header (LeadingIcon, Title, Description, ButtonClosable), a `Slot` and a Footer with a secondary Ghost and a primary Solid button. Rendered in a portal: Escape and an Overlay click close it, focus is trapped and the page behind does not scroll.",
      },
    },
  },
  render: (args) => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <ButtonCTA variant="primary" onClick={() => setOpen(true)}>
          Open modal
        </ButtonCTA>
        <Modal {...args} open={open} onClose={() => setOpen(false)}>
          <p className="text-body-sm text-alpha-inverse-very-strong">Modal content</p>
        </Modal>
      </>
    );
  },
};
export default meta;
type Story = StoryObj<typeof meta>;

export const Small: Story = {};
export const Medium: Story = { args: { type: "md", description: "Description" } };
export const Large: Story = { args: { type: "lg", leadingIcon: "info" } };
export const WithoutFooter: Story = { args: { footer: false } };
export const Bare: Story = {
  args: { header: false, footer: false, buttonPrimary: false, buttonSecondary: false },
};
