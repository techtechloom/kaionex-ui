import { useEffect, useMemo, useRef } from "react";
import { Avatar } from "../../../components/Avatar";
import { Button } from "../../../components/Button";
import { StatusChip } from "../../../components/StatusChip";
import { cn } from "../../../utils/cn";
import { IconBell, IconX } from "../../banners/EmsIcons";
import { PageLoading } from "../PageLoading";
import {
  defaultNotificationLabels,
  formatNotificationTimeAgo,
  isAlertNotification,
  notificationRowVisual,
  type NotificationDrawerLabels,
  type NotificationItem,
  type NotificationTabId,
} from "./notificationTypes";

const toneWrap: Record<string, string> = {
  alert: "bg-kx-warning-muted text-kx-warning",
  success: "bg-kx-success-muted text-kx-success",
  chat: "bg-kx-info-muted text-kx-info",
  announcement: "bg-kx-accent-muted text-[var(--color-brand-primary)]",
  task: "bg-violet-500/15 text-violet-600",
  leave: "bg-kx-warning-muted text-kx-warning",
  default: "bg-kx-surface text-kx-text-muted",
};

export interface NotificationDrawerProps {
  open: boolean;
  onClose: () => void;
  items?: NotificationItem[];
  loading?: boolean;
  error?: string;
  tab?: NotificationTabId;
  onTabChange?: (tab: NotificationTabId) => void;
  onMarkAllRead?: () => void;
  markAllReadBusy?: boolean;
  onItemOpen?: (item: NotificationItem) => void;
  onMarkItemRead?: (item: NotificationItem) => void;
  onAction?: (item: NotificationItem, actionId: string) => void;
  busyItemIds?: Record<string, string>;
  labels?: NotificationDrawerLabels;
  className?: string;
}

