import {
  useRef,
  type ClipboardEvent,
  type KeyboardEvent,
  type HTMLAttributes,
} from "react";
import { cn } from "../utils/cn";

export interface OtpInputProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  length?: number;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export function OtpInput({
  length = 6,
  value,
  onChange,
  disabled,
  className,
  ...rest
}: OtpInputProps) {
  const inputs = useRef<Array<HTMLInputElement | null>>([]);
  const chars = Array.from({ length }, (_, i) => value[i] ?? "");

  const setAt = (index: number, char: string) => {
    const next = chars.map((c, i) => (i === index ? char : c));
    onChange(next.join("").slice(0, length));
  };

  const onKeyDown = (index: number, event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Backspace" && !chars[index] && index > 0) {
      inputs.current[index - 1]?.focus();
      setAt(index - 1, "");
    }
  };

  const onPaste = (event: ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();
    const text = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, length);
    onChange(text);
    inputs.current[Math.min(text.length, length - 1)]?.focus();
  };

  return (
    <div className={cn("flex gap-2", className)} {...rest}>
      {chars.map((char, index) => (
        <input
          key={index}
          ref={(el) => {
            inputs.current[index] = el;
          }}
          inputMode="numeric"
          maxLength={1}
          disabled={disabled}
          value={char}
          aria-label={`Digit ${index + 1}`}
          onChange={(e) => {
            const digit = e.target.value.replace(/\D/g, "").slice(-1);
            setAt(index, digit);
            if (digit && index < length - 1) inputs.current[index + 1]?.focus();
          }}
          onKeyDown={(e) => onKeyDown(index, e)}
          onPaste={onPaste}
          className="size-11 rounded-kx-md border border-kx-border bg-kx-surface-raised text-center text-lg font-semibold text-kx-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kx-ring"
        />
      ))}
    </div>
  );
}
