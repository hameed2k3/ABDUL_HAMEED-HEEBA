import { ImageResponse } from "next/og";

export const alt = "Nikah Invitation";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// A new image identity keeps the simple artwork separate from the old preview.
export function generateImageMetadata() {
  return [{ id: "nikah-invitation-v2", alt, size, contentType }];
}

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          background: "#f5eddd",
          padding: 35,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
            border: "2px solid #a18450",
            borderRadius: "220px 220px 12px 12px",
            background: "#fbf5e8",
            color: "#68172d",
          }}
        >
          <div style={{ display: "flex", fontSize: 84, letterSpacing: 1 }}>
            Nikah Invitation
          </div>
        </div>
      </div>
    ),
    size,
  );
}
