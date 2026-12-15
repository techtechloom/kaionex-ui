# @kaionex/leaf-ui

**Leaf UI** — The unified React & Tailwind CSS v4 design system for KAIONEX products (EMS, POS, FMS, Orbit), engineered by Techloom.ai (Pvt) Ltd.

## Install

```bash
npm install @kaionex/leaf-ui
```

```tsx
import {
  ThemeProvider,
  Button,
  AppShell,
  ConfirmDialog,
  PresenceStrip,
  NotificationDrawer,
  AttendanceHeatmap,
} from "@kaionex/leaf-ui";
import "@kaionex/leaf-ui/styles.css";
```

## Structure

- `src/foundations` — Colors, Typography, Spacing, BrandLogos
- `src/layout` — AppShell, Header, Sidebar, PageHeader, Breadcrumb, Footer
- `src/components` — Core primitives (Button, FormInputs, DataTable, Modal, …)
- `src/modules` — AuthLayout, OtpInput, PermissionGuard, ReportHeader, FileUpload, ProductSwitcher, AppsMenu, PresenceStrip
- `src/ems` — Full presentational EMS catalog ported from `ems-fresh` (banners, chrome, chat, documents, credentials, meetings, reports, gamification, employee, dashboard, activity)

EMS ports are **prop-driven** (no EMS API / router coupling). Wire your own data layer in product apps.

## Development

```bash
npm install
npm run storybook
npm run build
```

Storybook groups: Overview → Foundations → Layout → Components → Shared Modules → **EMS/**.
