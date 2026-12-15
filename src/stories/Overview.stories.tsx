import { useState, type ReactNode } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Button, BUTTON_VARIANTS } from "../components/Button";
import { StatusChip } from "../components/StatusChip";
import { PoweredByTechloom } from "../foundations/BrandLogos";
import { brandTokens, statusTokens } from "../foundations/tokens";
import {
  KaionexProductSwitcher,
  type KaionexProductId,
} from "../modules/KaionexProductSwitcher";
import { useThemePreference } from "../theme/ThemeProvider";

const SWATCHES = [
  { name: "Primary Emerald", hex: brandTokens.primary },
  { name: "Deep Charcoal", hex: brandTokens.charcoal },
  { name: "Success", hex: statusTokens.success },
  { name: "Pending / Warning", hex: statusTokens.warning },
  { name: "Failed / Error", hex: statusTokens.error },
  { name: "Info", hex: statusTokens.info },
  { name: "In Progress", hex: statusTokens.inProgress },
  { name: "Inactive", hex: statusTokens.inactive },
] as const;

function IonMark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      width="40"
      height="40"
      aria-hidden
    >
      <rect width="64" height="64" rx="16" fill="#00925F" />
      <path
        fill="#FFFFFF"
        d="M18 14h10v36H18V14zm18 12c0-6.627 5.373-12 12-12h2.5v9H48c-1.657 0-3 1.343-3 3v24h-9V26z"
      />
      <circle cx="50" cy="16" r="5" fill="#0C111D" />
    </svg>
  );
}

function Glass({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={[
        "rounded-2xl border border-[var(--color-brand-primary)]/20 bg-[#151C2C]/80 backdrop-blur-sm",
        className,
      ].join(" ")}
    >
      {children}
    </div>
  );
}

function OverviewPage() {
  const { theme, setTheme, resolvedTheme } = useThemePreference();
  const [copied, setCopied] = useState<string | null>(null);
  const [product, setProduct] = useState<KaionexProductId>("ems");
  const installCmd = "npm install @kaionex/ion-ui";

  const copy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(value);
      window.setTimeout(() => setCopied(null), 1400);
    } catch {
      setCopied(null);
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[var(--color-charcoal)] text-slate-100 font-kx-sans">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-[var(--color-brand-primary)]/15 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-10 right-0 h-72 w-72 rounded-full bg-[var(--color-brand-primary)]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-6 py-10 md:px-10 md:py-14">
        <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="flex items-center gap-3">
            <IonMark />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-brand-primary)]">
                @kaionex/ion-ui
              </p>
              <h1 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">
                Ion UI
              </h1>
            </div>
          </div>
          <PoweredByTechloom className="text-slate-400 hover:text-white" />
        </header>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:gap-5">
          {/* Hero */}
          <Glass className="md:col-span-4 p-6 md:p-8">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span className="rounded-md border border-[var(--color-brand-primary)]/40 bg-[var(--color-brand-primary)]/15 px-2.5 py-1 text-xs font-semibold text-emerald-300">
                v1.0.0
              </span>
              <StatusChip tone="info" label="Design system" />
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Ion UI
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400">
              Unified Design System for KAIONEX EMS, POS, FMS &amp; Orbit —
              Powered by Techloom.ai
            </p>
            <button
              type="button"
              onClick={() => copy(installCmd)}
              className="mt-6 flex w-full items-center justify-between gap-3 rounded-xl border border-[var(--color-brand-primary)]/25 bg-[#0C111D] px-4 py-3 font-mono text-sm text-slate-100 hover:border-[var(--color-brand-primary)]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-primary)]"
            >
              <span className="truncate">{installCmd}</span>
              <span className="shrink-0 text-xs font-sans font-medium text-emerald-400">
                {copied === installCmd ? "Copied" : "Copy"}
              </span>
            </button>
          </Glass>

          {/* Theme */}
          <Glass className="md:col-span-2 p-6">
            <h3 className="text-sm font-semibold text-white">Theme</h3>
            <p className="mt-1 text-xs text-slate-400">
              Light · Dark · System (persisted)
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {(["light", "dark", "system"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setTheme(mode)}
                  className={[
                    "rounded-full border px-3 py-1.5 text-xs font-medium capitalize",
                    theme === mode
                      ? "border-transparent bg-[var(--color-brand-primary)] text-white"
                      : "border-white/15 text-slate-300",
                  ].join(" ")}
                >
                  {mode}
                </button>
              ))}
            </div>
            <p className="mt-4 text-sm text-slate-300">
              Resolved:{" "}
              <span className="font-medium text-emerald-300">
                {resolvedTheme}
              </span>
            </p>
            <div className="mt-4 rounded-xl border border-white/10 bg-kx-canvas p-3 text-kx-text">
              <p className="text-xs text-kx-text-muted">Live canvas sample</p>
              <Button size="sm" className="mt-2">
                Primary
              </Button>
            </div>
          </Glass>

          {/* Token swatches */}
          <Glass className="md:col-span-3 p-6">
            <h3 className="text-sm font-semibold text-white">Token swatches</h3>
            <p className="mt-1 text-xs text-slate-400">
              Click any swatch to copy its hex value
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {SWATCHES.map((swatch) => (
                <button
                  key={swatch.hex + swatch.name}
                  type="button"
                  onClick={() => copy(swatch.hex)}
                  className="rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-primary)]"
                >
                  <span
                    className="mb-2 block aspect-square w-full rounded-xl border border-white/10"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <span className="block text-xs font-medium text-slate-200">
                    {swatch.name}
                  </span>
                  <span className="block font-mono text-[11px] text-slate-500">
                    {copied === swatch.hex ? "Copied" : swatch.hex}
                  </span>
                </button>
              ))}
            </div>
          </Glass>

          {/* Live sandbox */}
          <Glass className="md:col-span-3 p-6">
            <h3 className="text-sm font-semibold text-white">
              Live component sandbox
            </h3>
            <p className="mt-1 text-xs text-slate-400">
              Button · StatusChip · KaionexProductSwitcher
            </p>
            <div className="mt-4 space-y-5 rounded-xl border border-white/10 bg-[#0C111D]/70 p-4">
              <KaionexProductSwitcher
                value={product}
                onChange={(p) => setProduct(p.id)}
              />
              <div className="flex flex-wrap gap-2">
                <StatusChip tone="success" label="Success" />
                <StatusChip tone="warning" label="Pending" />
                <StatusChip tone="error" label="Failed" />
                <StatusChip tone="info" label="Info" />
                <StatusChip tone="progress" label="In progress" />
                <StatusChip tone="inactive" label="Inactive" />
              </div>
              <div className="flex flex-wrap gap-2">
                {BUTTON_VARIANTS.slice(0, 6).map((variant) => (
                  <Button key={variant} size="sm" variant={variant}>
                    {variant === "icon" ? "◆" : variant}
                  </Button>
                ))}
              </div>
            </div>
          </Glass>
        </div>
      </div>
    </div>
  );
}

const meta = {
  title: "Overview",
  parameters: {
    layout: "fullscreen",
    options: { showPanel: false },
    controls: { disable: true },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const DesignSystem: Story = {
  name: "Ion UI",
  render: () => <OverviewPage />,
};
