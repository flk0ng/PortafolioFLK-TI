import { ImageResponse } from "next/og";

import { profile, site } from "@/data/profile";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          background: "#0e100e",
          color: "#e7ece6",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 6, color: "#5aad7c" }}>
          {profile.brand}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 68, lineHeight: 1.05, letterSpacing: -1 }}>Informático</div>
          <div style={{ fontSize: 28, color: "#9aa39a" }}>Desarrollo · Infraestructura · TI</div>
        </div>
        <div style={{ width: 72, height: 4, background: "#c4a27a" }} />
      </div>
    ),
    { ...size },
  );
}
