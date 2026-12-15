import type { ReactNode } from "react";
import { Button } from "../../components/Button";
import { cn } from "../../utils/cn";
import { StepIndicator } from "./StepIndicator";

export interface CreateChatModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  step: number;
  children: ReactNode;
  contextSubtitle?: string;
  error?: string;
  onRetry?: () => void;
  onCancel?: () => void;
  onBack?: () => void;
  onNext?: () => void;
  onCreate?: () => void;
  showBack?: boolean;
  showNext?: boolean;
  showCreate?: boolean;
  nextDisabled?: boolean;
  createDisabled?: boolean;
  submitting?: boolean;
  createLabel?: string;
  footerHint?: string;
}

export function CreateChatModal({
  open,
  onClose,
  title,
  step,
  children,
  contextSubtitle,
  error,
  onRetry,
  onCancel,
  onBack,
  onNext,
  onCreate,
  showBack = step > 1,
  showNext = step < 3,
  showCreate = step >= 3,
  nextDisabled = false,
  createDisabled = false,
  submitting = false,
  createLabel = "Create",
  footerHint,
}: CreateChatModalProps) {
  if (!open) return null;

  const handleCancel = onCancel ?? onClose;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-kx-overlay p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) handleCancel();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-chat-modal-title"
        className={cn(
          "flex h-[min(80vh,100dvh)] w-full max-w-lg flex-col overflow-hidden border border-kx-border bg-kx-surface-raised shadow-kx-lg",
          "rounded-t-kx-xl sm:h-auto sm:max-h-[80vh] sm:min-h-[32rem] sm:rounded-kx-xl",
          "pb-[env(safe-area-inset-bottom)] pt-[env(safe-area-inset-top)] sm:pb-0 sm:pt-0",
        )}
      >
        <header className="shrink-0 space-y-3 border-b border-kx-border px-4 py-3.5 sm:px-5">
          <div className="flex items-center justify-between gap-2">
            <h3 id="create-chat-modal-title" className="text-base font-semibold text-kx-text">
              {title}
            </h3>
            <Button type="button" variant="ghost" size="sm" aria-label="Close" onClick={handleCancel}>
              ×
            </Button>
          </div>
          {contextSubtitle ? (
            <p className="truncate text-xs font-medium text-[var(--color-brand-primary)]">
              {contextSubtitle}
            </p>
          ) : null}
          <StepIndicator step={step} />
        </header>

        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-4 py-4 sm:px-5">
          {children}
          {error ? (
            <div
              role="alert"
              className="mt-4 rounded-kx-lg border border-kx-error/30 bg-kx-error-muted px-3 py-2 text-sm text-kx-error"
            >
              <p>{error}</p>
              {onRetry ? (
                <Button type="button" variant="link" size="sm" className="mt-2" onClick={onRetry}>
                  Retry
                </Button>
              ) : null}
            </div>
          ) : null}
        </div>

        <footer className="shrink-0 border-t border-kx-border bg-kx-surface px-4 py-3 sm:px-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Button type="button" variant="secondary" onClick={handleCancel}>
              Cancel
            </Button>
            <div className="flex min-w-0 flex-1 flex-col items-end gap-1 sm:flex-row sm:items-center sm:justify-end sm:gap-2">
              {footerHint ? (
                <p className="text-[11px] text-kx-text-muted" aria-live="polite">
                  {footerHint}
                </p>
              ) : null}
              <div className="flex items-center gap-2">
                {showBack && onBack ? (
                  <Button type="button" variant="secondary" onClick={onBack} disabled={submitting}>
                    Back
                  </Button>
                ) : null}
                {showNext && onNext ? (
                  <Button type="button" onClick={onNext} disabled={nextDisabled}>
                    Next
                  </Button>
                ) : null}
                {showCreate && onCreate ? (
                  <Button
                    type="button"
                    onClick={onCreate}
                    loading={submitting}
                    disabled={createDisabled}
                  >
                    {createLabel}
                  </Button>
                ) : null}
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}