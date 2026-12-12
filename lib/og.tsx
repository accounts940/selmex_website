import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

/**
 * Branded 1200×630 share card (WhatsApp, LinkedIn, Facebook, X, Google).
 * Rendered once at build time from files in public/images/og.
 */
export const ogSize = { width: 1200, height: 630 };

const dataUrl = async (file: string, mime: string) =>
  `data:${mime};base64,${(await readFile(join(process.cwd(), "public", "images", "og", file))).toString("base64")}`;

export async function ogCard({ kicker, title, sub, image }: { kicker: string; title: string; sub: string; image: string }) {
  const [logo, product] = await Promise.all([dataUrl("logo.png", "image/png"), dataUrl(`${image}.jpg`, "image/jpeg")]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#eef0f6" }}>
        {/* left: navy brand panel */}
        <div
          style={{
            width: 680,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "56px 60px",
            color: "white",
            backgroundImage: "linear-gradient(135deg, #10124a 0%, #191c68 55%, #2e3192 100%)",
          }}
        >
          <div style={{ display: "flex" }}>
            <div style={{ display: "flex", background: "white", borderRadius: 14, padding: "12px 18px" }}>
              <img src={logo} width={210} height={80} style={{ objectFit: "contain" }} />
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 22, letterSpacing: 4, textTransform: "uppercase", color: "#ff6b70", fontWeight: 700 }}>
              {kicker}
            </div>
            <div style={{ display: "flex", marginTop: 16, fontSize: title.length > 28 ? 54 : 64, fontWeight: 800, lineHeight: 1.05 }}>{title}</div>
            <div style={{ display: "flex", marginTop: 22, fontSize: 26, color: "rgba(255,255,255,0.72)", lineHeight: 1.35 }}>{sub}</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", fontSize: 22, color: "rgba(255,255,255,0.8)" }}>
            <div style={{ display: "flex", width: 44, height: 4, background: "#e1232b", marginRight: 16 }} />
            Since 1967 · Bahadurgarh, India · foamtapes.in
          </div>
        </div>
        {/* right: product */}
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
          <img src={product} width={520} height={520} style={{ objectFit: "cover" }} />
        </div>
      </div>
    ),
    ogSize,
  );
}
