import { useId, useRef, type ChangeEvent, type MouseEvent } from "react";
import { Button } from "../../components/Button";
import { IconUpload, IconX } from "../icons";
import { cn } from "../../utils/cn";

export interface FilePickerProps {
  id?: string;
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  name?: string;
  file?: File | null;
  fileName?: string;
  onChange?: (file: File | File[] | null, fileList: FileList | null) => void;
  onClear?: () => void;
  buttonLabel?: string;
  replaceLabel?: string;
  busy?: boolean;
  busyLabel?: string;
  variant?: "default" | "dark";
  className?: string;
  showChip?: boolean;
  resetOnChange?: boolean;
}

/**
 * Hidden native file input + styled button + optional filename chip (EMS FilePicker pattern).
 */
export function FilePicker({
  id,
  accept,
  multiple = false,
  disabled = false,
  name,
  file = null,
  fileName = "",
  onChange,
  onClear,
  buttonLabel = "Choose file",
  replaceLabel = "Replace file",
  busy = false,
  busyLabel = "Uploading…",
  variant = "default",
  className = "",
  showChip = true,
  resetOnChange = true,
}: FilePickerProps) {
  const autoId = useId();
  const inputId = id || autoId;
  const inputRef = useRef<HTMLInputElement>(null);
  const displayName = file?.name || fileName || "";
  const label = busy ? busyLabel : displayName ? replaceLabel : buttonLabel;

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const list = e.target.files;
    const next = multiple ? Array.from(list || []) : list?.[0] || null;
    onChange?.(next, list);
    if (resetOnChange) e.target.value = "";
  }

  function handleClear(e: MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (inputRef.current) inputRef.current.value = "";
    onClear?.();
  }

  return (
    <div className={cn("inline-flex flex-wrap items-center gap-2", className)}>
      <input
        id={inputId}
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled || busy}
        name={name}
        className="sr-only"
        tabIndex={-1}
        onChange={handleChange}
      />
      <Button
        type="button"
        variant={variant === "dark" ? "primary" : "secondary"}
        disabled={disabled || busy}
        loading={busy}
        aria-label={label}
        leftIcon={!busy ? <IconUpload /> : undefined}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          if (disabled || busy) return;
          inputRef.current?.click();
        }}
      >
        {label}
      </Button>
      {showChip && displayName ? (
        <span
          className="inline-flex max-w-[18rem] items-center gap-1 rounded-full border border-[var(--color-brand-primary)]/40 bg-kx-accent-muted px-2.5 py-1 text-xs font-semibold text-[var(--color-brand-primary)]"
          title={displayName}
        >
          <span className="truncate">{displayName}</span>
          {onClear && !busy ? (
            <button
              type="button"
              className="rounded-full p-0.5 hover:bg-[var(--color-brand-primary)]/20"
              onClick={handleClear}
              aria-label="Remove file"
            >
              <IconX className="size-3.5" />
            </button>
          ) : null}
        </span>
      ) : null}
    </div>
  );
}