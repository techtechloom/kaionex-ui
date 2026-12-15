import { useEffect, useId, useState } from "react";
import { Button } from "../../components/Button";
import { IconCheck, IconCopy, IconEye, IconEyeOff } from "../icons";
import { cn } from "../../utils/cn";

export interface VaultValueProps {
  label: string;
  value?: string;
  secret?: boolean;
  empty?: string;
  onCopy?: (value: string) => void | Promise<void>;
  copyFeedback?: string;
  className?: string;
}

export function VaultValue({
  label,
  value = "",
  secret = false,
  empty = "Not saved",
  onCopy,
  copyFeedback,
  className,
}: VaultValueProps) {
  const [visible, setVisible] = useState(false);
  const [feedback, setFeedback] = useState("");
  const id = useId();

  useEffect(() => {
    if (!visible) return undefined;
    const timer = window.setTimeout(() => setVisible(false), 30000);
    const hide = () => setVisible(false);
    document.addEventListener("visibilitychange", hide);
    window.addEventListener("blur", hide);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", hide);
      window.removeEventListener("blur", hide);
    };
  }, [visible]);

  useEffect(() => {
    if (!feedback) return undefined;
    const timer = window.setTimeout(() => setFeedback(""), 2500);
    return () => window.clearTimeout(timer);
  }, [feedback]);

  async function copy() {
    if (!value) return;
    if (onCopy) {
      await onCopy(value);
      setFeedback(copyFeedback || "Copied");
      return;
    }
    try {
      await navigator.clipboard.writeText(String(value));
      setFeedback("Copied");
    } catch {
      setFeedback("Copy failed. Select and copy the value manually.");
    }
  }

  const display =
    !value ? empty : secret && !visible ? "••••••••••••" : value;

  return (
    <div className={cn("border-b border-kx-border bg-kx-surface px-4 py-3 last:border-b-0", className)}>
      <span id={id} className="block text-xs text-kx-text-muted">
        {label}
      </span>
      <div className="mt-1 flex min-h-8 items-center gap-1">
        <span
          className={cn(
            "min-w-0 flex-1 break-words text-sm text-kx-text",
            secret && "font-mono",
          )}
          aria-labelledby={id}
        >
          {display}
        </span>
        {value && secret ? (
          <Button
            type="button"
            variant="icon"
            size="sm"
            aria-label={`${visible ? "Hide" : "Show"} ${label.toLowerCase()}`}
            aria-pressed={visible}
            onClick={() => setVisible(!visible)}
          >
            {visible ? <IconEyeOff /> : <IconEye />}
          </Button>
        ) : null}
        {value ? (
          <Button
            type="button"
            variant="icon"
            size="sm"
            aria-label={`Copy ${label.toLowerCase()}`}
            onClick={copy}
          >
            {feedback === "Copied" ? <IconCheck /> : <IconCopy />}
          </Button>
        ) : null}
      </div>
      <span role="status" className="block text-xs text-[var(--color-brand-primary)]">
        {feedback}
      </span>
    </div>
  );
}