import type { ReactNode } from "react";

export interface VaultLoginItem {
  accountId: string | number;
  accountName?: string;
  loginId?: string;
  username?: string;
  clientName?: string;
  url?: string;
  description?: string;
  notes?: string;
  folder?: string;
}

export interface VaultFolderOption {
  value: string;
  label: string;
  count?: number;
}