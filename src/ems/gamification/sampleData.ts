import type { BadgeItem, GamificationStats, LeaderboardEntry } from "./types";

export const sampleGamificationStats: GamificationStats = {
  totalPoints: 128.5,
  focusBlocksCompleted: 12,
  tasksCompletedOnTime: 34,
  currentStreak: 5,
  earlyBirdStreak: 3,
  meetingsLogged: 9,
};

export const sampleBadges: BadgeItem[] = [
  {
    badgeKey: "early_bird",
    title: "Early bird",
    description: "Start work before 9:00 AM five days in a row.",
    points: 15,
    icon: "Sun",
    unlocked: true,
    unlockedAt: "2026-03-01T08:00:00.000Z",
  },
  {
    badgeKey: "flow_streak",
    title: "Flow streak",
    description: "Complete daily focus blocks for two weeks.",
    points: 25,
    icon: "Flame",
    unlocked: false,
    progress: { current: 9, target: 14, percent: 64 },
  },
  {
    badgeKey: "team_player",
    title: "Team player",
    description: "Log at least eight meetings in a month.",
    points: 10,
    icon: "Users",
    unlocked: false,
    progress: { current: 6, target: 8, percent: 75 },
  },
];

export const sampleLeaderboard: LeaderboardEntry[] = [
  {
    _id: "u1",
    rank: 1,
    name: "Anya Silva",
    department: "Engineering",
    stats: { totalPoints: 142.5 },
    badges: [{ badgeKey: "early_bird", title: "Early bird", icon: "Sun", points: 15 }],
  },
  {
    _id: "u2",
    rank: 2,
    name: "Dev Raj",
    department: "Engineering",
    stats: { totalPoints: 118.0 },
    badges: [{ badgeKey: "flow_streak", title: "Flow streak", icon: "Flame" }],
  },
  {
    _id: "u3",
    rank: 3,
    name: "Maya Chen",
    department: "Operations",
    stats: { totalPoints: 96.5 },
    badges: [],
  },
  {
    _id: "u4",
    rank: 4,
    name: "Jordan Lee",
    department: "Operations",
    stats: { totalPoints: 88.0 },
    badges: [],
  },
];