import type { ReactNode } from "react";
import { cn } from "../../../utils/cn";
import { KaionexMarkSvg } from "../CompanyLogo";
import { IconExternalLink } from "../../banners/EmsIcons";

export interface KaionexProduct {
  id: string;
  badge: string;
  kaionexName: string;
  name: string;
  tagline: string;
  blurb: string;
  points: string[];
  image?: string;
  href?: string;
}

export const KAIONEX_PRODUCTS: KaionexProduct[] = [
  {
    id: "fms",
    badge: "FMS",
    kaionexName: "KAIONEX FMS",
    name: "Finance Management System",
    tagline: "Finance, clarity, control",
    blurb:
      "Budgets, ledgers, and approvals in one place so finance teams and leaders see cash flow and performance without spreadsheet chaos.",
    points: ["Budgets and ledgers", "Cash flow visibility", "Reports and approvals"],
    image: "/login/fms.jpg",
    href: "https://www.kaionex.app/",
  },
  {
    id: "pos",
    badge: "POS",
    kaionexName: "KAIONEX POS",
    name: "Point of Sale",
    tagline: "Sell faster. Stay in control",
    blurb:
      "Checkout, inventory, and sales insights for retail and service counters that need speed and accuracy.",
    points: ["Fast checkout", "Stock awareness", "Sales summaries"],
    image: "/login/pos.jpg",
    href: "https://www.kaionex.app/",
  },
];

export type KaionexProductLauncherVariant = "sidebar" | "panel" | "showcase";

export interface KaionexProductLauncherProps {
  variant?: KaionexProductLauncherVariant;
  products?: KaionexProduct[];
  activeId?: string | null;
  onSelect?: (index: number, product: KaionexProduct) => void;
  className?: string;
}

export function KaionexProductLauncher({
  variant = "sidebar",
  products = KAIONEX_PRODUCTS,
  activeId = null,
  onSelect,
  className,
}: KaionexProductLauncherProps) {
  return (
    <div
      className={cn(
        "grid gap-2",
        variant === "panel" ? "grid-cols-2" : "grid-cols-1",
        className,
      )}
      role="list"
      aria-label="KAIONEX products"
    >
      {products.map((product, i) => {
        const isActive = activeId ? product.id === activeId : false;
        const tileClass = cn(
          "flex flex-col items-center gap-1 rounded-kx-lg border border-kx-border bg-kx-surface-raised p-3 text-center transition hover:border-[var(--color-brand-primary)]/50",
          isActive && "border-[var(--color-brand-primary)] bg-kx-accent-muted",
        );
        const body: ReactNode = (
          <>
            <span className="inline-flex size-10 items-center justify-center" aria-hidden>
              <KaionexMarkSvg className="size-8" />
            </span>
            <span className="text-xs font-bold text-kx-text">{product.badge}</span>
            {variant === "sidebar" ? (
              <span className="inline-flex items-center gap-1 text-[10px] font-medium text-kx-text-muted">
                Open <IconExternalLink className="size-3" />
              </span>
            ) : null}
          </>
        );

        if (onSelect) {
          return (
            <button
              key={product.id}
              type="button"
              role="listitem"
              className={tileClass}
              aria-label={`${product.kaionexName}: ${product.name}`}
              aria-pressed={isActive}
              onClick={() => onSelect(i, product)}
            >
              {body}
            </button>
          );
        }

        return (
          <a
            key={product.id}
            href={product.href}
            target="_blank"
            rel="noopener noreferrer"
            role="listitem"
            className={tileClass}
            aria-label={`${product.kaionexName}: ${product.name}`}
          >
            {body}
          </a>
        );
      })}
    </div>
  );
}