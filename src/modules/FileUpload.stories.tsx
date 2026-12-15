import type { Meta, StoryObj } from "@storybook/react";
import { FileUpload } from "./FileUpload";

const meta = {
  title: "Shared Modules/FileUpload",
  component: FileUpload,
} satisfies Meta<typeof FileUpload>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    multiple: true,
    accept: ".pdf,.png,.jpg,.xlsx,.csv",
  },
};
