import { ImageResponse } from "next/og"
import { profile } from "@/lib/portfolio"

export const alt = `${profile.name}, ${profile.roles.join(" and ")}`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 96,
          background: "radial-gradient(60% 80% at 85% 10%, rgba(251,146,60,.28), transparent 70%), #050506",
          color: "white",
        }}
      >
        <div style={{ fontSize: 30, color: "#fdba74", letterSpacing: 1 }}>{profile.roles.join("  ·  ")}</div>
        <div style={{ marginTop: 20, fontSize: 112, fontWeight: 700, letterSpacing: -4 }}>{profile.name}</div>
        <div style={{ marginTop: 28, fontSize: 30, color: "rgba(255,255,255,.6)" }}>Experience · Projects · Publications · Contact</div>
      </div>
    ),
    size,
  )
}
