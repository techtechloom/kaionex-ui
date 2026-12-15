import type { ChatPerson, ChatTypeOption } from "./types";

export const DEFAULT_CHAT_TYPES: ChatTypeOption[] = [
  { id: "group", title: "Group", subtitle: "Team or topic chat" },
  { id: "community", title: "Community", subtitle: "Home for related groups" },
  { id: "channel", title: "Channel", subtitle: "Updates and discussion" },
];

export const CREATE_CHAT_STEP_LABELS = ["Type", "Members", "Details"] as const;

export function displayPersonName(user?: ChatPerson | null): string {
  if (!user) return "Unknown";
  const name = String(user.name || "").trim();
  if (name) return name;
  const email = String(user.email || "").trim();
  if (email) return email.split("@")[0] ?? "Unknown";
  return "Unknown";
}

export function personSubtitle(user?: ChatPerson | null): string {
  if (!user) return "";
  const role = String(user.role || "").trim();
  const dept = String(user.department || "").trim();
  if (role && dept) return `${role} · ${dept}`;
  return role || dept || String(user.email || "");
}