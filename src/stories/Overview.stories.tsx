import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Button, BUTTON_VARIANTS } from "../components/Button";
import { StatusChip } from "../components/StatusChip";
import { brandTokens, statusTokens } from "../foundations/tokens";
import { BRAND_ASSETS, KaionexLogo, PoweredByTechloom } from "../foundations/BrandLogos";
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

const FEATURES = [
  {
    title: "Foundations",
    description: "Brand tokens, typography, spacing, and official KAIONEX marks.",
  },
  {
    title: "Layout",
    description: "AppShell, Header, Sidebar, PageHeader, Breadcrumb, and Footer.",
  },
  {
    title: "Components",
    description: "Buttons, forms, DataTable, dialogs, toasts, and status patterns.",
  },
  {
    title: "Shared modules",
    description: "Auth, OTP, permissions, uploads, product switcher, and presence.",
  },
  {
    title: "EMS catalog",
    description: "Presentational EMS screens — banners, chrome, meetings, reports.",
  },
  {
    title: "Theming",
    description: "Light, dark, and system modes with persisted preference.",
  },
] as const;

function OverviewPage() {
  const { theme, setTheme, resolvedTheme } = useThemePreference();
  const [copied, setCopied] = useState<string | null>(null);
  const [product, setProduct] = useState<KaionexProductId>("ems");
  const installCmd = "npm install @kaionex/leaf-ui";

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
    <div className="leaf-overview relative min-h-screen w-full overflow-x-hidden bg-[#070A10] text-[#F7F4EA] font-kx-sans">
      <style>{`
        .leaf-overview {
          background:
            radial-gradient(ellipse 90% 55% at 8% -10%, rgba(0, 146, 95, 0.22), transparent 55%),
            radial-gradient(ellipse 70% 45% at 100% 0%, rgba(0, 146, 95, 0.12), transparent 50%),
            radial-gradient(ellipse 50% 40% at 70% 100%, rgba(252, 238, 33, 0.04), transparent 55%),
            linear-gradient(165deg, #070A10 0%, #0C111D 48%, #0A0F18 100%);
        }
        .leaf-overview::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.45'/%3E%3C/svg%3E");
          opacity: 0.03;
          pointer-events: none;
          mix-blend-mode: overlay;
        }
        .leaf-hero {
          position: relative;
          overflow: hidden;
          border: 1px solid rgba(0, 146, 95, 0.28);
          border-radius: 28px;
          background:
            linear-gradient(135deg, rgba(0, 146, 95, 0.14) 0%, transparent 42%),
            linear-gradient(180deg, rgba(255,255,255,0.04), transparent 42%),
            #121826;
          box-shadow:
            0 0 0 1px rgba(255,255,255,0.03) inset,
            0 30px 80px rgba(0,0,0,0.45);
          animation: leaf-rise 0.85s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .leaf-hero::before {
          content: '';
          position: absolute;
          top: -25%;
          right: -10%;
          width: 55%;
          height: 95%;
          background: radial-gradient(circle, rgba(0, 146, 95, 0.28) 0%, transparent 68%);
          pointer-events: none;
          animation: leaf-glow 6s ease-in-out infinite alternate;
        }
        .leaf-hero::after {
          content: '';
          position: absolute;
          left: 2rem;
          right: 2rem;
          top: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(0,146,95,0.55), transparent);
        }
        .leaf-mark {
          width: 168px;
          height: 168px;
          border-radius: 28px;
          overflow: hidden;
          border: 1px solid rgba(0, 146, 95, 0.35);
          background: #0C111D;
          box-shadow:
            0 24px 60px rgba(0,0,0,0.5),
            0 0 40px rgba(0, 146, 95, 0.12);
          animation:
            leaf-rise 0.95s cubic-bezier(0.22, 1, 0.36, 1) 0.15s both,
            leaf-float 5s ease-in-out 1s infinite;
        }
        .leaf-mark-ring {
          position: absolute;
          inset: -12px;
          border-radius: 36px;
          border: 1px solid rgba(0, 146, 95, 0.2);
          pointer-events: none;
        }
        .leaf-panel {
          position: relative;
          overflow: hidden;
          border: 1px solid rgba(148, 163, 184, 0.14);
          border-radius: 20px;
          background:
            linear-gradient(180deg, rgba(255,255,255,0.035), transparent 40%),
            #121826;
          animation: leaf-rise 0.75s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .leaf-panel::before {
          content: '';
          position: absolute;
          inset: 0 0 auto 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(0,146,95,0.35), transparent);
          opacity: 0.7;
        }
        .leaf-feature:hover {
          border-color: rgba(0, 146, 95, 0.35);
          transform: translateY(-3px);
          box-shadow: 0 16px 36px rgba(0,0,0,0.32);
        }
        @keyframes leaf-rise {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes leaf-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes leaf-glow {
          from { opacity: 0.45; transform: translate(0, 0) scale(1); }
          to { opacity: 1; transform: translate(-8%, 10%) scale(1.08); }
        }
        @media (prefers-reduced-motion: reduce) {
          .leaf-hero, .leaf-mark, .leaf-panel, .leaf-hero::before {
            animation: none !important;
          }
        }
      `}</style>

      <div className="relative z-[1] mx-auto max-w-6xl space-y-10 px-6 py-10 md:px-10 md:py-14">
        {/* Hero */}
        <section className="leaf-hero grid grid-cols-1 items-center gap-8 p-7 md:grid-cols-[1.2fr_0.8fr] md:gap-10 md:p-10">
          <div className="relative z-[1] space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <KaionexLogo height={18} />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-brand-primary)]">
                Design system
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-[var(--color-brand-primary)] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                v1.0.0
              </span>
              <span className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                React
              </span>
              <span className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Tailwind v4
              </span>
              <span className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                EMS-ready
              </span>
            </div>

            <div>
              <h1 className="font-kx-display text-4xl font-semibold tracking-tight text-white md:text-5xl">
                Leaf <span className="text-[var(--color-brand-primary)] italic">UI</span>
              </h1>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-slate-400">
                A refined component language for KAIONEX products — crafted by
                Techloom.ai. Same tokens, surfaces, and primitives your apps ship with.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button
                size="sm"
                onClick={() => copy(installCmd)}
              >
                {copied === installCmd ? "Copied" : "Copy install"}
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  document.getElementById("leaf-sandbox")?.scrollIntoView({
                    behavior: "smooth",
                  })
                }
              >
                Explore sandbox
              </Button>
              <code className="truncate font-kx-mono text-xs text-slate-400">
                {installCmd}
              </code>
            </div>
          </div>

          <div className="relative z-[1] justify-self-start md:justify-self-end">
            <div className="relative">
              <div className="leaf-mark-ring" aria-hidden />
              <div className="leaf-mark">
                <img
                  src={BRAND_ASSETS.mark}
                  alt="KAIONEX"
                  className="h-full w-full object-contain p-6"
                />
              </div>
            </div>
          </div>
        </section>

        {/* What's inside */}
        <section className="space-y-5" style={{ animationDelay: "0.12s" }}>
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[rgba(0,146,95,0.18)] pb-4">
            <h2 className="font-kx-display text-2xl font-semibold tracking-tight text-white">
              What&apos;s inside
            </h2>
            <p className="max-w-sm text-right text-sm text-slate-400">
              Browse the sidebar — Overview, Foundations, Layout, Components, Modules, EMS.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature, index) => (
              <article
                key={feature.title}
                className="leaf-feature leaf-panel p-5 transition-all duration-200"
                style={{ animationDelay: `${0.16 + index * 0.05}s` }}
              >
                <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--color-brand-primary)]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="text-[15px] font-semibold text-white">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Theme + Install */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="leaf-panel p-6" style={{ animationDelay: "0.28s" }}>
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-white">Theme</h2>
                <p className="text-xs text-slate-400">Light · Dark · System (persisted)</p>
              </div>
              <StatusChip tone="info" label={resolvedTheme} />
            </div>
            <div className="flex flex-wrap gap-2">
              {(["light", "dark", "system"] as const).map((mode) => (
                <Button
                  key={mode}
                  size="sm"
                  variant={theme === mode ? "primary" : "outline"}
                  onClick={() => setTheme(mode)}
                  className="capitalize"
                >
                  {mode}
                </Button>
              ))}
            </div>
            <div className="mt-5 rounded-kx-lg border border-white/10 bg-black/20 p-4">
              <p className="text-xs text-slate-400">Live canvas sample</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button size="sm">Primary</Button>
                <Button size="sm" variant="secondary">
                  Secondary
                </Button>
                <Button size="sm" variant="soft">
                  Soft
                </Button>
              </div>
            </div>
          </div>

          <div className="leaf-panel p-6" style={{ animationDelay: "0.32s" }}>
            <h2 className="text-base font-semibold text-white">Quick start</h2>
            <p className="mt-1 text-xs text-slate-400">
              Install once — import styles at the root of your app.
            </p>
            <div className="mt-5 rounded-kx-lg border border-white/10 bg-black/30 p-4">
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--color-brand-primary)]">
                Install
              </p>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <code className="font-kx-mono text-xs text-slate-200">{installCmd}</code>
                <Button size="sm" variant="soft" onClick={() => copy(installCmd)}>
                  {copied === installCmd ? "Copied" : "Copy"}
                </Button>
              </div>
            </div>
            <pre className="mt-3 overflow-x-auto rounded-kx-lg border border-white/10 bg-black/30 p-4 font-kx-mono text-[11px] leading-relaxed text-slate-300">{`import { ThemeProvider, Button, AppShell } from "@kaionex/leaf-ui";
import "@kaionex/leaf-ui/styles.css";`}</pre>
          </div>
        </section>

        {/* Swatches + Sandbox */}
        <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="leaf-panel p-6" style={{ animationDelay: "0.36s" }}>
            <h2 className="text-base font-semibold text-white">Brand palette</h2>
            <p className="mt-1 text-xs text-slate-400">Click a swatch to copy its hex.</p>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {SWATCHES.map((swatch) => (
                <button
                  key={swatch.hex + swatch.name}
                  type="button"
                  onClick={() => copy(swatch.hex)}
                  className="rounded-kx-lg text-left outline-none transition hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[var(--color-brand-primary)]"
                >
                  <span
                    className="mb-2 block aspect-square w-full rounded-kx-lg border border-white/10 shadow-inner"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <span className="block text-xs font-medium text-white">
                    {swatch.name}
                  </span>
                  <span className="block font-kx-mono text-[11px] text-slate-400">
                    {copied === swatch.hex ? "Copied" : swatch.hex}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div
            id="leaf-sandbox"
            className="leaf-panel p-6"
            style={{ animationDelay: "0.4s" }}
          >
            <h2 className="text-base font-semibold text-white">Live sandbox</h2>
            <p className="mt-1 text-xs text-slate-400">
              Product switcher · status chips · button variants
            </p>
            <div className="mt-5 space-y-5 rounded-kx-lg border border-white/10 bg-black/20 p-4">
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
          </div>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(0,146,95,0.18)] pt-6 text-xs text-slate-500">
          <PoweredByTechloom className="text-slate-400 hover:text-white" />
          <span>@kaionex/leaf-ui · engineered by Techloom.ai</span>
        </footer>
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
  name: "Leaf UI",
  render: () => <OverviewPage />,
};
