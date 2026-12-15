import type { BannerChip, BannerSortOption } from "../types";
import {
  BannerPrimaryCta,
  BannerSearchField,
  BannerSortDropdown,
  RecordsStyleBanner,
} from "../BannerShell";
import { IconPlus } from "../EmsIcons";

export interface DocumentsBannerProps {
  title?: string;
  query?: string;
  onQueryChange?: (value: string) => void;
  searchPlaceholder?: string;
  searchAriaLabel?: string;
  sort?: string;
  onSortChange?: (value: string) => void;
  sortOptions?: BannerSortOption[];
  hideSort?: boolean;
  chips?: BannerChip[];
  chipsAriaLabel?: string;
  onUpload?: () => void;
  uploadLabel?: string;
  hideUpload?: boolean;
  className?: string;
}

export function DocumentsBanner({
  title = "Company Wiki",
  query = "",
  onQueryChange,
  searchPlaceholder = "Search documents…",
  searchAriaLabel = "Search documents",
  sort = "newest",
  onSortChange,
  sortOptions = [],
  hideSort = false,
  chips = [],
  chipsAriaLabel = "Summary",
  onUpload,
  uploadLabel = "Upload document",
  hideUpload = false,
  className,
}: DocumentsBannerProps) {
  return (
    <RecordsStyleBanner
      className={className}
      ariaLabel={title}
      title={title}
      chips={chips}
      chipsAriaLabel={chipsAriaLabel}
      tools={
        <>
          <BannerSearchField
            value={query}
            onValueChange={onQueryChange}
            placeholder={searchPlaceholder}
            ariaLabel={searchAriaLabel}
          />
          {!hideSort && sortOptions.length ? (
            <BannerSortDropdown
              value={sort}
              options={sortOptions}
              onChange={onSortChange}
            />
          ) : null}
        </>
      }
      actions={
        !hideUpload && onUpload ? (
          <BannerPrimaryCta onClick={onUpload}>
            <IconPlus className="size-4" />
            {uploadLabel}
          </BannerPrimaryCta>
        ) : null
      }
    />
  );
}