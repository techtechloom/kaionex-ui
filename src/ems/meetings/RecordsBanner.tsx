import { EmsPageBanner, type EmsPageBannerProps } from "../shared";

export type RecordsBannerProps = Omit<
  EmsPageBannerProps,
  "title" | "primaryAction"
> & {
  query?: string;
  onQueryChange?: (value: string) => void;
  from?: string;
  onFromChange?: (value: string) => void;
  to?: string;
  onToChange?: (value: string) => void;
  onNewRecord?: () => void;
  hideNew?: boolean;
};

export function RecordsBanner({
  query = "",
  onQueryChange,
  from = "",
  onFromChange,
  to = "",
  onToChange,
  onNewRecord,
  hideNew = false,
  ...rest
}: RecordsBannerProps) {
  return (
    <EmsPageBanner
      title="Records"
      search={
        onQueryChange
          ? {
              value: query,
              onChange: onQueryChange,
              placeholder: "Search records…",
              "aria-label": "Search records",
            }
          : undefined
      }
      dateRange={
        onFromChange && onToChange
          ? { from, to, onFromChange, onToChange }
          : undefined
      }
      primaryAction={
        !hideNew && onNewRecord
          ? { label: "+ New record", onClick: onNewRecord }
          : undefined
      }
      aria-label="Records"
      {...rest}
    />
  );
}