import type { HTMLAttributes, ReactNode } from "react";
import { KaionexLogo, PoweredByTechloom } from "../foundations/BrandLogos";
import { cn } from "../utils/cn";

export interface AuthLayoutProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  title?: ReactNode;
  subtitle?: ReactNode;
  children: ReactNode;
  product?: string;
}

export function AuthLayout({
  title = "Sign in",
  subtitle = "Access your KAIONEX workspace",
  children,
  product = "EMS",
  className,
  ...rest
}: AuthLayoutProps) {
  return (
    <div
      className={cn(
        "flex min-h-screen flex-col bg-kx-canvas text-kx-text md:flex-row",
        className,
      )}
      {...rest}
    >
      <aside className="relative hidden w-full max-w-md flex-col justify-between bg-[var(--color-charcoal)] p-10 text-white md:flex">
        <KaionexLogo className="text-white" />
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
            {product}
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight">
            One system. Every operation.
          </h1>
          <p className="mt-3 text-sm text-slate-400">
            Shared authentication and branding across EMS, FMS, and POS.
          </p>
        </div>
        <PoweredByTechloom className="text-slate-400 hover:text-white" />
      </aside>
      <main className="flex flex-1 items-center justify-center p-6 md:p-10">
        <div className="w-full max-w-md space-y-6">
          <div className="md:hidden">
            <KaionexLogo />
          </div>
          <div>
            <h2 className="text-xl font-semibold">{title}</h2>
            <p className="mt-1 text-sm text-kx-text-muted">{subtitle}</p>
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}
