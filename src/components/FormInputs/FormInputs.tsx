import {
  forwardRef,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { cn } from "../../utils/cn";

const fieldBase =
  "w-full rounded-kx-md border border-kx-border bg-kx-surface-raised px-3 py-2 text-sm text-kx-text placeholder:text-kx-text-subtle shadow-kx-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kx-ring focus-visible:border-[var(--color-brand-primary)] disabled:opacity-50";

export interface FieldWrapperProps {
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  htmlFor?: string;
  children: ReactNode;
  className?: string;
}

export function FieldWrapper({
  label,
  hint,
  error,
  htmlFor,
  children,
  className,
}: FieldWrapperProps) {
  return (
    <label className={cn("flex w-full flex-col gap-1.5 text-sm", className)}>
      {label ? (
        <span className="font-medium text-kx-text" id={htmlFor}>
          {label}
        </span>
      ) : null}
      {children}
      {error ? (
        <span className="text-xs text-kx-error">{error}</span>
      ) : hint ? (
        <span className="text-xs text-kx-text-muted">{hint}</span>
      ) : null}
    </label>
  );
}

export interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
}

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  function TextInput({ label, hint, error, className, id, ...rest }, ref) {
    return (
      <FieldWrapper label={label} hint={hint} error={error} htmlFor={id}>
        <input
          ref={ref}
          id={id}
          className={cn(fieldBase, error ? "border-kx-error" : undefined, className)}
          {...rest}
        />
      </FieldWrapper>
    );
  },
);

export interface TextAreaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  function TextArea({ label, hint, error, className, id, ...rest }, ref) {
    return (
      <FieldWrapper label={label} hint={hint} error={error} htmlFor={id}>
        <textarea
          ref={ref}
          id={id}
          className={cn(
            fieldBase,
            "min-h-24 resize-y",
            error ? "border-kx-error" : undefined,
            className,
          )}
          {...rest}
        />
      </FieldWrapper>
    );
  },
);

export interface SelectInputProps
  extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  options: Array<{ value: string; label: string }>;
}

export const SelectInput = forwardRef<HTMLSelectElement, SelectInputProps>(
  function SelectInput(
    { label, hint, error, options, className, id, ...rest },
    ref,
  ) {
    return (
      <FieldWrapper label={label} hint={hint} error={error} htmlFor={id}>
        <select
          ref={ref}
          id={id}
          className={cn(fieldBase, error ? "border-kx-error" : undefined, className)}
          {...rest}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </FieldWrapper>
    );
  },
);

export interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
  label: ReactNode;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox({ label, className, ...rest }, ref) {
    return (
      <label className="inline-flex items-center gap-2 text-sm text-kx-text">
        <input
          ref={ref}
          type="checkbox"
          className={cn(
            "size-4 rounded border-kx-border text-[var(--color-brand-primary)] focus:ring-kx-ring",
            className,
          )}
          {...rest}
        />
        {label}
      </label>
    );
  },
);

export interface SwitchProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type"
> {
  label?: ReactNode;
}

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(
  function Switch({ label, className, checked, ...rest }, ref) {
    return (
      <label className="inline-flex cursor-pointer items-center gap-3 text-sm text-kx-text">
        <span className="relative inline-flex">
          <input
            ref={ref}
            type="checkbox"
            className="peer sr-only"
            checked={checked}
            {...rest}
          />
          <span
            className={cn(
              "h-6 w-10 rounded-full bg-kx-inactive-muted transition-colors peer-checked:bg-[var(--color-brand-primary)] peer-focus-visible:ring-2 peer-focus-visible:ring-kx-ring",
              className,
            )}
          />
          <span className="pointer-events-none absolute left-0.5 top-0.5 size-5 rounded-full bg-white shadow transition-transform peer-checked:translate-x-4" />
        </span>
        {label}
      </label>
    );
  },
);
