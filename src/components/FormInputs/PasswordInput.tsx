import { forwardRef, useState, type InputHTMLAttributes } from "react";
import { cn } from "../../utils/cn";

const fieldBase =
  "w-full rounded-kx-md border border-kx-border bg-kx-surface-raised px-3 py-2.5 pr-12 text-sm text-kx-text placeholder:text-kx-text-subtle shadow-kx-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kx-ring focus-visible:border-[var(--color-brand-primary)] disabled:opacity-50";

export interface PasswordInputProps
  extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  wrapClassName?: string;
}

function EyeIcon({ off = false }: { off?: boolean }) {
  if (off) {
    return (
      <svg viewBox="0 0 24 24" className="size-4" fill="none" aria-hidden>
        <path
          d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8M9.9 5.1A10.5 10.5 0 0121 12c-.7 1.3-1.7 2.5-2.9 3.4M6.1 6.1C4.6 7.3 3.5 8.8 3 12c1.5 4.5 5.5 7.5 9 7.5 1.4 0 2.8-.4 4-.1"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" aria-hidden>
      <path
        d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  );
}

/** Password field with show/hide toggle — ported from EMS PasswordInput. */
export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  function PasswordInput(
    {
      className,
      wrapClassName = "relative",
      label = "password",
      disabled,
      ...props
    },
    ref,
  ) {
    const [visible, setVisible] = useState(false);
    const labelText =
      typeof label === "string" && label.trim() ? label.trim() : "password";

    return (
      <div className={wrapClassName}>
        <input
          {...props}
          ref={ref}
          disabled={disabled}
          type={visible ? "text" : "password"}
          className={cn(fieldBase, className)}
        />
        <button
          type="button"
          aria-label={`${visible ? "Hide" : "Show"} ${labelText.toLowerCase()}`}
          aria-pressed={visible}
          disabled={disabled}
          onClick={() => setVisible((prev) => !prev)}
          className="absolute inset-y-0 right-1 flex w-10 items-center justify-center rounded-kx-md text-kx-text-muted hover:text-[var(--color-brand-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kx-ring disabled:pointer-events-none disabled:opacity-50"
        >
          <EyeIcon off={visible} />
        </button>
      </div>
    );
  },
);
