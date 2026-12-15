import type { Meta, StoryObj } from "@storybook/react";
import {
  KaionexProductSwitcher,
  KAIONEX_PRODUCTS,
} from "./KaionexProductSwitcher";

const meta = {
  title: "Shared Modules/KaionexProductSwitcher",
  component: KaionexProductSwitcher,
  tags: ["autodocs"],
} satisfies Meta<typeof KaionexProductSwitcher>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    defaultValue: "ems",
    products: KAIONEX_PRODUCTS,
  },
};
