import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "FireClip — Clip every moment with AI and precision";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background:
            "radial-gradient(110% 80% at 85% 100%, rgba(242, 110, 36, 0.36) 0%, rgba(242, 110, 36, 0.08) 42%, #111111 78%)",
          backgroundColor: "#111111",
          color: "#F4F4F5",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        {/* Top brand row */}
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              width: "68px",
              height: "68px",
              borderRadius: "18px",
              background: "linear-gradient(135deg, #FF8A3D 0%, #E05A14 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="36" height="36" viewBox="0 0 64 64">
              <path d="M22 15L48 32L22 49V15Z" fill="#111111" />
              <path
                d="M12 21L21 28M12 43L21 36"
                stroke="#111111"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div style={{ display: "flex", fontSize: "40px", fontWeight: 700, letterSpacing: "-0.04em" }}>
            <span style={{ color: "#F4F4F5" }}>Fire</span>
            <span style={{ color: "#F26E24" }}>Clip</span>
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "74px",
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: "-0.04em",
            }}
          >
            <span>Clip every moment</span>
            <span style={{ color: "#F26E24" }}>with AI and precision.</span>
          </div>
          <div style={{ fontSize: "26px", color: "#A1A1AA", fontWeight: 400 }}>
            Live stream clipping  ·  11 caption styles  ·  1080p MP4 exports
          </div>
        </div>

        {/* Bottom strip */}
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          {["YouTube", "Twitch", "Kick", "Reels", "TikTok"].map((p) => (
            <div
              key={p}
              style={{
                padding: "8px 20px",
                borderRadius: "999px",
                backgroundColor: "rgba(255,255,255,0.08)",
                fontSize: "19px",
                color: "#E4E4E7",
              }}
            >
              {p}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
