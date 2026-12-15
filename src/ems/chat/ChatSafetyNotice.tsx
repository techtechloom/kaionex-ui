import { IconShield } from "../icons";

export interface ChatSafetyNoticeProps {
  message?: string;
  onDismiss?: () => void;
}

const DEFAULT_MESSAGE =
  "Do not share passwords, private employee documents or client credentials in general chats.";

export function ChatSafetyNotice({
  message = DEFAULT_MESSAGE,
  onDismiss,
}: ChatSafetyNoticeProps) {
  return (
    <div
      role="note"
      className="mb-2 flex items-start gap-2 rounded-kx-lg border border-kx-warning/40 bg-kx-warning/10 px-3 py-2 text-xs text-kx-text"
    >
      <IconShield className="mt-0.5 size-3.5 shrink-0 text-kx-warning" />
      <p className="min-w-0 flex-1 leading-relaxed">{message}</p>
      {onDismiss ? (
        <button
          type="button"
          onClick={onDismiss}
          className="shrink-0 rounded-kx-md px-1.5 py-0.5 text-[11px] font-semibold text-kx-text-muted hover:bg-kx-warning/20"
          aria-label="Dismiss safety notice"
        >
          Dismiss
        </button>
      ) : null}
    </div>
  );
}