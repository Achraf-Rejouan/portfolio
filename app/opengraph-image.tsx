import { ImageResponse } from "next/server";

// Link-preview card (LinkedIn, Slack, X, WhatsApp all want ~1200×630). Replaces
// the old square photoMe.png, which those scrapers cropped or demoted.
//
// Palette is duplicated as literals on purpose: this renders through Satori at
// build time, which has no DOM and cannot read the CSS token layer. It is the
// one sanctioned exception to "no hardcoded hex" — kept in sync with the light
// theme in app/globals.css by hand. The card renders in the built-in Noto Sans,
// not Familjen Grotesk; the composition, not the typeface, carries it.

export const runtime = "nodejs";
export const alt =
  "Achraf Rejouan — Full-Stack Developer. Symfony, Laravel, Spring Boot and TypeScript, with backends verified under failure.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PAPER = "#F7F6F3";
const INK = "#161616";
const INK_MUTED = "#57534E";
const INK_FAINT = "#6B645F";
const ACCENT = "#2340D6";
const RULE = "rgba(22,22,22,0.16)";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: PAPER,
          color: INK,
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        {/* top meta row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 21,
            letterSpacing: 3,
            color: INK_FAINT,
          }}
        >
          <span>PORTFOLIO</span>
          <span>ACHRAFREJOUAN.VERCEL.APP</span>
        </div>

        {/* statement */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", width: 76, height: 6, backgroundColor: ACCENT, marginBottom: 30 }} />
          <div
            style={{
              display: "flex",
              fontSize: 120,
              fontWeight: 700,
              letterSpacing: -4,
              lineHeight: 1,
            }}
          >
            Achraf Rejouan
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 26,
              fontSize: 33,
              color: INK_MUTED,
            }}
          >
            Full-stack — Symfony · Laravel · Spring Boot · TypeScript
          </div>
        </div>

        {/* bottom row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: `1px solid ${RULE}`,
            paddingTop: 28,
            fontSize: 24,
          }}
        >
          <span>Full-Stack Developer</span>
          <span style={{ color: INK_FAINT }}>Tunisia</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
