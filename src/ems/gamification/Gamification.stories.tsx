import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { BadgesGrid } from "./BadgesGrid";
import { Leaderboard } from "./Leaderboard";
import { BadgeUnlockToast } from "./BadgeUnlockToast";
import {
  sampleBadges,
  sampleGamificationStats,
  sampleLeaderboard,
} from "./sampleData";
import type { BadgeUnlockPayload } from "./types";

const meta = {
  title: "EMS/Gamification",
  parameters: { layout: "padded" },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Badges: Story = {
  render: () => (
    <BadgesGrid badges={sampleBadges} stats={sampleGamificationStats} />
  ),
};

export const LeaderboardPanel: Story = {
  render: () => (
    <Leaderboard
      entries={sampleLeaderboard}
      period="weekly"
      onPeriodChange={() => undefined}
      onDownloadWhy={() => undefined}
    />
  ),
};

export const UnlockToast: Story = {
  render: () => {
    const [toast, setToast] = useState<BadgeUnlockPayload | null>({
      title: "Early bird",
      description: "Five mornings before 9:00 AM",
      points: 15,
      icon: "Sun",
    });
    return (
      <BadgeUnlockToast toast={toast} onDismiss={() => setToast(null)} />
    );
  },
};