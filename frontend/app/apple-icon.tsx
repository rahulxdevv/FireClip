import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "44px",
          background: "linear-gradient(135deg, #FF8A3D 0%, #E05A14 100%)",
        }}
      >
        <svg width="112" height="112" viewBox="0 0 64 64">
          <path
            d="M23 17.5C23 15.6 25.1 14.4 26.8 15.4L47.5 29.9C49 30.9 49 33.1 47.5 34.1L26.8 48.6C25.1 49.6 23 48.4 23 46.5V17.5Z"
            fill="#111111"
          />
          <path
            d="M15 22L23 28.5M15 42L23 35.5"
            stroke="#111111"
            strokeWidth="3.8"
            strokeLinecap="round"
          />
        </svg>
      </div>
    ),
    { ...size },
  );
}
