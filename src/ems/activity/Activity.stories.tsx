import type { Meta, StoryObj } from "@storybook/react";
import { ActivityBanner } from "./ActivityBanner";
import { ScreenshotsBanner } from "./ScreenshotsBanner";
import { ActivityLineChart } from "./ActivityLineChart";
import { Card } from "../../components/Card";

const meta = {
  title: "EMS/Activity",
  tags: ["autodocs"],
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Banners: Story = {
  render: () => (
    <div className="max-w-4xl space-y-4">
      <ActivityBanner countLabel="128 events today" onPeriodChange={() => undefined} />
      <ScreenshotsBanner countLabel="42 screenshots" />
    </div>
  ),
};

export const LineChart: Story = {
  render: () => (
    <Card title="Events over time" className="max-w-2xl">
      <ActivityLineChart
        points={[
          { label: "9:00", value: 2 },
          { label: "10:00", value: 5 },
          { label: "11:00", value: 8 },
          { label: "12:00", value: 3 },
          { label: "1:00", value: 6 },
          { label: "2:00", value: 9 },
        ]}
      />
    </Card>
  ),
};