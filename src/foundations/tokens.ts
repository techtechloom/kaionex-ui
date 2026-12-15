export const brandTokens = {
  primary: "#00925F",
  charcoal: "#0C111D",
} as const;

export const statusTokens = {
  success: "#16A34A",
  warning: "#F59E0B",
  error: "#DC2626",
  info: "#3B82F6",
  inProgress: "#8B5CF6",
  inactive: "#64748B",
} as const;

export const spacingScale = {
  1: "0.25rem",
  2: "0.5rem",
  3: "0.75rem",
  4: "1rem",
  5: "1.25rem",
  6: "1.5rem",
  8: "2rem",
  10: "2.5rem",
  12: "3rem",
} as const;

export const typographyScale = {
  display: {
    fontFamily: "var(--kx-font-display)",
    sizes: { sm: "1.5rem", md: "1.875rem", lg: "2.25rem" },
  },
  body: {
    fontFamily: "var(--kx-font-sans)",
    sizes: { sm: "0.875rem", md: "1rem", lg: "1.125rem" },
  },
  mono: {
    fontFamily: "var(--kx-font-mono)",
    sizes: { sm: "0.75rem", md: "0.875rem" },
  },
} as const;
