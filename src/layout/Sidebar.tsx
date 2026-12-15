import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../utils/cn";
import { KaionexLogo, PoweredByTechloom } from "../foundations/BrandLogos";

export interface SidebarItem {
  id: string;
  label: string;
  href?: string;
  icon?: ReactNode;
  active?: boolean;
  onClick?: () => void;
}

export interface SidebarProps extends HTMLAttributes<HTMLDivElement> {
  items?: SidebarItem[];
  footer?: ReactNode;
  collapsed?: boolean;
  productLabel?: string;
}

export function Sidebar({
  items = [],
  footer,
  collapsed = false,
  productLabel = "EMS",
  className,
  ...rest
}: SidebarProps) {
  return (
    <div className={cn("flex h-full flex-col", className)} {...rest}>
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-4">
        <KaionexLogo markOnly={collapsed} className="text-white" />
        {!collapsed ? (
          <span className="rounded bg-[var(--color-brand-primary)]/20 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-300">
            {productLabel}
          </span>
        ) : null}
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto p-2" aria-label="Primary">
        {items.map((item) => {
          const Comp = item.href ? "a" : "button";
          return (
            <Comp
              key={item.id}
              href={item.href}
              type={item.href ? undefined : "button"}
              onClick={item.onClick}
              className={cn(
                "flex w-full items-center gap-3 rounded-kx-md px-3 py-2 text-sm transition-colors",
                item.active
                  ? "bg-[var(--color-brand-primary)] text-white"
                  : "text-slate-300 hover:bg-white/5 hover:text-white",
              )}
            >
              {item.icon ? (
                <span className="shrink-0 text-base" aria-hidden>
                  {item.icon}
                </span>
              ) : null}
              {!collapsed ? <span className="truncate">{item.label}</span> : null}
            </Comp>
          );
        })}
      </nav>
      <div className="border-t border-white/10 p-3">
        {footer ??
          (!collapsed ? (
            <PoweredByTechloom className="text-slate-400 hover:text-white [&_span:last-child_span]:text-white" />
          ) : null)}
      </div>
    </div>
  );
}
