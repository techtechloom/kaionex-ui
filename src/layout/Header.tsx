import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../utils/cn";
import { KaionexLogo } from "../foundations/BrandLogos";

export interface HeaderProps extends HTMLAttributes<HTMLElement> {
  brand?: ReactNode;
  actions?: ReactNode;
  start?: ReactNode;
}

export function Header({
  brand,
  actions,
  start,
  className,
  children,
  ...rest
}: HeaderProps) {
  return (
    <header
      className={cn(
        "flex h-14 items-center justify-between gap-4 px-4 md:px-6",
        className,
      )}
      {...rest}
    >
      <div className="flex min-w-0 items-center gap-3">
        {start}
        {brand ?? <KaionexLogo />}
        {children}
      </div>
      {actions ? (
        <div className="flex shrink-0 items-center gap-2">{actions}</div>
      ) : null}
    </header>
  );
}
