import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const OG_IMAGE_SIZE = {
  width: 1200,
  height: 630,
};

export const OG_CONTENT_TYPE = "image/png";

interface OgImageProps {
  badge?: string;
  title: string;
  description: string;
  footerNote?: string;
}

export function renderOgImage({
  badge = "Cours gratuits & illustrés",
  title,
  description,
  footerNote = "Microsoft Excel & VBA · Guide pratique en français",
}: OgImageProps): ImageResponse {
  const domain = siteConfig.url.replace(/^https?:\/\//, "");
  const titleFontSize = title.length > 52 ? 46 : title.length > 36 ? 54 : 62;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FFFFFF",
          padding: "56px 64px",
          fontFamily: "sans-serif",
          position: "relative",
          borderTop: "14px solid #217346",
        }}
      >
        {/* Top bar: brand + badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "6px",
                backgroundColor: "#217346",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#FFFFFF",
                fontSize: "26px",
                fontWeight: 800,
              }}
            >
              X
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
              }}
            >
              <span
                style={{
                  fontSize: "28px",
                  fontWeight: 800,
                  color: "#185C37",
                  letterSpacing: "-0.02em",
                }}
              >
                {siteConfig.name.toUpperCase()}
              </span>
              <span
                style={{
                  fontSize: "16px",
                  color: "#526058",
                }}
              >
                {domain}
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              backgroundColor: "#EBF4EE",
              border: "1px solid #C6DFCE",
              color: "#185C37",
              padding: "10px 20px",
              borderRadius: "6px",
              fontSize: "20px",
              fontWeight: 700,
            }}
          >
            {badge}
          </div>
        </div>

        {/* Center content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "22px",
            maxWidth: "1040px",
          }}
        >
          <div
            style={{
              fontSize: `${titleFontSize}px`,
              fontWeight: 800,
              color: "#1A241E",
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#4A5A51",
              lineHeight: 1.4,
            }}
          >
            {description.length > 165
              ? `${description.slice(0, 162)}...`
              : description}
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid #E3E9E4",
            paddingTop: "22px",
            width: "100%",
          }}
        >
          <span
            style={{
              fontSize: "20px",
              color: "#526058",
              fontWeight: 600,
            }}
          >
            {footerNote}
          </span>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <span
              style={{
                fontSize: "18px",
                fontWeight: 700,
                color: "#217346",
                backgroundColor: "#F2F7F4",
                padding: "6px 14px",
                borderRadius: "4px",
                border: "1px solid #CBE0D2",
              }}
            >
              =SOMME()
            </span>
            <span
              style={{
                fontSize: "18px",
                fontWeight: 700,
                color: "#217346",
                backgroundColor: "#F2F7F4",
                padding: "6px 14px",
                borderRadius: "4px",
                border: "1px solid #CBE0D2",
              }}
            >
              RECHERCHEX
            </span>
            <span
              style={{
                fontSize: "18px",
                fontWeight: 700,
                color: "#217346",
                backgroundColor: "#F2F7F4",
                padding: "6px 14px",
                borderRadius: "4px",
                border: "1px solid #CBE0D2",
              }}
            >
              VBA
            </span>
          </div>
        </div>
      </div>
    ),
    {
      ...OG_IMAGE_SIZE,
    }
  );
}
