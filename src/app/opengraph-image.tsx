import { ImageResponse } from "next/og";
import { brand } from "@/lib/brand";

export const alt = "MONTRA · Free fintech dashboard and banking website template";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default function OpengraphImage() {
  const { bg, accent, ink, muted, line } = brand.dark;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: bg,
          color: ink,
          padding: "64px 72px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -160,
            top: -160,
            width: 520,
            height: 520,
            borderRadius: 999,
            border: `1px solid ${line}`,
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -60,
            top: -60,
            width: 320,
            height: 320,
            borderRadius: 999,
            border: `1px solid ${accent}`,
            opacity: 0.35,
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 13,
              background: accent,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: bg,
              fontSize: 22,
              fontWeight: 800,
            }}
          >
            M
          </div>
          <span style={{ fontSize: 24, letterSpacing: "0.22em", fontWeight: 700 }}>
            MONTRA
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              color: muted,
              fontSize: 18,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
            }}
          >
            <div style={{ width: 8, height: 8, borderRadius: 999, background: accent }} />
            Free &amp; open-source fintech template
          </div>
          <div
            style={{
              marginTop: 22,
              fontSize: 78,
              fontWeight: 700,
              letterSpacing: "-0.05em",
              lineHeight: 1,
              maxWidth: 900,
            }}
          >
            Money, minus the noise.
          </div>
          <div style={{ marginTop: 24, color: muted, fontSize: 24, maxWidth: 720 }}>
            Accounts, cards, budgets, payments and business spending in one calm place.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: `1px solid ${line}`,
            paddingTop: 22,
            color: muted,
            fontSize: 17,
          }}
        >
          <span>montra.finance</span>
          <div style={{ display: "flex", gap: 26 }}>
            <span style={{ color: ink }}>Personal</span>
            <span>Business</span>
            <span>Security</span>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
