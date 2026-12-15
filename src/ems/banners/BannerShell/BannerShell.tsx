import {
  useEffect,
  useId,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { Button } from "../../../components/Button";
import { cn } from "../../../utils/cn";
import { EmsMascotSvg } from "../EmsMascot";
import { IconCalendarRange, IconChevronDown, IconSearch } from "../EmsIcons";
import type {
  BannerChip as BannerChipData,
  BannerRangeOption,
  BannerSortOption,
} from "../types";

const shellClass =
  "rounded-kx-xl border border-kx-border bg-kx-surface-raised shadow-kx-sm";

export interface MinimalBannerShellProps
  extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  ariaLabel: string;
  greeting?: ReactNode;
  chips?: BannerChipData[];
  chipsAriaLabel?: string;
  summary?: ReactNode;
  actions?: ReactNode;
  tabsNav?: ReactNode;
}

export function MinimalBannerShell({
  ariaLabel,
  greeting,
  chips = [],
  chipsAriaLabel = "Summary",
  summary,
  actions,
  tabsNav,
  className,
  ...rest
}: MinimalBannerShellProps) {
  return (
    <section
      className={cn(shellClass, "px-4 py-3 sm:px-5", className)}
      aria-label={ariaLabel}
      {...rest}
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between">
        {greeting ? (
          <p className="text-base font-semibold text-kx-text">{greeting}</p>
        ) : null}

        {summary}

        {chips.length > 0 ? (
          <div
            className="flex flex-wrap items-center gap-2"
            aria-label={chipsAriaLabel}
          >
            {chips.map((chip) => (
              <BannerChipView key={String(chip.label)} chip={chip} />
            ))}
          </div>
        ) : null}

        {actions || tabsNav ? (
          <div className="flex flex-wrap items-center gap-2 lg:ml-auto">
            {tabsNav ? (
              <div className="flex flex-wrap items-center gap-1">{tabsNav}</div>
            ) : null}
            {actions}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export interface RecordsStyleBannerProps
  extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  ariaLabel: string;
  title: ReactNode;
  meta?: ReactNode;
  showMascot?: boolean;
  chips?: BannerChipData[];
  chipsAriaLabel?: string;
  tools?: ReactNode;
  actions?: ReactNode;
}

export function RecordsStyleBanner({
  ariaLabel,
  title,
  meta,
  showMascot = true,
  chips = [],
  chipsAriaLabel = "Summary",
  tools,
  actions,
  className,
  ...rest
}: RecordsStyleBannerProps) {
  return (
    <section
      className={cn(shellClass, "px-4 py-3 sm:px-5", className)}
      aria-label={ariaLabel}
      {...rest}
    >
      <div className="flex flex-col gap-4 xl:flex-row xl:flex-wrap xl:items-center xl:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          {showMascot ? (
            <div className="relative size-12 shrink-0 rounded-kx-lg border border-[var(--color-brand-primary)]/30 bg-kx-accent-muted p-1.5">
              <span
                className="pointer-events-none absolute inset-0 rounded-kx-lg bg-[var(--color-brand-primary)]/10 blur-sm"
                aria-hidden
              />
              <EmsMascotSvg className="relative size-full" />
            </div>
          ) : null}
          <div className="min-w-0">
            <p className="text-base font-semibold text-kx-text">{title}</p>
            {meta ? (
              <p className="text-xs text-kx-text-muted">{meta}</p>
            ) : null}
          </div>
        </div>

        {chips.length > 0 ? (
          <div
            className="flex flex-wrap items-center gap-2 xl:mx-auto"
            aria-label={chipsAriaLabel}
          >
            {chips.map((chip) => (
              <BannerChipView key={String(chip.label)} chip={chip} />
            ))}
          </div>
        ) : null}

        {tools ? (
          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center xl:flex-1 xl:justify-center">
            {tools}
          </div>
        ) : null}

        {actions ? (
          <div className="flex flex-wrap items-center gap-2 xl:ml-auto">
            {actions}
          </div>
        ) : null}
      </div>
    </section>
  );
}

function BannerChipView({ chip }: { chip: BannerChipData }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-kx-border bg-kx-surface px-3 py-1 text-xs text-kx-text-muted">
      {chip.label}{" "}
      <strong className="font-semibold text-kx-text">{chip.value}</strong>
    </span>
  );
}

export function BannerStatChip({
  value,
  label,
}: {
  value: ReactNode;
  label: ReactNode;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-kx-border bg-kx-surface px-3 py-1 text-xs text-kx-text-muted">
      <strong className="font-semibold text-kx-text">{value}</strong>
      <span>{label}</span>
    </span>
  );
}

export function BannerChipRow({
  children,
  ariaLabel,
}: {
  children: ReactNode;
  ariaLabel?: string;
}) {
  return (
    <div
      className="flex flex-wrap items-center gap-2"
      aria-label={ariaLabel}
    >
      {children}
    </div>
  );
}

export interface BannerSearchFieldProps {
  value?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  ariaLabel?: string;
  className?: string;
}

