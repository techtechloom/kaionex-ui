import { addons } from "@storybook/manager-api";
import { create } from "@storybook/theming";

const leafTheme = create({
  base: "dark",
  brandTitle: "Leaf UI",
  brandUrl: "https://kaionex.app",
  brandImage: "/brand/kaionex-wordmark.png",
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
  theme: leafTheme,
  sidebar: {
    showRoots: true,
  },
});
