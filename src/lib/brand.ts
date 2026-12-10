/**
 * Brand constants for non-DOM render targets (OG images, charts, manifest)
 * where CSS custom properties from globals.css are not available.
 * Keep in sync with the token block in src/app/globals.css.
 *
 * Palette: "Cobalt & Chalk" - cool porcelain light mode, midnight navy dark
 * mode, one saturated cobalt accent and a warm clay secondary.
 */
export const brand = {
  name: "MONTRA",
  dark: {
    bg: "#070B14",
    surface: "#0E1524",
    raised: "#172036",
    accent: "#7C93FF",
    accentStrong: "#A6B5FF",
    ink: "#F2F4F8",
    muted: "#99A3B5",
    line: "#232C41",
    positive: "#5AD6A0",
    negative: "#FF8A78",
    chart: ["#7C93FF", "#4FD1C5", "#F0B84A", "#FF8A65", "#C39BE8", "#A8C08A"],
  },
  light: {
    bg: "#F4F3EE",
    surface: "#FFFFFF",
    raised: "#E9E8DF",
    accent: "#2F55E0",
    accentStrong: "#1E3FB8",
    ink: "#0F1726",
    muted: "#566070",
    line: "#DBDBD1",
    positive: "#197047",
    negative: "#B03023",
    chart: ["#2F55E0", "#0E7C7B", "#C98A12", "#C0552F", "#7B4B94", "#6B7F5A"],
  },
} as const;

export type BrandTheme = keyof Pick<typeof brand, "dark" | "light">;