export function BannerSearchField({
  value = "",
  onValueChange,
  placeholder = "Search…",
  ariaLabel = "Search",
  className,
}: BannerSearchFieldProps) {
  return (
    <label
      className={cn(
        "flex min-w-[12rem] flex-1 items-center gap-2 rounded-kx-lg border border-kx-border bg-kx-surface px-3 py-2 text-sm sm:max-w-xs",
        className,
      )}
    >
      <IconSearch className="size-4 text-kx-text-subtle" />
      <input
        type="search"
        value={value}
        onChange={(e) => onValueChange?.(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="min-w-0 flex-1 bg-transparent text-kx-text outline-none placeholder:text-kx-text-subtle"
      />
    </label>
  );
}

export interface BannerDateFieldProps {
  label?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  ariaLabel?: string;
  showIcon?: boolean;
}

export function BannerDateField({
  label,
  value = "",
  onValueChange,
  ariaLabel,
  showIcon = false,
}: BannerDateFieldProps) {
  return (
    <label className="flex items-center gap-2 rounded-kx-lg border border-kx-border bg-kx-surface px-3 py-2 text-xs text-kx-text-muted">
      {showIcon ? (
        <IconCalendarRange className="size-4 text-kx-text-subtle" aria-hidden />
      ) : null}
      {label ? <span className="font-medium">{label}</span> : null}
      <input
        type="date"
        value={value}
        onChange={(e) => onValueChange?.(e.target.value)}
        aria-label={ariaLabel || label || "Date"}
        className="bg-transparent text-sm text-kx-text outline-none"
      />
    </label>
  );
}

export interface BannerRangeToggleProps {
  rangeId?: string;
  rangeOptions?: BannerRangeOption[];
  onRangeChange?: (id: string) => void;
}

export function BannerRangeToggle({
  rangeId,
  rangeOptions = [],
  onRangeChange,
}: BannerRangeToggleProps) {
  if (!rangeOptions.length) return null;
  return (
    <div
      className="flex flex-wrap gap-1 rounded-kx-lg border border-kx-border bg-kx-surface p-1"
      role="group"
      aria-label="Date range"
    >
      {rangeOptions.map((r) => {
        const active = rangeId === r.id;
        return (
          <button
            key={r.id}
            type="button"
            className={cn(
              "rounded-md px-3 py-1.5 text-xs font-semibold transition",
              active
                ? "bg-[var(--color-brand-primary)] text-white"
                : "text-kx-text-muted hover:bg-kx-surface-raised hover:text-kx-text",
            )}
            onClick={() => onRangeChange?.(r.id)}
          >
            {r.simpleLabel || r.label}
          </button>
        );
      })}
    </div>
  );
}

export interface BannerSortDropdownProps {
  value?: string;
  options?: BannerSortOption[];
  onChange?: (value: string) => void;
}

export function BannerSortDropdown({
  value,
  options = [],
  onChange,
}: BannerSortDropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const listId = useId();
  const current = options.find((o) => o.value === value) || options[0];
  const label = String(current?.label || "newest").replace(/^Sort:\s*/i, "");

  useEffect(() => {
    if (!open) return undefined;
    function onDoc(e: MouseEvent) {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!options.length) return null;

  return (
    <div className="relative" ref={ref}>
      <span className="mr-2 text-xs font-medium text-kx-text-muted">Sort</span>
      <button
        type="button"
        className="inline-flex items-center gap-1 rounded-kx-lg border border-kx-border bg-kx-surface px-3 py-2 text-xs font-semibold text-kx-text"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={listId}
        onClick={() => setOpen((v) => !v)}
      >
        <span>{label}</span>
        <IconChevronDown
          className={cn("size-3.5 transition", open && "rotate-180")}
        />
      </button>
      {open ? (
        <ul
          id={listId}
          className="absolute right-0 z-20 mt-1 min-w-[10rem] rounded-kx-lg border border-kx-border bg-kx-surface-raised py-1 shadow-kx-md"
          role="listbox"
          aria-label="Sort options"
        >
          {options.map((o) => {
            const optionLabel = String(o.label).replace(/^Sort:\s*/i, "");
            const selected = o.value === value;
            return (
              <li key={o.value}>
                <button
                  type="button"
                  role="option"
                  aria-selected={selected}
                  className={cn(
                    "w-full px-3 py-2 text-left text-xs",
                    selected
                      ? "bg-kx-accent-muted font-semibold text-[var(--color-brand-primary)]"
                      : "text-kx-text hover:bg-kx-surface",
                  )}
                  onClick={() => {
                    onChange?.(o.value);
                    setOpen(false);
                  }}
                >
                  {optionLabel}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}

export function BannerPrimaryCta({
  children,
  onClick,
  disabled,
  loading,
  className,
}: {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
}) {
  return (
    <Button
      variant="primary"
      size="sm"
      onClick={onClick}
      disabled={disabled}
      loading={loading}
      className={className}
    >
      {children}
    </Button>
  );
}

export function BannerGhostCta({
  children,
  onClick,
  disabled,
  loading,
}: {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
}) {
  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={onClick}
      disabled={disabled}
      loading={loading}
    >
      {children}
    </Button>
  );
}

export function BannerSecondaryAction({
  children,
  onClick,
  disabled,
}: {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}) {
  return (
    <Button variant="outline" size="sm" onClick={onClick} disabled={disabled}>
      {children}
    </Button>
  );
}