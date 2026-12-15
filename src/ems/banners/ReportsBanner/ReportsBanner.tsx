import {
  BannerSearchField,
  BannerSecondaryAction,
  RecordsStyleBanner,
} from "../BannerShell";
import { IconChevronLeft } from "../EmsIcons";

export interface ReportsBannerProps {
  title?: string;
  countLabel?: string;
  query?: string;
  onQueryChange?: (value: string) => void;
  searchPlaceholder?: string;
  hideSearch?: boolean;
  onBack?: () => void;
  className?: string;
}

export function ReportsBanner({
  title = "Reports",
  countLabel = "",
  query = "",
  onQueryChange,
  searchPlaceholder = "Search reports…",
  hideSearch = false,
  onBack,
  className,
}: ReportsBannerProps) {
  return (
    <RecordsStyleBanner
      className={className}
      ariaLabel="Reports"
      title={title}
      meta={countLabel || undefined}
      tools={
        !hideSearch ? (
          <BannerSearchField
            value={query}
            onValueChange={onQueryChange}
            placeholder={searchPlaceholder}
            ariaLabel="Search reports"
          />
        ) : null
      }
      actions={
        onBack ? (
          <BannerSecondaryAction onClick={onBack}>
            <IconChevronLeft className="size-4" />
            All reports
          </BannerSecondaryAction>
        ) : null
      }
    />
  );
}