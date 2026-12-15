import { addons } from "@storybook/manager-api";
import { create } from "@storybook/theming";

/** Clean geometric Ion / Emerald emblem (inline data URI). */
const ionEmblem = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <rect width="64" height="64" rx="16" fill="#00925F"/>
  <path fill="#FFFFFF" d="M18 14h10v36H18V14zm18 12c0-6.627 5.373-12 12-12h2.5v9H48c-1.657 0-3 1.343-3 3v24h-9V26z"/>
  <circle cx="50" cy="16" r="5" fill="#0C111D"/>
</svg>
`)}`;

const ionTheme = create({
  base: "dark",
  brandTitle: "Ion UI",
  brandUrl: "https://kaionex.app",
  brandImage: ionEmblem,
  brandTarget: "_blank",

  colorPrimary: "#00925F",
  colorSecondary: "#00925F",

  appBg: "#0C111D",
  appContentBg: "#0C111D",
  appPreviewBg: "#0C111D",
  appBorderColor: "rgba(0, 146, 95, 0.25)",
  appBorderRadius: 8,

  barBg: "#0C111D",
  barTextColor: "#94A3B8",
  barSelectedColor: "#00925F",
  barHoverColor: "#00925F",

  textColor: "#F1F5F9",
  textMutedColor: "#94A3B8",
  textInverseColor: "#0C111D",

  inputBg: "#151C2C",
  inputBorder: "rgba(0, 146, 95, 0.25)",
  inputTextColor: "#F1F5F9",
  inputBorderRadius: 6,

  buttonBg: "#151C2C",
  buttonBorder: "rgba(0, 146, 95, 0.3)",
  booleanBg: "#151C2C",
  booleanSelectedBg: "#00925F",
});

addons.setConfig({
  theme: ionTheme,
  sidebar: {
    showRoots: true,
  },
});
