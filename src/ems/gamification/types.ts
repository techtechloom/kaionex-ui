export interface BadgeProgress {
  current?: number;
  target?: number;
  percent?: number;
}

export interface BadgeItem {
  badgeKey: string;
  title: string;
  description: string;
  points: number;
  icon?: string;
  unlocked: boolean;
  unlockedAt?: string;
  progress?: BadgeProgress;
}

export interface GamificationStats {
  totalPoints?: number;
  focusBlocksCompleted?: number;
  tasksCompletedOnTime?: number;
  currentStreak?: number;
  earlyBirdStreak?: number;
  meetingsLogged?: number;
}

export interface LeaderboardBadge {
  badgeKey: string;
  title: string;
  icon?: string;
  points?: number;
}

export interface LeaderboardEntry {
  _id: string;
  rank: number;
  name: string;
  department?: string;
  role?: string;
  profilePhoto?: string;
  avatarEmoji?: string;
  stats?: { totalPoints?: number };
  badges?: LeaderboardBadge[];
}

export type LeaderboardPeriod = "weekly" | "monthly" | "all_time";

export interface BadgeUnlockPayload {
  title: string;
  description?: string;
  points?: number;
  icon?: string;
}