import {
  BannerDateField,
  BannerPrimaryCta,
  BannerSearchField,
  RecordsStyleBanner,
} from "../BannerShell";
import { IconPlus } from "../EmsIcons";

export interface RecordsBannerProps {
  query?: string;
  onQueryChange?: (value: string) => void;
  from?: string;
  onFromChange?: (value: string) => void;
  to?: string;
  onToChange?: (value: string) => void;
  onNewRecord?: () => void;
  hideNew?: boolean;
  className?: string;
}

export function RecordsBanner({
  query = "",
  onQueryChange,
  from = "",
  onFromChange,
  to = "",
  onToChange,
  onNewRecord,
  hideNew = false,
  className,
}: RecordsBannerProps) {
  return (
    <RecordsStyleBanner
      className={className}
      ariaLabel="Records"
      title="Records"
      tools={
        <>
          <BannerSearchField
            value={query}
            onValueChange={onQueryChange}
            placeholder="Search records…"
            ariaLabel="Search records"
          />
          <BannerDateField
            label="From"
            value={from}
            onValueChange={onFromChange}
            ariaLabel="From date"
            showIcon
          />
          <BannerDateField
            label="To"
            value={to}
            onValueChange={onToChange}
            ariaLabel="To date"
          />
        </>
      }
      actions={
        !hideNew && onNewRecord ? (
          <BannerPrimaryCta onClick={onNewRecord}>
            <IconPlus className="size-4" />
            New record
          </BannerPrimaryCta>
        ) : null
      }
    />
  );
}