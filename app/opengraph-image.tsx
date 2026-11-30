import { ImageResponse } from "next/og";
import { SITE_HOST } from "@/lib/site";
import { profile } from "@/content";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Sahil Dixit: applied AI strategy. Vazaar, Kaal and Mixxx MCP.";

/** Share card. Default font only: a webfont would add a network dependency to the build. */
export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#FFFFFF" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 840,
            height: "100%",
            padding: 72,
          }}
        >
          <div style={{ display: "flex", fontSize: 28, fontWeight: 600, color: "#0F0F0E" }}>
            Sahil Dixit
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 72,
              fontWeight: 750,
              color: "#0F0F0E",
              letterSpacing: -2,
              lineHeight: 1.0,
              maxWidth: 680,
            }}
          >
            {profile.bio[0]}
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 26, color: "#3A3936" }}>
              <div style={{ display: "flex" }}>Slide turnaround from hours to&nbsp;</div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex" }}>about 15 minutes</div>
                <div style={{ display: "flex", height: 2, background: "#B8360F", marginTop: 2 }} />
                <div style={{ display: "flex", height: 2, background: "#B8360F", marginTop: 4 }} />
              </div>
            </div>
            <div style={{ display: "flex", fontSize: 20, color: "#5E5C57", marginTop: 20 }}>
              {SITE_HOST}
            </div>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 20,
            width: 360,
            height: "100%",
            padding: 40,
            background: "#0F0F0E",
          }}
        >
          {["Vazaar", "Kaal", "Mixxx MCP"].map((n) => (
            <div key={n} style={{ display: "flex", fontSize: 34, fontWeight: 700, color: "#F2F1ED" }}>
              {n}
            </div>
          ))}
          <div style={{ display: "flex", fontSize: 20, color: "#ABA79F", marginTop: 16 }}>
            Open to AI strategy roles
          </div>
        </div>
      </div>
    ),
    size,
  );
}
