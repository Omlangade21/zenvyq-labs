import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { brand, brandGradient } from "@/design/tokens";
export const alt = "Zenvyq Labs: Build Better. Automate Smarter.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default async function Image() {
  const logo = `data:image/png;base64,${(await readFile(path.join(process.cwd(), "public/brand/zenvyq-logo.png"))).toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: brand.navy, color: brand.white }}>
        <div style={{ display: "flex", height: 8, width: "100%", backgroundImage: brandGradient }} />
        <div style={{ display: "flex", flex: 1, alignItems: "center", justifyContent: "space-between", padding: "0 80px" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 34, color: brand.ice }}>Zenvyq Labs</div>
            <div style={{ display: "flex", fontSize: 76, fontWeight: 600, marginTop: 24, lineHeight: 1.06, maxWidth: 640 }}>Build Better. Automate Smarter.</div>
            <div style={{ display: "flex", fontSize: 30, marginTop: 28, color: brand.ice }}>Websites, AI solutions, automation and custom software</div>
          </div>
          {/* Satori renders plain <img>; next/image is not available inside ImageResponse. */}
          <img src={logo} width={300} height={300} alt="" />
        </div>
      </div>
    ),
    size,
  );
}
