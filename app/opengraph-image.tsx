import { ImageResponse } from "next/og";

export const alt = "DH — Desire Harmony. Premium men's fashion. Desire, in harmony.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "64px",
          backgroundColor: "#ffffff",
          color: "#171717",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            fontSize: 12,
            letterSpacing: 5,
            textTransform: "uppercase",
          }}
        >
          <div style={{ display: "flex", alignItems: "baseline", gap: 18 }}>
            <span style={{ fontSize: 40, letterSpacing: 5 }}>DH</span>
            <span style={{ fontSize: 10, letterSpacing: 8, color: "#555555" }}>
              Desire Harmony
            </span>
          </div>
          <span style={{ fontSize: 10, letterSpacing: 6, color: "#555555" }}>
            Chapter One · 2026
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <span
            style={{
              fontSize: 12,
              letterSpacing: 7,
              textTransform: "uppercase",
              color: "#555555",
            }}
          >
            Premium menswear · Made in India
          </span>
          <span
            style={{
              marginTop: 22,
              fontSize: 104,
              lineHeight: 0.95,
              letterSpacing: -4,
            }}
          >
            Desire, in harmony.
          </span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #e5e5e5",
            paddingTop: 22,
            fontSize: 11,
            letterSpacing: 5,
            textTransform: "uppercase",
            color: "#555555",
          }}
        >
          <span>Modern luxury · Timeless style</span>
          <span>desireharmony.com</span>
        </div>

        <div
          style={{
            position: "absolute",
            top: 100,
            right: -150,
            width: 430,
            height: 430,
            border: "1px solid rgba(23,23,23,0.12)",
            borderRadius: 9999,
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 100,
            right: -30,
            width: 430,
            height: 430,
            border: "1px solid rgba(23,23,23,0.12)",
            borderRadius: 9999,
          }}
        />
      </div>
    ),
    size,
  );
}
