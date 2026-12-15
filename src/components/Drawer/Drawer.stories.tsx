import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Drawer } from "./Drawer";
import { Button } from "../Button";

const meta = {
  title: "Components/Drawer",
  component: Drawer,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Drawer>;

export default meta;
type Story = StoryObj<typeof meta>;

function Demo() {
  const [open, setOpen] = useState(true);
  return (
    <div className="flex min-h-[50vh] items-center justify-center bg-kx-canvas p-8">
      <Button onClick={() => setOpen(true)}>Open drawer</Button>
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        title="Filters"
        footer={
          <Button className="w-full" onClick={() => setOpen(false)}>
            Apply
          </Button>
        }
      >
        Drawer content for advanced filters and side panels.
      </Drawer>
    </div>
  );
}

export const Default: Story = {
  args: { open: true, onClose: () => undefined },
  render: () => <Demo />,
};
