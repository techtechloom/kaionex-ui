import type { Meta, StoryObj } from "@storybook/react";
import { ReportHeader } from "./ReportHeader";

const meta = {
  title: "Shared Modules/ReportHeader",
  component: ReportHeader,
} satisfies Meta<typeof ReportHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Monthly sales",
    subtitle: "POS · February 2026",
    meta: "Generated just now",
    onExportCsv: () => undefined,
    onExportExcel: () => undefined,
    onExportPdf: () => undefined,
  },
};