export function NotificationDrawer({
  open,
  onClose,
  items = [],
  loading = false,
  error,
  tab = "unread",
  onTabChange,
  onMarkAllRead,
  markAllReadBusy = false,
  onItemOpen,
  onMarkItemRead,
  onAction,
  busyItemIds = {},
  labels: labelsProp,
  className,
}: NotificationDrawerProps) {
  const labels = { ...defaultNotificationLabels, ...labelsProp };
  const closeRef = useRef<HTMLButtonElement>(null);
  const unreadItems = useMemo(() => items.filter((i) => i.unread), [items]);
  const readItems = useMemo(() => items.filter((i) => !i.unread), [items]);
  const alertItems = useMemo(
    () => items.filter(isAlertNotification),
    [items],
  );

  const visible = useMemo(() => {
    if (tab === "unread") return unreadItems;
    if (tab === "read") return readItems;
    if (tab === "alerts") return alertItems;
    return items;
  }, [tab, unreadItems, readItems, alertItems, items]);

  const tabs: { id: NotificationTabId; label: string; count: number; badge: string }[] =
    [
      { id: "unread", label: "Unread", count: unreadItems.length, badge: "brand" },
      { id: "read", label: "Read", count: readItems.length, badge: "muted" },
      { id: "alerts", label: "Alerts", count: alertItems.length, badge: "warning" },
    ];

  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => closeRef.current?.focus(), 50);
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      }
    }
    document.addEventListener("keydown", onKey, true);
    return () => {
      document.body.style.overflow = prev;
      window.clearTimeout(t);
      document.removeEventListener("keydown", onKey, true);
    };
  }, [open, onClose]);

  if (!open) return null;

  const emptyMessage =
    tab === "unread"
      ? labels.emptyUnread
      : tab === "read"
        ? labels.emptyRead
        : tab === "alerts"
          ? labels.emptyAlerts
          : labels.emptyAll;

  return (
    <div
      className={cn(
        "fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-6",
        className,
      )}
      role="presentation"
    >
      <button
        type="button"
        className="absolute inset-0 bg-kx-overlay backdrop-blur-[2px]"
        aria-label="Close notifications"
        onClick={onClose}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="ems-notif-drawer-title"
        className="relative flex max-h-[min(36rem,calc(100dvh-2rem))] w-full max-w-[26rem] flex-col overflow-hidden rounded-2xl border border-kx-border bg-kx-surface-raised text-kx-text shadow-kx-lg"
      >
        <header className="flex shrink-0 items-center gap-2.5 border-b border-kx-border px-4 py-3.5">
          <IconBell className="size-5 text-[var(--color-brand-primary)]" />
          <h2
            id="ems-notif-drawer-title"
            className="text-[15px] font-semibold tracking-tight"
          >
            {labels.title}
          </h2>
          {unreadItems.length > 0 ? (
            <StatusChip
              tone="success"
              label={unreadItems.length > 99 ? "99+" : String(unreadItems.length)}
              dot={false}
            />
          ) : null}
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="ml-auto inline-flex size-8 items-center justify-center rounded-full text-kx-text-muted transition hover:bg-kx-accent-muted hover:text-[var(--color-brand-primary)]"
            aria-label="Close notifications"
          >
            <IconX className="size-4" />
          </button>
        </header>

        <div
          className="flex shrink-0 border-b border-kx-border px-2"
          role="tablist"
          aria-label="Notification filters"
        >
          {tabs.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onTabChange?.(t.id)}
                className={cn(
                  "relative flex flex-1 items-center justify-center gap-1.5 px-2 py-3 text-[13px] font-semibold transition",
                  active
                    ? "text-[var(--color-brand-primary)]"
                    : "text-kx-text-muted hover:text-kx-text",
                )}
              >
                {t.label}
                <span
                  className={cn(
                    "inline-flex min-w-[1.15rem] items-center justify-center rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none",
                    t.badge === "brand"
                      ? "bg-[var(--color-brand-primary)] text-white"
                      : t.badge === "warning"
                        ? "bg-kx-warning text-[var(--color-charcoal)]"
                        : "bg-kx-surface text-kx-text-muted",
                  )}
                >
                  {t.count}
                </span>
                {active ? (
                  <span className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-[var(--color-brand-primary)]" />
                ) : null}
              </button>
            );
          })}
        </div>

        <div className="flex shrink-0 items-center justify-end gap-4 px-4 py-2.5">
          <Button
            variant="link"
            size="sm"
            onClick={onMarkAllRead}
            disabled={markAllReadBusy || unreadItems.length === 0}
            loading={markAllReadBusy}
          >
            {labels.markAllRead}
          </Button>
        </div>

        {error ? (
          <p className="mx-4 mb-2 rounded-kx-lg bg-kx-error-muted px-3 py-2 text-xs text-kx-error">
            {error}
          </p>
        ) : null}

        <div className="min-h-0 flex-1 overflow-y-auto">
          {loading && items.length === 0 ? (
            <PageLoading />
          ) : visible.length === 0 ? (
            <p className="px-4 py-10 text-center text-sm text-kx-text-muted">
              {emptyMessage}
            </p>
          ) : (
            <ul>
              {visible.map((item) => {
                const visual = notificationRowVisual(item);
                const highlight = item.unread && isAlertNotification(item);
                const itemBusy = busyItemIds[item.id] || "";
                const letter =
                  visual.kind === "letter"
                    ? visual.letter || "N"
                    : (item.title || "N").charAt(0);
                return (
                  <li
                    key={item.id}
                    className={cn(
                      "border-b border-kx-border",
                      highlight
                        ? "bg-kx-warning-muted/50"
                        : item.unread
                          ? "bg-kx-accent-muted/40"
                          : "",
                    )}
                  >
                    <div className="flex items-start gap-3 px-4 py-3.5">
                      {visual.kind === "letter" ? (
                        <Avatar
                          size="sm"
                          name={letter}
                          className="shrink-0"
                        />
                      ) : (
                        <span
                          className={cn(
                            "inline-flex size-9 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                            toneWrap[visual.tone || "default"],
                          )}
                          aria-hidden
                        >
                          {letter.toUpperCase()}
                        </span>
                      )}
                      <div className="min-w-0 flex-1">
                        <button
                          type="button"
                          className="w-full text-left"
                          onClick={() => onItemOpen?.(item)}
                        >
                          <p className="text-sm font-semibold text-kx-text">
                            {item.title}
                          </p>
                          {item.body ? (
                            <p className="mt-0.5 line-clamp-2 text-xs text-kx-text-muted">
                              {item.body}
                            </p>
                          ) : null}
                          <p className="mt-1 text-[11px] text-kx-text-subtle">
                            {formatNotificationTimeAgo(item.createdAt)}
                          </p>
                        </button>
                        {item.actions && item.actions.length > 0 ? (
                          <div className="mt-2 flex flex-wrap gap-2">
                            {item.actions.map((action) => (
                              <Button
                                key={action.id}
                                size="sm"
                                variant={
                                  action.variant === "reject"
                                    ? "outline"
                                    : action.variant === "approve"
                                      ? "primary"
                                      : "secondary"
                                }
                                disabled={Boolean(itemBusy)}
                                loading={itemBusy === action.id}
                                onClick={() => onAction?.(item, action.id)}
                              >
                                {action.label}
                              </Button>
                            ))}
                          </div>
                        ) : null}
                        {item.unread && onMarkItemRead ? (
                          <button
                            type="button"
                            className="mt-2 text-[11px] font-semibold text-[var(--color-brand-primary)] hover:underline"
                            onClick={() => onMarkItemRead(item)}
                          >
                            Mark read
                          </button>
                        ) : null}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
}