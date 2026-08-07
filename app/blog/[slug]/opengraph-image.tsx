import { ImageResponse } from "next/og";
import { getAllPosts, getPost, formatDate } from "@/lib/blog";
import { siteConfig } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "DC Solar KC blog post";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

/**
 * Per-post social preview image, rendered at build time in the site's palette.
 * Uses system fonts only — remote font fetches make builds fail offline.
 */
export default function OpengraphImage({
  params,
}: {
  params: { slug: string };
}) {
  const post = getPost(params.slug);
  const title = post?.title ?? siteConfig.name;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FFF3E6",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "16px",
              backgroundColor: "#3D352E",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#FFB066",
              fontSize: "32px",
              fontWeight: 700,
            }}
          >
            ☀
          </div>
          <div
            style={{
              fontSize: "30px",
              fontWeight: 700,
              color: "#3D352E",
              letterSpacing: "-0.5px",
            }}
          >
            {siteConfig.name}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: title.length > 62 ? "60px" : "72px",
            fontWeight: 800,
            lineHeight: 1.12,
            color: "#3D352E",
            letterSpacing: "-1.5px",
          }}
        >
          {title}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: "26px",
            color: "#6B5D4F",
          }}
        >
          <div style={{ display: "flex" }}>
            {post ? formatDate(post.date) : siteConfig.tagline}
          </div>
          <div style={{ display: "flex", color: "#5AA8CF", fontWeight: 600 }}>
            {siteConfig.domain}
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            left: 0,
            bottom: 0,
            width: "1200px",
            height: "14px",
            backgroundColor: "#FFB066",
            display: "flex",
          }}
        />
      </div>
    ),
    size,
  );
}
