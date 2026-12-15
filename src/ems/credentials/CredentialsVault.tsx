import type { ReactNode } from "react";
import { Button } from "../../components/Button";
import { PageLoader } from "../../components/Spinner";
import { IconKey, IconPlus, IconSearch, IconX } from "../icons";
import { PasswordGenerator } from "./PasswordGenerator";
import type { VaultFolderOption, VaultLoginItem } from "./types";
import { VaultValue } from "./VaultValue";
import { cn } from "../../utils/cn";

export interface CredentialsVaultProps {
  items: VaultLoginItem[];
  filteredItems?: VaultLoginItem[];
  selectedItem?: VaultLoginItem | null;
  selectedId?: string | null;
  listTitle?: string;
  listStatus?: string;
  loading?: boolean;
  mobileDetailOpen?: boolean;
  onMobileDetailClose?: () => void;
  search?: string;
  onSearchChange?: (value: string) => void;
  folder?: string;
  onFolderChange?: (value: string) => void;
  folderOptions?: VaultFolderOption[];
  onSelectItem?: (accountId: string) => void;
  onAdd?: () => void;
  onClearFilters?: () => void;
  emptyVariant?: "no-items" | "no-match";
  onEditItem?: (item: VaultLoginItem) => void;
  onDeleteItem?: (item: VaultLoginItem) => void;
  onOpenSite?: (item: VaultLoginItem) => void;
  renderDetailFields?: (item: VaultLoginItem) => ReactNode;
  showPasswordGenerator?: boolean;
  onUseGeneratedPassword?: (password: string) => void;
  detailFooterHint?: string;
}

