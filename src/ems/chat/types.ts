import type { ReactNode } from "react";

export interface ChatPerson {
  id: string;
  name?: string;
  email?: string;
  role?: string;
  department?: string;
  avatarUrl?: string | null;
  emoji?: string;
}

export type ChatKind = "group" | "community" | "channel" | "subgroup";

export type ChatFilterId = "all" | "unread" | "direct" | "channels";

export interface ChatTypeOption {
  id: ChatKind | "group" | "community" | "channel";
  title: string;
  subtitle: string;
}

export interface CallVideoProvider {
  id: string;
  label: string;
  description: string;
  url: string;
  iconSlot?: ReactNode;
}