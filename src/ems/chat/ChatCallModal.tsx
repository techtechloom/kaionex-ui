import type { ReactNode } from "react";
import { Button } from "../../components/Button";
import { TextInput } from "../../components/FormInputs";
import { IconChevronRight, IconPhone, IconVideo, IconX } from "../icons";
import type { CallVideoProvider } from "./types";

export interface ChatCallModalProps {
  open: boolean;
  onClose: () => void;
  mode?: "video" | "audio";
  title: string;
  subtitle?: string;
  phone?: string;
  telHref?: string;
  videoProviders?: CallVideoProvider[];
  recentLinks?: string[];
  customUrl?: string;
  onCustomUrlChange?: (value: string) => void;
  copied?: boolean;
  sharing?: boolean;
  shareError?: string;
  onOpenLink?: (url: string) => void;
  onCopyLink?: (url: string) => void;
  onShareInChat?: (url: string) => void;
  audioEmptyTitle?: string;
  audioEmptyBody?: string;
  showVideoSection?: boolean;
  renderLinkRowActions?: (url: string) => ReactNode;
}

function DefaultProviderIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden>
      <rect x="4" y="6" width="16" height="12" rx="2" fill="currentColor" opacity="0.2" />
      <path d="M9 10h6M9 14h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function LinkRow({
  url,
  label,
  onOpenLink,
  onCopyLink,
  onShareInChat,
  sharing,
  renderLinkRowActions,
}: {
  url: string;
  label?: string;
  onOpenLink?: (url: string) => void;
  onCopyLink?: (url: string) => void;
  onShareInChat?: (url: string) => void;
  sharing?: boolean;
  renderLinkRowActions?: (url: string) => ReactNode;
}) {
  if (renderLinkRowActions) {
    return (
      <div className="flex items-center gap-2 rounded-kx-lg border border-kx-border bg-kx-surface p-2">
        <LinkText url={url} label={label} />
        <div className="flex shrink-0 flex-wrap gap-1">{renderLinkRowActions(url)}</div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 rounded-kx-lg border border-kx-border bg-kx-surface p-2">
      <LinkText url={url} label={label} />
      {onOpenLink ? (
        <Button type="button" variant="secondary" size="sm" onClick={() => onOpenLink(url)}>
          Open
        </Button>
      ) : null}
      {onCopyLink ? (
        <Button type="button" variant="secondary" size="sm" onClick={() => onCopyLink(url)}>
          Copy
        </Button>
      ) : null}
      {onShareInChat ? (
        <Button
          type="button"
          size="sm"
          loading={sharing}
          onClick={() => onShareInChat(url)}
        >
          Share
        </Button>
      ) : null}
    </div>
  );
}

function LinkText({ url, label }: { url: string; label?: string }) {
  return (
    <div className="min-w-0 flex-1">
      {label ? (
        <p className="text-[10px] font-semibold uppercase tracking-wide text-[var(--color-brand-primary)]">
          {label}
        </p>
      ) : null}
      <p className="truncate text-xs text-kx-text">{url}</p>
    </div>
  );
}

export function ChatCallModal({
  open,
  onClose,
  mode = "video",
  title,
  subtitle,
  phone = "",
  telHref,
  videoProviders = [],
  recentLinks = [],
  customUrl = "",
  onCustomUrlChange,
  copied = false,
  sharing = false,
  shareError,
  onOpenLink,
  onCopyLink,
  onShareInChat,
  audioEmptyTitle = "No phone number on file",
  audioEmptyBody,
  showVideoSection,
  renderLinkRowActions,
}: ChatCallModalProps) {
  if (!open) return null;

  const isAudioMode = mode === "audio";
  const modalTitle = isAudioMode ? "Audio call" : "Video call";
  const tel = telHref ?? (phone ? `tel:${phone.replace(/\s/g, "")}` : "");
  const showVideo =
    showVideoSection ?? (!isAudioMode || !tel);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-kx-overlay p-4 backdrop-blur-sm sm:items-center">
      <button type="button" className="absolute inset-0 cursor-default" aria-label="Close" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="chat-call-modal-title"
        className="relative max-h-[min(90dvh,42rem)] w-full max-w-md space-y-4 overflow-y-auto rounded-kx-xl border border-kx-border bg-kx-surface-raised p-5 shadow-kx-lg"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 id="chat-call-modal-title" className="text-lg font-semibold text-kx-text">
              {modalTitle}
            </h3>
            <p className="mt-0.5 truncate text-sm font-medium text-kx-text">{title}</p>
            {subtitle ? <p className="truncate text-xs text-kx-text-muted">{subtitle}</p> : null}
          </div>
          <Button type="button" variant="ghost" size="sm" aria-label="Close" onClick={onClose}>
            <IconX />
          </Button>
        </div>

        <section>
          <div className="mb-2 flex items-center gap-2">
            <IconPhone className="size-3.5 text-[var(--color-brand-primary)]" />
            <p className="text-[10px] font-semibold uppercase tracking-wide text-[var(--color-brand-primary)]">
              Audio call
            </p>
          </div>
          {tel ? (
            <div className="rounded-kx-lg border border-[var(--color-brand-primary)]/25 bg-kx-accent-muted p-3">
              <div className="flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-kx-lg bg-kx-surface text-[var(--color-brand-primary)]">
                  <IconPhone className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-kx-text">Call {title}</p>
                  <p className="mt-0.5 text-sm font-medium text-kx-text">{phone}</p>
                  <p className="mt-1 text-xs text-kx-text-muted">Opens your phone or dialler app</p>
                </div>
              </div>
              <a
                href={tel}
                className="mt-3 inline-flex h-10 w-full items-center justify-center gap-2 rounded-kx-md bg-[var(--color-brand-primary)] px-4 text-sm font-medium text-white shadow-kx-sm hover:bg-[var(--color-brand-primary-hover)]"
              >
                <IconPhone className="size-4" />
                Call now
              </a>
            </div>
          ) : (
            <div className="rounded-kx-lg border border-dashed border-kx-border bg-kx-surface px-4 py-4 text-center">
              <span className="mx-auto mb-2 flex size-11 items-center justify-center rounded-full bg-kx-surface-raised text-kx-text-muted">
                <IconPhone className="size-5" />
              </span>
              <p className="text-sm font-semibold text-kx-text">{audioEmptyTitle}</p>
              {audioEmptyBody ? (
                <p className="mt-1 text-xs leading-relaxed text-kx-text-muted">{audioEmptyBody}</p>
              ) : null}
            </div>
          )}
        </section>

        {showVideo ? (
          <section>
            <div className="mb-2 flex items-center gap-2">
              <IconVideo className="size-3.5 text-[var(--color-brand-primary)]" />
              <p className="text-[10px] font-semibold uppercase tracking-wide text-[var(--color-brand-primary)]">
                Video call
              </p>
            </div>
            <div className="space-y-2">
              {videoProviders.map((provider) => (
                <button
                  key={provider.id}
                  type="button"
                  onClick={() => onOpenLink?.(provider.url)}
                  className="flex w-full items-center gap-3 rounded-kx-lg border border-kx-border bg-kx-surface-raised px-3 py-2.5 text-left transition hover:border-[var(--color-brand-primary)]/50 hover:bg-kx-accent-muted"
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-kx-md bg-kx-accent-muted text-[var(--color-brand-primary)]">
                    {provider.iconSlot ?? <DefaultProviderIcon />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-kx-text">{provider.label}</span>
                    <span className="block text-xs text-kx-text-muted">{provider.description}</span>
                  </span>
                  <IconChevronRight className="size-4 shrink-0 text-kx-text-subtle" />
                </button>
              ))}
            </div>

            {recentLinks.length ? (
              <div className="mt-4">
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-wide text-kx-text-subtle">
                  Links in this chat
                </p>
                <div className="space-y-2">
                  {recentLinks.map((url) => (
                    <LinkRow
                      key={url}
                      url={url}
                      onOpenLink={onOpenLink}
                      onCopyLink={onCopyLink}
                      onShareInChat={onShareInChat}
                      sharing={sharing}
                      renderLinkRowActions={renderLinkRowActions}
                    />
                  ))}
                </div>
              </div>
            ) : null}

            <div className="mt-4">
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-wide text-kx-text-subtle">
                Custom meeting link
              </p>
              <TextInput
                type="url"
                value={customUrl}
                onChange={(e) => onCustomUrlChange?.(e.target.value)}
                placeholder="https://teams.microsoft.com/… or Zoom / Meet link"
              />
              <div className="mt-2 flex flex-wrap gap-2">
                <Button
                  type="button"
                  size="sm"
                  disabled={!customUrl.trim()}
                  onClick={() => onOpenLink?.(customUrl.trim())}
                >
                  Open link
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  disabled={!customUrl.trim()}
                  onClick={() => onCopyLink?.(customUrl.trim())}
                >
                  {copied ? "Copied" : "Copy"}
                </Button>
                {onShareInChat ? (
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    disabled={!customUrl.trim()}
                    loading={sharing}
                    onClick={() => onShareInChat(customUrl.trim())}
                  >
                    Share in chat
                  </Button>
                ) : null}
              </div>
            </div>
          </section>
        ) : null}

        {shareError ? <p className="text-sm text-kx-error">{shareError}</p> : null}

        <p className="text-[11px] text-kx-text-subtle">
          {isAudioMode
            ? "Uses the phone number from their HR profile."
            : "Paste a Teams, Zoom, or Meet link to share."}
        </p>
      </div>
    </div>
  );
}