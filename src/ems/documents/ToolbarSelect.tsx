import { useEffect, useRef, useState } from "react";
import { IconChevronDown } from "../icons";
import { cn } from "../../utils/cn";

export interface ToolbarSelectOption {
  value: string;
  label: string;
}

export interface ToolbarSelectProps {
  label?: string;
  value: string;
  options: ToolbarSelectOption[];
  onChange?: (value: string) => void;
  ariaLabel?: string;
}

export function ToolbarSelect({
  label,
  value,
  options,
  onChange,
  ariaLabel,
}: ToolbarSelectProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = options.find((o) => o.value === value) || options[0];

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

  return (
    <div className="relative inline-block min-w-0 text-left" ref={ref}>
      {label ? (
        <span className="mr-2 text-xs font-medium text-kx-text-muted">{label}</span>
      ) : null}
      <button
        type="button"
        className="inline-flex min-h-9 items-center gap-2 rounded-kx-md border border-kx-border bg-kx-surface-raised px-3 py-1.5 text-xs font-semibold text-kx-text shadow-kx-sm"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={ariaLabel || label}
        onClick={() => setOpen((v) => !v)}
      >
        <span>{current?.label || label}</span>
        <IconChevronDown className={cn("size-4 transition", open && "rotate-180")} aria-hidden />
      </button>
      {open ? (
        <ul
          className="absolute right-0 z-20 mt-1 min-w-[10rem] overflow-hidden rounded-kx-md border border-kx-border bg-kx-surface-raised py-1 shadow-kx-md"
          role="listbox"
          aria-label={ariaLabel || label}
        >
          {options.map((o) => {
            const selected = o.value === value;
            return (
              <li key={o.value}>
                <button
                  type="button"
                  role="option"
                  aria-selected={selected}
                  className={cn(
                    "flex w-full px-3 py-2 text-left text-xs hover:bg-kx-surface",
                    selected && "bg-kx-accent-muted font-semibold text-[var(--color-brand-primary)]",
                  )}
                  onClick={() => {
                    onChange?.(o.value);
                    setOpen(false);
                  }}
                >
                  {o.label}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}