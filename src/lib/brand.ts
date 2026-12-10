/**
 * Brand constants for non-DOM render targets (OG images, charts, manifest)
 * where CSS custom properties from globals.css are not available.
 * Keep in sync with the token block in src/app/globals.css.
 */
export const brand = {
  name: "MONTRA",
  dark: {
    bg: "#0B0E11",
    surface: "#14191F",
    raised: "#1C232B",
    accent: "#B8F36B",
    accentStrong: "#91D94C",
    ink: "#F5F7F2",
    muted: "#929BA5",
    line: "#28313A",
    positive: "#7EE0A0",
    negative: "#FF8A7A",
    chart: ["#B8F36B", "#6FD9B0", "#6FB7D9", "#E8C978", "#B79CFF", "#FF9B7A"],
  },
  light: {
    bg: "#F7F8F5",
    surface: "#FFFFFF",
    raised: "#EEF1EA",
    accent: "#77B83D",
    accentStrong: "#A6DB70",
    ink: "#172019",
    muted: "#788279",
    line: "#E4E9E0",
    positive: "#2F7D46",
    negative: "#BE422D",
    chart: ["#77B83D", "#40916C", "#5084AA", "#A87C3E", "#8A68AA", "#BE6050"],
  },
} as const;

export type BrandTheme = keyof Pick<typeof brand, "dark" | "light">;
