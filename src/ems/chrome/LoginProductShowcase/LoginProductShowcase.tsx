import { useEffect, useState } from "react";
import { cn } from "../../../utils/cn";
import {
  IconArrowRight,
  IconMonitor,
} from "../../banners/EmsIcons";
import {
  KAIONEX_PRODUCTS,
  type KaionexProduct,
} from "../KaionexProductLauncher";

const DEFAULT_WEBSITE = "https://techloom.ai/";
const ROTATE_MS = 5500;

export interface LoginProductShowcaseProps {
  products?: KaionexProduct[];
  websiteHref?: string;
  rotateMs?: number;
  className?: string;
}

export function LoginProductShowcase({
  products = KAIONEX_PRODUCTS,
  websiteHref = DEFAULT_WEBSITE,
  rotateMs = ROTATE_MS,
  className,
}: LoginProductShowcaseProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [animKey, setAnimKey] = useState(0);
  const active = products[index];

  useEffect(() => {
    products.forEach((product) => {
      if (!product.image) return;
      const img = new Image();
      img.src = product.image;
    });
  }, [products]);

  useEffect(() => {
    if (paused || products.length < 2) return undefined;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % products.length);
      setAnimKey((k) => k + 1);
    }, rotateMs);
    return () => window.clearInterval(id);
  }, [paused, products.length, rotateMs]);

  function selectProduct(i: number) {
    setIndex(i);
    setAnimKey((k) => k + 1);
  }

  if (!active) return null;

  return (
    <aside
      className={cn(
        "relative flex min-h-[28rem] flex-1 flex-col overflow-hidden rounded-kx-xl border border-kx-border bg-[var(--color-charcoal)] text-white",
        className,
      )}
      aria-label="Techloom.ai KAIONEX product highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="absolute inset-0" aria-hidden>
        {products.map((product, i) => (
          <div
            key={product.id}
            className={cn(
              "absolute inset-0 transition-opacity duration-700",
              i === index ? "opacity-100" : "opacity-0",
            )}
          >
            {product.image ? (
              <img
                src={product.image}
                alt=""
                className="size-full object-cover"
                draggable={false}
              />
            ) : (
              <div className="size-full bg-gradient-to-br from-[var(--color-brand-primary)]/40 to-[var(--color-charcoal)]" />
            )}
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-charcoal)] via-[var(--color-charcoal)]/80 to-[var(--color-charcoal)]/40" />
      </div>

      <div className="relative z-10 flex flex-1 flex-col justify-end p-6 sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <a
            href={websiteHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-white/90 hover:text-white"
          >
            Techloom.ai
          </a>
          <p className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium">
            <IconMonitor className="size-3.5" aria-hidden />
            KAIONEX product suite
          </p>
        </div>

        <article
          key={`${active.id}-${animKey}`}
          className="opacity-100 transition-opacity duration-500"
          aria-live="polite"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-brand-primary)]">
            {active.kaionexName}
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight">{active.tagline}</h2>
          <p className="mt-1 text-xs font-bold tracking-[0.2em] text-white/70">
            {active.name.toUpperCase()}
          </p>
          <p className="mt-3 max-w-md text-sm text-white/80">{active.blurb}</p>
          <ul className="mt-4 space-y-1 text-sm text-white/85">
            {active.points.map((point) => (
              <li key={point} className="flex gap-2">
                <span className="text-[var(--color-brand-primary)]">•</span>
                {point}
              </li>
            ))}
          </ul>
        </article>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex gap-1" role="tablist" aria-label="Product ads">
            {products.map((product, i) => (
              <button
                key={product.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-semibold transition",
                  i === index
                    ? "bg-[var(--color-brand-primary)] text-white"
                    : "bg-white/10 text-white/70 hover:bg-white/20",
                )}
                onClick={() => selectProduct(i)}
              >
                {product.badge}
              </button>
            ))}
          </div>
          <a
            href={websiteHref}
            className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--color-brand-primary)] hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Learn more <IconArrowRight className="size-4" aria-hidden />
          </a>
        </div>

        <div className="mt-4 h-0.5 overflow-hidden rounded-full bg-white/15" aria-hidden>
          <span
            key={`${active.id}-${paused ? "p" : "r"}-${animKey}`}
            className={cn(
              "block h-full origin-left bg-[var(--color-brand-primary)]",
              paused ? "w-full" : "w-0",
            )}
            style={
              paused
                ? undefined
                : {
                    animation: `login-showcase-progress ${rotateMs}ms linear forwards`,
                  }
            }
          />
        </div>
      </div>
    </aside>
  );
}