import type { ReactNode } from "react";

export type NotificationTabId = "unread" | "read" | "alerts" | "all";

export interface NotificationAction {
  id: string;
  label: string;
  variant?: "approve" | "reject" | "default";
}

export interface NotificationItem {
  id: string;
  title?: string;
  body?: string;
  type?: string;
  unread?: boolean;
  createdAt?: string;
  link?: string;
  sourceId?: string;
  actions?: NotificationAction[];
}

export interface NotificationRowVisual {
  kind: "letter" | "tone";
  letter?: string;
  tone?: "alert" | "success" | "chat" | "announcement" | "task" | "leave" | "default";
}

export function isAlertNotification(item: NotificationItem | null | undefined) {
  if (!item) return false;
  if (
    item.type === "overdue" ||
    item.type === "due_soon" ||
    item.type === "task_due" ||
    item.type === "task_delete" ||
    item.type === "task_waiting" ||
    item.type === "salary"
  ) {
    return true;
  }
  if (item.type === "leave" && (item.unread || /pending/i.test(item.title || ""))) {
    return true;
  }
  if (
    item.type === "shift_adjustment" &&
    (item.unread || (Array.isArray(item.actions) && item.actions.length > 0))
  ) {
    return true;
  }
  return false;
}

function isSuccessNotification(item: NotificationItem) {
  return /approved|successful|completed|deployed/i.test(item.title || "");
}

export function notificationRowVisual(item: NotificationItem): NotificationRowVisual {
  if (isAlertNotification(item)) return { kind: "tone", tone: "alert" };
  if (isSuccessNotification(item)) return { kind: "tone", tone: "success" };
  if (item.type === "chat" || item.type === "chat_mention") {
    return { kind: "tone", tone: "chat" };
  }
  if (item.type === "announcement") {
    return { kind: "tone", tone: "announcement" };
  }
  if (
    item.type === "task_delete" ||
    item.type === "task" ||
    item.type === "task_assigned" ||
    item.type === "task_due" ||
    item.type === "task_waiting" ||
    item.type === "overdue" ||
    item.type === "due_soon"
  ) {
    return { kind: "tone", tone: "task" };
  }
  if (item.type === "leave") return { kind: "tone", tone: "leave" };
  const letter =
    String(item.title || "N")
      .trim()
      .charAt(0)
      .toUpperCase() || "N";
  return { kind: "letter", letter };
}

export function formatNotificationTimeAgo(dateStr?: string) {
  if (!dateStr) return "";
  const t = new Date(dateStr).getTime();
  if (!Number.isFinite(t)) return "";
  const mins = Math.max(0, Math.floor((Date.now() - t) / 60000));
  if (mins < 1) return "Just now";
  if (mins === 1) return "1 minute ago";
  if (mins < 60) return `${mins} minutes ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs === 1) return "1 hour ago";
  if (hrs < 24) return `${hrs} hours ago`;
  const days = Math.floor(hrs / 24);
  if (days === 1) return "1 day ago";
  return `${days} days ago`;
}

export interface NotificationDrawerLabels {
  title?: string;
  markAllRead?: string;
  emptyUnread?: string;
  emptyRead?: string;
  emptyAlerts?: string;
  emptyAll?: string;
}

export const defaultNotificationLabels: Required<NotificationDrawerLabels> = {
  title: "Notifications",
  markAllRead: "Mark all read",
  emptyUnread: "No unread notifications",
  emptyRead: "No read history yet",
  emptyAlerts: "No alerts right now",
  emptyAll: "You're all caught up",
};

export type NotificationDrawerFooter = ReactNode;