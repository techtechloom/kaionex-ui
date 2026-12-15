import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../utils/cn";
import { PoweredByTechloom } from "../foundations/BrandLogos";

export interface FooterProps extends HTMLAttributes<HTMLElement> {
  links?: Array<{ id: string; label: ReactNode; href: string }>;
  meta?: ReactNode;
}

export function Footer({
  links = [],
  meta,
  className,
  ...rest
}: FooterProps) {
  return (
    <footer
      className={cn(
        "flex flex-wrap items-center justify-between gap-3 px-4 py-4 text-sm md:px-6",
        className,
      )}
      {...rest}
    >
      <PoweredByTechloom />
      <div className="flex flex-wrap items-center gap-4">
        {links.map((link) => (
          <a
            key={link.id}
            href={link.href}
            className="text-kx-text-muted hover:text-kx-text"
          >
            {link.label}
          </a>
        ))}
        {meta ? (
          <span className="text-xs text-kx-text-subtle">{meta}</span>
        ) : null}
      </div>
    </footer>
  );
}
