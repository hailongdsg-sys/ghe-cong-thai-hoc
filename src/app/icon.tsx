import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#1e293b",
          borderRadius: 16,
        }}
      >
        <svg width="36" height="36" viewBox="0 0 24 24">
          <path
            fill="#f8f5f0"
            d="M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6.17A2.99 2.99 0 0 1 20 13v4a1 1 0 0 1-1 1h-.09A2.5 2.5 0 0 1 14.5 20h-5a2.5 2.5 0 0 1-4.41-2H5a1 1 0 0 1-1-1v-4a3 3 0 0 1 2-2.83Zm2 1v5h8V5Zm-1 7a1 1 0 0 0-1 1v3h12v-3a1 1 0 0 0-1-1Z"
          />
        </svg>
      </div>
    ),
    { ...size }
  );
}
