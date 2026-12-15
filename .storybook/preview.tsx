import type { Preview } from "@storybook/react";
import { withThemeByClassName } from "@storybook/addon-themes";
import { ThemeProvider } from "../src/theme/ThemeProvider";
import "../src/styles/styles.css";

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    layout: "centered",
    backgrounds: { disable: true },
    options: {
      showPanel: false,
      storySort: {
        order: [
          "Overview",
          "Foundations",
          ["Colors", "Typography", "Spacing", "Brand Logos"],
          "Layout",
          ["AppShell", "Header", "Sidebar", "PageHeader", "Breadcrumb", "Footer"],
          "Components",
          [
            "Button",
            "FormInputs",
            "DataTable",
            "Card",
            "Modal",
            "Drawer",
            "ConfirmDialog",
            "Toast",
            "AlertBanner",
            "StatusChip",
            "StatCard",
            "Avatar",
            "Spinner",
            "EmptyState",
            "ErrorPages",
          ],
          "Shared Modules",
          [
            "AuthLayout",
            "OtpInput",
            "PermissionGuard",
            "ReportHeader",
            "FileUpload",
            "KaionexProductSwitcher",
            "KaionexAppsMenu",
            "PresenceStrip",
          ],
          "EMS",
          [
            "Banners",
            "Chrome",
            "Chat",
            "Documents",
            "Credentials",
            "Meetings",
            "Reports",
            "Gamification",
            "Employee",
            "Dashboard",
            "Activity",
          ],
        ],
      },
    },
  },
  decorators: [
    withThemeByClassName({
      themes: {
        light: "",
        dark: "dark",
      },
      defaultTheme: "light",
      parentSelector: "html",
    }),
    (Story, context) => {
      if (context.parameters.layout === "fullscreen") {
        return (
          <ThemeProvider>
            <Story />
          </ThemeProvider>
        );
      }

      return (
        <ThemeProvider>
          <div className="min-h-[40vh] w-full bg-kx-canvas p-8 text-kx-text font-kx-sans antialiased">
            <div className="mx-auto w-full max-w-5xl">
              <Story />
            </div>
          </div>
        </ThemeProvider>
      );
    },
  ],
};

export default preview;
