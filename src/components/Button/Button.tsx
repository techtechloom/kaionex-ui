import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "../../utils/cn";

/** 11 variants per KAIONEX Unified System Component Standards */
export type ButtonVariant =
  | "primary"
  | "secondary"
  | "tertiary"
  | "outline"
  | "ghost"
  | "soft"
  | "danger"
  | "success"
  | "warning"
  | "link"
  | "icon";

export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--color-brand-primary)] text-white hover:bg-[var(--color-brand-primary-hover)] shadow-kx-sm border border-transparent",
  secondary:
    "bg-kx-surface-raised text-kx-text border border-kx-border hover:bg-kx-surface hover:border-kx-border-strong shadow-kx-sm",
  tertiary:
    "bg-transparent text-[var(--color-brand-primary)] hover:bg-kx-accent-muted border border-transparent",
  outline:
    "bg-transparent text-kx-text border border-kx-border-strong hover:border-[var(--color-brand-primary)] hover:text-[var(--color-brand-primary)]",
  ghost:
    "bg-transparent text-kx-text-muted hover:bg-kx-surface hover:text-kx-text border border-transparent",
  soft:
    "bg-kx-accent-muted text-[var(--color-brand-primary)] hover:bg-[var(--color-brand-primary)] hover:text-white border border-transparent",
  danger:
    "bg-kx-error text-white hover:bg-kx-danger-hover shadow-kx-sm border border-transparent",
  success:
    "bg-kx-success text-white hover:opacity-90 shadow-kx-sm border border-transparent",
  warning:
    "bg-kx-warning text-[var(--color-charcoal)] hover:opacity-90 shadow-kx-sm border border-transparent",
  link:
    "bg-transparent text-[var(--color-brand-primary)] underline-offset-4 hover:underline border border-transparent px-0 shadow-none h-auto",
  icon:
    "bg-transparent text-kx-text-muted hover:bg-kx-surface hover:text-kx-text border border-transparent aspect-square !px-0",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-xs gap-1.5 rounded-kx-sm",
  md: "h-10 px-4 text-sm gap-2 rounded-kx-md",
  lg: "h-12 px-5 text-base gap-2.5 rounded-kx-lg",
};

const iconSizeClasses: Record<ButtonSize, string> = {
  sm: "size-8",
  md: "size-10",
  lg: "size-12",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant = "primary",
      size = "md",
      loading = false,
      leftIcon,
      rightIcon,
      className,
      disabled,
      children,
      type = "button",
      ...rest
    },
    ref,
  ) {
    const isDisabled = disabled || loading;

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        className={cn(
          "inline-flex items-center justify-center font-medium transition-colors",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kx-ring focus-visible:ring-offset-2 focus-visible:ring-offset-kx-canvas",
          "disabled:pointer-events-none disabled:opacity-50",
          variantClasses[variant],
          variant === "icon" ? iconSizeClasses[size] : sizeClasses[size],
          variant === "link" && sizeClasses[size].replace(/h-\d+/, ""),
          className,
        )}
        aria-busy={loading || undefined}
        {...rest}
      >
        {loading ? (
          <span
            className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent"
            aria-hidden
          />
        ) : (
          leftIcon
        )}
        {variant === "icon" ? children : children}
        {!loading && rightIcon}
      </button>
    );
  },
);

Button.displayName = "Button";

export const BUTTON_VARIANTS: ButtonVariant[] = [
  "primary",
  "secondary",
  "tertiary",
  "outline",
  "ghost",
  "soft",
  "danger",
  "success",
  "warning",
  "link",
  "icon",
];
