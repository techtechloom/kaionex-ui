import {
  BannerPrimaryCta,
  BannerSearchField,
  RecordsStyleBanner,
} from "../BannerShell";
import { IconPlus } from "../EmsIcons";

export interface CredentialsBannerProps {
  query?: string;
  onQueryChange?: (value: string) => void;
  onAdd?: () => void;
  hideAdd?: boolean;
  countLabel?: string;
  className?: string;
}

export function CredentialsBanner({
  query = "",
  onQueryChange,
  onAdd,
  hideAdd = false,
  countLabel = "",
  className,
}: CredentialsBannerProps) {
  return (
    <RecordsStyleBanner
      className={className}
      ariaLabel="Credentials"
      title="Credentials"
      meta={countLabel || undefined}
      tools={
        <BannerSearchField
          value={query}
          onValueChange={onQueryChange}
          placeholder="Search by title, username, URL…"
          ariaLabel="Search credentials"
        />
      }
      actions={
        !hideAdd && onAdd ? (
          <BannerPrimaryCta onClick={onAdd}>
            <IconPlus className="size-4" />
            Add credential
          </BannerPrimaryCta>
        ) : null
      }
    />
  );
}