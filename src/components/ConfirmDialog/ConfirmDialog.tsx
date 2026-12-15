import {
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Button } from "../Button";
import { PasswordInput } from "../FormInputs/PasswordInput";
import { Spinner } from "../Spinner";
import { cn } from "../../utils/cn";

export interface ConfirmDialogProps {
  open: boolean;
  title: ReactNode;
  message?: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm?: (payload?: string) => void;
  onCancel?: () => void;
  danger?: boolean;
  requirePassword?: boolean;
  passwordLabel?: string;
  passwordHint?: string;
  requireReason?: boolean;
  reasonLabel?: string;
  reasonHint?: string;
  reasonPlaceholder?: string;
  verifying?: boolean;
  error?: string;
}

/**
 * Accessible confirmation dialog ported from EMS ConfirmModal.
 * Supports danger tone, optional password / reason gates, and busy state.
 */
export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  onConfirm,
  onCancel,
  danger = false,
  requirePassword = false,
  passwordLabel = "Your password",
  passwordHint = "Type your account password to confirm.",
  requireReason = false,
  reasonLabel = "Reason",
  reasonHint = "Explain why this action is needed.",
  reasonPlaceholder = "Enter a reason…",
  verifying = false,
  error = "",
}: ConfirmDialogProps) {
  const titleId = useId();
  const confirmRef = useRef<HTMLButtonElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const reasonRef = useRef<HTMLTextAreaElement>(null);
  const [password, setPassword] = useState("");
  const [reason, setReason] = useState("");

  useEffect(() => {
    if (!open) {
      setPassword("");
      setReason("");
      return;
    }
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => {
      if (requirePassword) passwordRef.current?.focus();
      else if (requireReason) reasonRef.current?.focus();
      else confirmRef.current?.focus();
    }, 50);
    return () => {
      document.body.style.overflow = prev;
      window.clearTimeout(t);
    };
  }, [open, requirePassword, requireReason]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && onCancel && !verifying) {
        e.preventDefault();
        onCancel();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onCancel, verifying]);

  if (!open) return null;

  const canConfirm =
    !verifying &&
    (!requirePassword || password.length > 0) &&
    (!requireReason || reason.trim().length >= 3);

  const handleConfirm = () => {
    if (!canConfirm) return;
    if (requirePassword) onConfirm?.(password);
    else if (requireReason) onConfirm?.(reason.trim());
    else onConfirm?.();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-6"
      role="presentation"
    >
      <button
        type="button"
        className="absolute inset-0 bg-kx-overlay"
        aria-label="Close dialog"
        onClick={verifying ? undefined : onCancel}
        disabled={verifying}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative z-10 w-full max-w-md max-h-[min(96dvh,calc(100dvh-0.5rem))] overflow-y-auto rounded-t-2xl border border-kx-border bg-kx-surface-raised shadow-kx-lg sm:rounded-2xl"
      >
        <div className="p-5 pb-2 sm:p-6 sm:pb-2">
          {danger ? (
            <div className="mb-3 flex size-11 items-center justify-center rounded-full bg-kx-error-muted text-kx-error">
              <span className="text-lg font-bold" aria-hidden>
                !
              </span>
            </div>
          ) : null}
          <h3 id={titleId} className="text-lg font-bold text-kx-text">
            {title}
          </h3>
          {message ? (
            <p className="mt-2 text-sm leading-relaxed text-kx-text-muted">
              {message}
            </p>
          ) : null}

          {requirePassword ? (
            <div className="mt-4 space-y-1.5">
              <span className="block text-sm font-medium text-kx-text">
                {passwordLabel}
              </span>
              <PasswordInput
                ref={passwordRef}
                label={passwordLabel}
                autoComplete="current-password"
                value={password}
                disabled={verifying}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleConfirm();
                  }
                }}
                placeholder="Enter password"
              />
              <p className="text-xs text-kx-text-muted">{passwordHint}</p>
            </div>
          ) : null}

          {requireReason ? (
            <div className="mt-4 space-y-1.5">
              <label className="block text-sm font-medium text-kx-text">
                {reasonLabel}
                <textarea
                  ref={reasonRef}
                  value={reason}
                  disabled={verifying}
                  rows={3}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder={reasonPlaceholder}
                  className="mt-1.5 w-full resize-y rounded-kx-md border border-kx-border bg-kx-surface-raised px-3 py-2.5 text-sm text-kx-text shadow-kx-sm outline-none focus-visible:ring-2 focus-visible:ring-kx-ring"
                />
              </label>
              <p className="text-xs text-kx-text-muted">{reasonHint}</p>
            </div>
          ) : null}

          {error ? (
            <p className="mt-2 text-sm font-medium text-kx-error">{error}</p>
          ) : null}
        </div>

        <div className="flex flex-col-reverse gap-2 px-5 pb-5 pt-2 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:pb-6">
          {onCancel ? (
            <Button
              variant="secondary"
              disabled={verifying}
              onClick={onCancel}
              className="w-full sm:w-auto"
            >
              {cancelLabel}
            </Button>
          ) : null}
          <Button
            ref={confirmRef}
            variant={danger ? "danger" : "primary"}
            disabled={!canConfirm}
            onClick={handleConfirm}
            aria-busy={verifying}
            className={cn("w-full sm:ml-auto sm:w-auto")}
            leftIcon={verifying ? <Spinner size="sm" /> : undefined}
          >
            {verifying && confirmLabel === "Confirm" ? "Checking…" : confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
