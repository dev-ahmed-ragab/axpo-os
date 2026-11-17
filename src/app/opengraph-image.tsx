import { ImageResponse } from "next/og";

import { APP_CONFIG } from "@/config/app-config";

export const runtime = "edge";
export const alt = "AxpoOS: Next-Gen Enterprise Operating System";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "space-between",
        backgroundColor: "#09090b",
        color: "#fafafa",
        padding: "80px",
        fontFamily: "sans-serif",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "-150px",
          right: "-150px",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(59,130,246,0.15) 0%, rgba(0,0,0,0) 70%)",
        }}
      />
      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        <div
          style={{
            width: "48px",
            height: "48px",
            borderRadius: "12px",
            backgroundColor: "#2563eb",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#ffffff",
            fontSize: "24px",
            fontWeight: 800,
          }}
        >
          A
        </div>
        <span style={{ fontSize: "32px", fontWeight: 700, letterSpacing: "-0.05em" }}>{APP_CONFIG.name}</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <div
          style={{
            fontSize: "64px",
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-0.04em",
            maxWidth: "900px",
          }}
        >
          Enterprise Cloud Operating System & Admin Platform
        </div>
        <div
          style={{
            fontSize: "26px",
            color: "#a1a1aa",
            maxWidth: "800px",
            lineHeight: 1.4,
          }}
        >
          Next.js 16 • React 19 • Tailwind CSS v4 • shadcn/ui
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          borderTop: "1px solid #27272a",
          paddingTop: "24px",
          fontSize: "20px",
          color: "#71717a",
        }}
      >
        <div>Architected & Developed by Ahmed Ragab</div>
        <div>axpo-os.vercel.app</div>
      </div>
    </div>,
    {
      ...size,
    },
  );
}
