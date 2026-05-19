import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const title = searchParams.get("title") ?? "moondesignz";
  const sub   = searchParams.get("sub")   ?? "Webdesign Frankfurt";
  const tag   = searchParams.get("tag")   ?? "";

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          background: "#111111",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px 80px",
          fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif",
          position: "relative",
        }}
      >
        {/* Grid lines */}
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 80% 20%, rgba(99,102,241,0.12) 0%, transparent 60%)", display: "flex" }} />

        {/* Logo row */}
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 48 }}>
          <div style={{ width: 52, height: 52, background: "#ffffff", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 26, color: "#111" }}>M</div>
          <span style={{ color: "#ffffff", fontWeight: 800, fontSize: 22, letterSpacing: -0.5 }}>moondesignz</span>
          {tag && (
            <span style={{ background: "rgba(255,255,255,0.1)", color: "#aaa", borderRadius: 100, padding: "4px 14px", fontSize: 13, fontWeight: 600, marginLeft: 8 }}>{tag}</span>
          )}
        </div>

        {/* Title */}
        <div style={{ color: "#ffffff", fontSize: title.length > 40 ? 48 : 58, fontWeight: 900, letterSpacing: -2.5, lineHeight: 1.05, marginBottom: 20, maxWidth: 900 }}>
          {title}
        </div>

        {/* Subtitle */}
        <div style={{ color: "#888888", fontSize: 24, fontWeight: 500, letterSpacing: -0.3 }}>{sub}</div>

        {/* Bottom bar */}
        <div style={{ position: "absolute", bottom: 52, right: 80, display: "flex", alignItems: "center", gap: 24 }}>
          <span style={{ color: "#444", fontSize: 15, fontWeight: 600 }}>moondesignz.eu</span>
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e" }} />
          <span style={{ color: "#444", fontSize: 15 }}>Frankfurt am Main</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
