import type { ReactNode } from "react";
import {
  BannerSearchField,
  BannerSecondaryAction,
  RecordsStyleBanner,
} from "../BannerShell";
import { IconRefresh } from "../EmsIcons";

export interface ActivityBannerPeriodProps {
  value?: string;
  customDate?: string;
  onChange?: (period: string, customDate?: string) => void;
  periodOptions?: { id: string; label: string }[];
}

export interface ActivityBannerProps {
  query?: string;
  onQueryChange?: (value: string) => void;
  countLabel?: string;
  searchPlaceholder?: string;
  periodControl?: ReactNode;
  onRefresh?: () => void;
  className?: string;
}

export function ActivityBanner({
  query = "",
  onQueryChange,
  countLabel = "",
  searchPlaceholder = "Search employee…",
  periodControl,
  onRefresh,
  className,
}: ActivityBannerProps) {
  return (
    <RecordsStyleBanner
      className={className}
      ariaLabel="Activity"
      title="Activity"
      meta={countLabel || undefined}
      tools={
        <>
          <BannerSearchField
            value={query}
            onValueChange={onQueryChange}
            placeholder={searchPlaceholder}
            ariaLabel="Search activity"
          />
          {periodControl}
        </>
      }
      actions={
        onRefresh ? (
          <BannerSecondaryAction onClick={onRefresh}>
            <IconRefresh className="size-4" />
            Refresh
          </BannerSecondaryAction>
        ) : null
      }
    />
  );
}