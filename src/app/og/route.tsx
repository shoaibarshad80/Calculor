import { ImageResponse } from "next/og";

/**
 * Dynamic Open Graph image renderer.
 * Usage: /og?title=Your%20Title  (referenced from per-page metadata)
 * Branded, lightweight, no external assets.
 */
export const runtime = "nodejs";
export const contentType = "image/png";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawTitle = searchParams.get("title") ?? "Free Online Calculators";
  const title = rawTitle.slice(0, 90);

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0f172a",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(16,185,129,0.35) 0%, rgba(16,185,129,0) 45%), radial-gradient(circle at 10% 90%, rgba(20,184,166,0.25) 0%, rgba(20,184,166,0) 40%)",
          padding: "72px",
        }}
      >
        {/* logo row */}
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              background: "linear-gradient(135deg, #10b981, #047857)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 34,
              fontWeight: 700,
              color: "#ffffff",
            }}
          >
            %
          </div>
          <div style={{ display: "flex", fontSize: 40, fontWeight: 800, color: "#ffffff" }}>
            Calc<span style={{ color: "#34d399" }}>Hub</span>
          </div>
        </div>

        {/* title */}
        <div
          style={{
            display: "flex",
            fontSize: title.length > 60 ? 58 : 72,
            fontWeight: 800,
            lineHeight: 1.1,
            color: "#f8fafc",
            letterSpacing: "-0.02em",
            maxWidth: 980,
          }}
        >
          {title}
        </div>

        {/* footer row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            color: "#94a3b8",
            fontSize: 28,
            fontWeight: 500,
          }}
        >
          <div style={{ display: "flex" }}>Free Online Calculators for Everyday Life</div>
          <div style={{ display: "flex", color: "#34d399", fontWeight: 700 }}>calchub.io</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
