// app/opengraph-image.tsx — the social share card for the site.
//
// Generated at build time by next/og (bundled with Next, no new dependency).
// Next wires the result into og:image AND twitter:image automatically, with
// the absolute URL and dimensions crawlers need — which is why neither
// layout.tsx nor page.tsx sets `images` by hand.
//
// Brand tokens are duplicated as literals here because Satori renders this
// outside the Tailwind pipeline and only supports inline styles.

import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

// Rendered on the edge runtime. Besides being the cheaper way to serve an OG
// image, this sidesteps a Windows-only bug in the bundled @vercel/og *node*
// build, which throws "TypeError: Invalid URL" from fileURLToPath while
// prerendering on a Windows dev machine.
export const runtime = "edge";

export const alt = `${siteConfig.name} — Kansas City solar installation, removal, and reinstallation`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const CREAM = "#FFF3E6";
const SUN = "#FFB066";
const OCEAN = "#5AA8CF";
const SKY = "#9FD6F2";
const INK = "#3D352E";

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
          background: `linear-gradient(160deg, ${SKY} 0%, ${CREAM} 55%)`,
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Warm sun glow, echoing the hero */}
        <div
          style={{
            position: "absolute",
            top: -140,
            right: -120,
            width: 460,
            height: 460,
            borderRadius: "50%",
            background: SUN,
            opacity: 0.45,
            display: "flex",
          }}
        />

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              fontSize: 26,
              fontWeight: 700,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: INK,
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                background: SUN,
                display: "flex",
              }}
            />
            {siteConfig.name}
          </div>

          <div
            style={{
              display: "flex",
              marginTop: 44,
              fontSize: 74,
              fontWeight: 800,
              lineHeight: 1.08,
              color: INK,
              maxWidth: 900,
            }}
          >
            Kansas City&apos;s Solar Pros
          </div>

          <div
            style={{
              display: "flex",
              marginTop: 28,
              fontSize: 34,
              lineHeight: 1.35,
              color: INK,
              opacity: 0.78,
              maxWidth: 860,
            }}
          >
            Residential &amp; commercial installation · Panel removal &amp;
            reinstall for roof replacements and insurance claims
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 30,
            fontWeight: 600,
            color: INK,
          }}
        >
          <div style={{ display: "flex", color: OCEAN }}>
            {siteConfig.domain}
          </div>
          <div style={{ display: "flex" }}>{siteConfig.phone}</div>
        </div>
      </div>
    ),
    size,
  );
}