function displayHost(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function VaultLoginDetail({
  item,
  onEdit,
  onDelete,
  onOpenSite,
  renderDetailFields,
  detailFooterHint,
}: {
  item: VaultLoginItem;
  onEdit?: () => void;
  onDelete?: () => void;
  onOpenSite?: () => void;
  renderDetailFields?: (item: VaultLoginItem) => ReactNode;
  detailFooterHint?: string;
}) {
  const host = item.url ? displayHost(item.url) : "";

  return (
    <article>
      <div className="mb-4 flex items-center gap-4">
        <span className="flex size-12 items-center justify-center rounded-kx-lg bg-kx-accent-muted text-[var(--color-brand-primary)]">
          <IconKey className="size-6" />
        </span>
        <div className="min-w-0">
          <h2 className="text-xl font-bold text-kx-text">
            {item.accountName || "Untitled login"}
          </h2>
          {host ? <p className="text-xs text-kx-text-muted">{host}</p> : null}
        </div>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {item.url && onOpenSite ? (
          <Button type="button" variant="secondary" size="sm" onClick={onOpenSite}>
            Open site
          </Button>
        ) : null}
        {onEdit ? (
          <Button type="button" variant="secondary" size="sm" onClick={onEdit}>
            Edit
          </Button>
        ) : null}
        {onDelete ? (
          <Button
            type="button"
            variant="icon"
            size="sm"
            aria-label="Move login to trash"
            className="text-kx-error"
            onClick={onDelete}
          >
            Delete
          </Button>
        ) : null}
      </div>

      <div className="overflow-hidden rounded-kx-lg border border-kx-border">
        {renderDetailFields ? renderDetailFields(item) : null}
        <VaultValue label="Website" value={item.url} empty="Not set" />
      </div>

      {item.description || item.notes ? (
        <section className="mt-4 border-t border-kx-border pt-4">
          <h3 className="text-sm font-semibold text-kx-text">Notes</h3>
          {item.description ? (
            <p className="mt-1 whitespace-pre-wrap text-sm text-kx-text-muted">{item.description}</p>
          ) : null}
          {item.notes ? (
            <p className="mt-1 whitespace-pre-wrap text-sm text-kx-text-muted">{item.notes}</p>
          ) : null}
        </section>
      ) : null}

      <p className="mt-3 text-xs text-kx-text-muted">
        {detailFooterHint ?? "Passwords hide again after 30 seconds."}
      </p>
    </article>
  );
}

export function CredentialsVault({
  items,
  filteredItems,
  selectedItem,
  selectedId,
  listTitle = "All logins",
  listStatus,
  loading = false,
  mobileDetailOpen = false,
  onMobileDetailClose,
  search = "",
  onSearchChange,
  folder = "all",
  onFolderChange,
  folderOptions = [],
  onSelectItem,
  onAdd,
  onClearFilters,
  emptyVariant,
  onEditItem,
  onDeleteItem,
  onOpenSite,
  renderDetailFields,
  showPasswordGenerator = true,
  onUseGeneratedPassword,
  detailFooterHint,
}: CredentialsVaultProps) {
  const list = filteredItems ?? items;
  const active =
    selectedItem ??
    list.find((item) => String(item.accountId) === String(selectedId ?? "")) ??
    list[0] ??
    null;

  const empty =
    emptyVariant ?? (items.length === 0 ? "no-items" : "no-match");

  const status =
    listStatus ?? (loading ? "Loading…" : `${list.length} saved`);

  return (
    <section
      className="@container overflow-hidden rounded-kx-xl border border-kx-border bg-kx-surface-raised text-kx-text"
      aria-label="Saved logins"
    >
      <div className="flex flex-wrap items-center gap-2 border-b border-kx-border p-3">
        <label className="relative min-w-[12rem] flex-1">
          <IconSearch className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-kx-text-subtle" />
          <input
            type="search"
            value={search}
            placeholder="Search by name, username, or website…"
            aria-label="Search logins"
            className="h-10 w-full rounded-kx-md border border-kx-border bg-kx-surface py-2 pl-9 pr-3 text-sm shadow-kx-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kx-ring"
            onChange={(e) => onSearchChange?.(e.target.value)}
          />
        </label>
        {onFolderChange ? (
          <label className="min-w-[10rem]">
            <span className="sr-only">Filter by website</span>
            <select
              value={folder}
              onChange={(e) => onFolderChange(e.target.value)}
              className="h-10 w-full rounded-kx-md border border-kx-border bg-kx-surface px-2 text-sm"
            >
              <option value="all">All websites</option>
              <option value="unfiled">No website</option>
              {folderOptions.map((category) => (
                <option key={category.value} value={`folder:${category.value}`}>
                  {category.label}
                  {category.count != null ? ` (${category.count})` : ""}
                </option>
              ))}
            </select>
          </label>
        ) : null}
        {onAdd ? (
          <Button type="button" leftIcon={<IconPlus />} onClick={onAdd}>
            Add login
          </Button>
        ) : null}
      </div>

      <div
        className={cn(
          "grid min-h-[28rem] md:grid-cols-[minmax(240px,.9fr)_minmax(280px,1.2fr)]",
          mobileDetailOpen && active && "@max-md:block",
        )}
      >
        <div
          className={cn(
            "min-w-0 border-kx-border md:border-r",
            mobileDetailOpen && active && "@max-md:hidden",
          )}
        >
          <div className="flex items-baseline justify-between gap-2 border-b border-kx-border px-4 py-3">
            <h2 className="text-sm font-semibold text-kx-text">{listTitle}</h2>
            <span className="text-xs text-kx-text-muted">{status}</span>
          </div>
          <div aria-busy={loading}>
            {loading ? (
              <PageLoader />
            ) : list.length ? (
              <ul className="max-h-[650px] list-none overflow-y-auto p-1" aria-label="Logins">
                {list.map((item) => {
                  const isActive = String(item.accountId) === String(active?.accountId);
                  return (
                    <li key={String(item.accountId)}>
                      <button
                        type="button"
                        className={cn(
                          "flex w-full items-center gap-3 rounded-kx-md px-3 py-2.5 text-left transition",
                          isActive
                            ? "border border-kx-border bg-kx-accent-muted text-[var(--color-brand-primary)]"
                            : "border border-transparent hover:bg-kx-accent-muted/60",
                        )}
                        aria-pressed={isActive}
                        onClick={() => onSelectItem?.(String(item.accountId))}
                      >
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-kx-lg bg-kx-accent-muted text-[var(--color-brand-primary)]">
                          <IconKey />
                        </span>
                        <span className="grid min-w-0 gap-0.5">
                          <strong className="truncate text-sm">
                            {item.accountName || "Untitled login"}
                          </strong>
                          <small className="truncate text-xs text-kx-text-muted">
                            {item.loginId || item.username || "No username"}
                          </small>
                          {item.clientName ? (
                            <span className="truncate text-xs text-kx-text-subtle">
                              {item.clientName}
                            </span>
                          ) : null}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <VaultEmptyState
                empty={empty}
                onClearFilters={onClearFilters}
                hasItems={items.length > 0}
              />
            )}
          </div>
        </div>

        <div className={cn("min-w-0 p-4", !mobileDetailOpen && "@max-md:hidden md:block")}>
          {onMobileDetailClose ? (
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="mb-4 md:hidden"
              leftIcon={<IconX />}
              onClick={onMobileDetailClose}
            >
              Back
            </Button>
          ) : null}
          {!loading && active ? (
            <VaultLoginDetail
              key={String(active.accountId)}
              item={active}
              onEdit={onEditItem ? () => onEditItem(active) : undefined}
              onDelete={onDeleteItem ? () => onDeleteItem(active) : undefined}
              onOpenSite={onOpenSite ? () => onOpenSite(active) : undefined}
              renderDetailFields={renderDetailFields}
              detailFooterHint={detailFooterHint}
            />
          ) : !loading ? (
            <div className="flex flex-col items-center justify-center gap-2 py-16 text-center text-sm text-kx-text-muted">
              <IconKey className="size-8 opacity-60" />
              <h3 className="font-semibold text-kx-text">Pick a login</h3>
              <p>Choose one on the left to see the username, password, and website.</p>
            </div>
          ) : null}
          {showPasswordGenerator ? (
            <PasswordGenerator onUse={onUseGeneratedPassword} />
          ) : null}
        </div>
      </div>
    </section>
  );
}

function VaultEmptyState({
  empty,
  onClearFilters,
  hasItems,
}: {
  empty: "no-items" | "no-match";
  onClearFilters?: () => void;
  hasItems: boolean;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 px-4 py-16 text-center text-sm text-kx-text-muted">
      <IconKey className="size-7 opacity-60" />
      <h3 className="font-semibold text-kx-text">
        {empty === "no-match" ? "Nothing matched" : "No logins yet"}
      </h3>
      <p>
        {empty === "no-match"
          ? "Try a different search or website filter."
          : "Add a login to save a username and password here."}
      </p>
      {empty === "no-match" && hasItems && onClearFilters ? (
        <Button type="button" variant="secondary" size="sm" onClick={onClearFilters}>
          Clear filters
        </Button>
      ) : null}
    </div>
  );
}