import { ImageResponse } from "next/og";
import { personal } from "@/data/personal";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 96,
        width: "100%",
        height: "100%",
        background: "#faf9f6",
        color: "#18181b",
        fontSize: 44,
        borderLeft: "24px solid #8b5cf6",
      }}
    >
      <span style={{ fontSize: 110 }}>{personal.name}</span>
      <span style={{ color: "#6d28d9", marginBottom: 60 }}>
        {personal.school}
      </span>
      {personal.degree}
    </div>,
  );
}
