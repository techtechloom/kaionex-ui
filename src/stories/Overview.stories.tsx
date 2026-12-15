import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Button, BUTTON_VARIANTS } from "../components/Button";
import { Card } from "../components/Card";
import { StatusChip } from "../components/StatusChip";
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
    <div className="min-h-screen w-full bg-kx-canvas text-kx-text font-kx-sans">
      <div className="mx-auto max-w-6xl space-y-6 px-6 py-10 md:px-10 md:py-14">
        <header className="space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-brand-primary)]">
            @kaionex/leaf-ui
          </p>
          <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
            Leaf UI
          </h1>
          <p className="max-w-2xl text-sm text-kx-text-muted">
            Unified design system for KAIONEX EMS, POS, FMS &amp; Orbit — same
            tokens, surfaces, and components your product apps ship with.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:gap-5">
          <Card
            className="md:col-span-4"
            title={
              <span className="flex flex-wrap items-center gap-2">
                <span>Leaf UI</span>
                <StatusChip tone="info" label="Design system" />
                <span className="rounded-kx-md border border-[var(--color-brand-primary)]/35 bg-kx-accent-muted px-2 py-0.5 text-[11px] font-semibold text-[var(--color-brand-primary)]">
                  v1.0.0
                </span>
              </span>
            }
            description="Install once — use the same Button, Card, StatusChip, and EMS modules across every KAIONEX product."
            footer={
              <div className="flex flex-wrap items-center justify-between gap-3">
                <code className="truncate font-kx-mono text-xs text-kx-text">
                  {installCmd}
                </code>
                <Button
                  size="sm"
                  variant="soft"
                  onClick={() => copy(installCmd)}
                >
                  {copied === installCmd ? "Copied" : "Copy"}
                </Button>
              </div>
            }
          >
            <p className="text-sm leading-relaxed text-kx-text-muted">
              This catalog is built from the library itself. What you see here is
              the component language EMS and sibling apps should inherit — not a
              separate docs skin.
            </p>
          </Card>

          <Card
            className="md:col-span-2"
            title="Theme"
            description="Light · Dark · System (persisted)"
          >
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
            <p className="mt-4 text-sm text-kx-text-muted">
              Resolved:{" "}
              <span className="font-medium text-[var(--color-brand-primary)]">
                {resolvedTheme}
              </span>
            </p>
            <div className="mt-4 rounded-kx-lg border border-kx-border bg-kx-surface-sunken p-3">
              <p className="text-xs text-kx-text-muted">Live canvas sample</p>
              <Button size="sm" className="mt-2">
                Primary
              </Button>
            </div>
          </Card>

          <Card
            className="md:col-span-3"
            title="Token swatches"
            description="Click any swatch to copy its hex value"
          >
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {SWATCHES.map((swatch) => (
                <button
                  key={swatch.hex + swatch.name}
                  type="button"
                  onClick={() => copy(swatch.hex)}
                  className="rounded-kx-lg text-left outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-primary)]"
                >
                  <span
                    className="mb-2 block aspect-square w-full rounded-kx-lg border border-kx-border"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <span className="block text-xs font-medium text-kx-text">
                    {swatch.name}
                  </span>
                  <span className="block font-kx-mono text-[11px] text-kx-text-muted">
                    {copied === swatch.hex ? "Copied" : swatch.hex}
                  </span>
                </button>
              ))}
            </div>
          </Card>

          <Card
            className="md:col-span-3"
            title="Live component sandbox"
            description="Button · StatusChip · KaionexProductSwitcher"
          >
            <div className="space-y-5 rounded-kx-lg border border-kx-border bg-kx-surface-sunken p-4">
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
          </Card>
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
  name: "Leaf UI",
  render: () => <OverviewPage />,
};
