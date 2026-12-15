import type { Meta, StoryObj } from "@storybook/react";
import { KaionexAppsMenu } from "./KaionexAppsMenu";

const meta = {
  title: "Shared Modules/KaionexAppsMenu",
  component: KaionexAppsMenu,
  tags: ["autodocs"],
} satisfies Meta<typeof KaionexAppsMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { currentAppId: "ems" },
};
