import type { ReactNode } from "react";

export interface BannerChip {
  label: string;
  value: ReactNode;
}

export interface BannerRangeOption {
  id: string;
  label: string;
  simpleLabel?: string;
}

export interface BannerSortOption {
  value: string;
  label: string;
}