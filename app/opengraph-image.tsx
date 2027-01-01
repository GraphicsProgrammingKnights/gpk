import { ImageResponse } from "next/og";

export const alt = "Graphics Programming Knights, the computer graphics club at UCF";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function SocialImage() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        padding: 84,
        background: "linear-gradient(120deg, #080808 40%, #35164a)",
        color: "#eaeaea",
        fontWeight: 700,
      }}
    >
      <span style={{ color: "#c47bff", fontSize: 36 }}>UCF Computer Graphics Club</span>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 116, lineHeight: 1, marginTop: 32 }}>
        <span>Graphics</span>
        <span>Programming</span>
        <span>Knights</span>
      </div>
    </div>,
    size,
  );
}
