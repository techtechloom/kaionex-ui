import type { Meta, StoryObj } from "@storybook/react";
import { PresenceStrip } from "./PresenceStrip";

const meta = {
  title: "Shared Modules/PresenceStrip",
  component: PresenceStrip,
  tags: ["autodocs"],
} satisfies Meta<typeof PresenceStrip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    users: [
      { id: "1", name: "Asha Perera", email: "asha@kaionex.app", online: true },
      { id: "2", name: "Nimal Fernando", email: "nimal@kaionex.app", online: true },
      { id: "3", name: "Offline User", online: false },
    ],
  },
};
