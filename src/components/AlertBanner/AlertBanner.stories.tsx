import type { Meta, StoryObj } from "@storybook/react";
import { AlertBanner } from "./AlertBanner";

const meta = {
  title: "Components/AlertBanner",
  component: AlertBanner,
  tags: ["autodocs"],
} satisfies Meta<typeof AlertBanner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Info: Story = {
  args: {
    tone: "info",
    title: "Scheduled maintenance",
    description: "POS sync pauses for 15 minutes tonight.",
  },
};

export const Error: Story = {
  args: {
    tone: "error",
    title: "Payment gateway unreachable",
    description: "Retry or switch to offline mode.",
  },
};
