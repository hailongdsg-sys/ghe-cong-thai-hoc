import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Home.hero" });

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#f8f5f0",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background: "#1e293b",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width={30} height={30} viewBox="0 0 24 24">
              <path
                fill="#f8f5f0"
                d="M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6.17A2.99 2.99 0 0 1 20 13v4a1 1 0 0 1-1 1h-.09A2.5 2.5 0 0 1 14.5 20h-5a2.5 2.5 0 0 1-4.41-2H5a1 1 0 0 1-1-1v-4a3 3 0 0 1 2-2.83Zm2 1v5h8V5Zm-1 7a1 1 0 0 0-1 1v3h12v-3a1 1 0 0 0-1-1Z"
              />
            </svg>
          </div>
          <div style={{ fontSize: 32, color: "#1e293b", fontWeight: 700 }}>
            Đông Sài Gòn
          </div>
        </div>
        <div
          style={{
            marginTop: 48,
            fontSize: 56,
            fontWeight: 700,
            color: "#1e293b",
            lineHeight: 1.15,
            maxWidth: 900,
          }}
        >
          {t("title").replace("\n", " ")}
        </div>
        <div
          style={{
            marginTop: 24,
            fontSize: 26,
            color: "#5b6472",
            maxWidth: 820,
          }}
        >
          {t("eyebrow")}
        </div>
      </div>
    ),
    { ...size }
  );
}
