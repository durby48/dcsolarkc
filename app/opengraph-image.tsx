// app/opengraph-image.tsx — the social share card for the site.
//
// Generated at build time by next/og (bundled with Next, no new dependency).
// Next wires the result into og:image AND twitter:image automatically, with
// the absolute URL and dimensions crawlers need — which is why neither
// layout.tsx nor page.tsx sets `images` by hand.
//
// Brand tokens are duplicated as literals here because Satori renders this
// outside the Tailwind pipeline and only supports inline styles. They mirror
// the truck-wrap palette in tailwind.config.ts: cream-on-evergreen, with the
// sage + gold double stripe from the truck bed.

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

const EVERGREEN = "#1F4D36";
const DEEP = "#123324";
const SAGE = "#6E8F58";
const GOLD_LIGHT = "#C9A55C";
const CREAM = "#F6F0E1";

// Reverse (cream + gold) lockup from the brand pack. viewBox 974.40 x 395.40.
const LOGO_W = 380;
const LOGO_H = Math.round((LOGO_W * 395.4) / 974.4);

export default async function OpengraphImage() {
  const logoSvg = await fetch(
    new URL("../public/brand/dc-solar-full-reverse-cream-gold.svg", import.meta.url),
  ).then((res) => res.text());
  const logoSrc = `data:image/svg+xml;base64,${btoa(logoSvg)}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          position: "relative",
          background: `linear-gradient(165deg, ${EVERGREEN} 0%, ${EVERGREEN} 55%, ${DEEP} 100%)`,
          padding: "56px 80px 104px",
          fontFamily: "sans-serif",
          overflow: "hidden",
        }}
      >
        {/* Soft gold sun glow */}
        <div
          style={{
            position: "absolute",
            top: -260,
            right: -220,
            width: 720,
            height: 720,
            backgroundImage: `radial-gradient(circle closest-side, rgba(201,165,92,0.28), rgba(201,165,92,0))`,
            display: "flex",
          }}
        />

        {/* Diagonal sage + gold double stripe (the truck-bed stripe) */}
        <div
          style={{
            position: "absolute",
            left: -100,
            bottom: 34,
            width: 1400,
            display: "flex",
            flexDirection: "column",
            transform: "rotate(-2.5deg)",
          }}
        >
          <div style={{ display: "flex", height: 12, background: SAGE }} />
          <div style={{ display: "flex", height: 8 }} />
          <div style={{ display: "flex", height: 18, background: GOLD_LIGHT }} />
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img src={logoSrc} width={LOGO_W} height={LOGO_H} />

          <div
            style={{
              display: "flex",
              marginTop: 26,
              fontSize: 68,
              fontWeight: 800,
              lineHeight: 1.08,
              color: CREAM,
              maxWidth: 960,
            }}
          >
            Kansas City&apos;s Solar Pros
          </div>

          <div
            style={{
              display: "flex",
              marginTop: 18,
              fontSize: 30,
              lineHeight: 1.35,
              color: CREAM,
              opacity: 0.82,
              maxWidth: 940,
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
            color: CREAM,
          }}
        >
          <div style={{ display: "flex", color: GOLD_LIGHT }}>
            {siteConfig.domain}
          </div>
          <div style={{ display: "flex" }}>{siteConfig.phone}</div>
        </div>
      </div>
    ),
    size,
  );
}
