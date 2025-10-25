import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "Agentic AI Caller";

export default function ogImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          padding: "120px",
          background:
            "linear-gradient(135deg, #0f172a 0%, #1d4ed8 50%, #fb923c 100%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            fontSize: 32,
            fontWeight: 600,
            padding: "10px 22px",
            borderRadius: "999px",
            backgroundColor: "rgba(15, 23, 42, 0.6)",
            border: "1px solid rgba(241, 245, 249, 0.45)",
            marginBottom: 32,
          }}
        >
          Agentic AI Caller
        </div>
        <h1
          style={{
            fontSize: 72,
            lineHeight: 1.05,
            margin: 0,
            maxWidth: "820px",
            fontWeight: 700,
          }}
        >
          Autonomous voice agents that sell, schedule, and take payments for you.
        </h1>
        <p
          style={{
            fontSize: 30,
            marginTop: 28,
            maxWidth: "760px",
            color: "rgba(241, 245, 249, 0.92)",
            fontWeight: 400,
          }}
        >
          Scale revenue across any business vertical with compliant AI calls
          connected to your payment stack.
        </p>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    },
  );
}
