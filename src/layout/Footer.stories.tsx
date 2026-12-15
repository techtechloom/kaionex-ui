import type { Meta, StoryObj } from "@storybook/react";
import { Footer } from "./Footer";

const meta = {
  title: "Layout/Footer",
  component: Footer,
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="w-full max-w-3xl rounded-kx-lg border border-kx-border">
      <Footer links={[{ id: "d", label: "Docs", href: "#" }]} meta="v1.0.0" />
    </div>
  ),
};
