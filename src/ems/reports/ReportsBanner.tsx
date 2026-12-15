import { EmsPageBanner, type EmsPageBannerProps } from "../shared";

export type ReportsBannerProps = Omit<EmsPageBannerProps, "title"> & {
  title?: string;
  countLabel?: string;
  query?: string;
  onQueryChange?: (value: string) => void;
  searchPlaceholder?: string;
  hideSearch?: boolean;
  onBack?: () => void;
};

export function ReportsBanner({
  title = "Reports",
  countLabel,
  query = "",
  onQueryChange,
  searchPlaceholder = "Search reports…",
  hideSearch = false,
  onBack,
  ...rest
}: ReportsBannerProps) {
  return (
    <EmsPageBanner
      title={title}
      meta={countLabel}
      search={
        !hideSearch && onQueryChange
          ? {
              value: query,
              onChange: onQueryChange,
              placeholder: searchPlaceholder,
              "aria-label": "Search reports",
            }
          : undefined
      }
      secondaryAction={
        onBack ? { label: "← All reports", onClick: onBack } : undefined
      }
      aria-label="Reports"
      {...rest}
    />
  );
}