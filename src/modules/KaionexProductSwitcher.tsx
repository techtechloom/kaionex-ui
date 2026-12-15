import {
  useEffect,
  useId,
  useRef,
  useState,
  type HTMLAttributes,
} from "react";
import { cn } from "../utils/cn";

export type KaionexProductId = "ems" | "pos" | "fms" | "ecom" | "orbit";

export interface KaionexProduct {
  id: KaionexProductId;
  name: string;
  description: string;
  href?: string;
}

export const KAIONEX_PRODUCTS: KaionexProduct[] = [
  {
    id: "ems",
    name: "KAIONEX EMS",
    description: "Enterprise Management System",
  },
  {
    id: "pos",
    name: "KAIONEX POS",
    description: "Point of Sale",
  },
  {
    id: "fms",
    name: "KAIONEX FMS",
    description: "Fleet / Financial Management",
  },
  {
    id: "ecom",
    name: "KAIONEX E-COM",
    description: "E-Commerce Platform",
  },
  {
    id: "orbit",
    name: "Orbit Client Portal",
    description: "Customer self-service portal",
  },
];

export interface KaionexProductSwitcherProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  products?: KaionexProduct[];
  value?: KaionexProductId;
  defaultValue?: KaionexProductId;
  onChange?: (product: KaionexProduct) => void;
  label?: string;
}

export function KaionexProductSwitcher({
  products = KAIONEX_PRODUCTS,
  value,
  defaultValue = "ems",
  onChange,
  label = "Switch product",
  className,
  ...rest
}: KaionexProductSwitcherProps) {
  const [open, setOpen] = useState(false);
  const [internalValue, setInternalValue] =
    useState<KaionexProductId>(defaultValue);
  const selectedId = value ?? internalValue;
  const selected =
    products.find((product) => product.id === selectedId) ?? products[0];

  const rootRef = useRef<HTMLDivElement>(null);
  const listboxId = useId();
  const buttonId = useId();

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const selectProduct = (product: KaionexProduct) => {
    if (value === undefined) setInternalValue(product.id);
    onChange?.(product);
    setOpen(false);
  };

  return (
    <div
      ref={rootRef}
      className={cn("relative inline-block text-left", className)}
      {...rest}
    >
      <button
        id={buttonId}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-label={label}
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          "inline-flex min-w-56 items-center justify-between gap-3 rounded-kx-md border border-kx-border",
          "bg-kx-surface-raised px-3 py-2 text-sm shadow-kx-sm transition-colors",
          "hover:border-kx-border-strong focus-visible:outline-none focus-visible:ring-2",
          "focus-visible:ring-kx-ring focus-visible:ring-offset-2 focus-visible:ring-offset-kx-canvas",
        )}
      >
        <span className="min-w-0 text-left">
          <span className="block truncate font-medium text-kx-text">
            {selected?.name}
          </span>
          <span className="block truncate text-xs text-kx-text-muted">
            {selected?.description}
          </span>
        </span>
        <span
          className={cn(
            "text-kx-text-muted transition-transform",
            open && "rotate-180",
          )}
          aria-hidden
        >
          ▾
        </span>
      </button>

      {open ? (
        <ul
          id={listboxId}
          role="listbox"
          aria-labelledby={buttonId}
          className="absolute left-0 z-40 mt-2 w-72 overflow-hidden rounded-kx-lg border border-kx-border bg-kx-surface-raised p-1 shadow-kx-lg"
        >
          {products.map((product) => {
            const isActive = product.id === selected?.id;
            return (
              <li key={product.id} role="option" aria-selected={isActive}>
                <button
                  type="button"
                  onClick={() => selectProduct(product)}
                  className={cn(
                    "flex w-full items-start gap-3 rounded-kx-md px-3 py-2.5 text-left transition-colors",
                    isActive
                      ? "bg-kx-accent-muted text-kx-text"
                      : "text-kx-text hover:bg-kx-surface",
                  )}
                >
                  <span
                    className={cn(
                      "mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-kx-md text-xs font-bold",
                      isActive
                        ? "bg-[var(--color-brand-primary)] text-white"
                        : "bg-kx-surface text-kx-text-muted",
                    )}
                    aria-hidden
                  >
                    {product.id.slice(0, 2).toUpperCase()}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-medium">
                      {product.name}
                    </span>
                    <span className="block truncate text-xs text-kx-text-muted">
                      {product.description}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
