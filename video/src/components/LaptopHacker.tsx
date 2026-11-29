import React from "react";
import { Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { headingFont, monoFont } from "../fonts";
import { CIPHERTEXT_MESSAGE } from "./PhoneMockup";

type LaptopState = "idle" | "scanning" | "intercepted" | "error";

type LaptopHackerProps = {
  readonly state: LaptopState;
  readonly radarActive?: boolean;
  readonly scanningProgress?: number; // 0..1
  readonly shakeIntensity?: number; // 0..1
  readonly scale?: number;
  readonly style?: React.CSSProperties;
};

const BASE_W = 540;
const BASE_H = 380;

export const LaptopHacker: React.FC<LaptopHackerProps> = ({
  state,
  radarActive = false,
  scanningProgress = 0,
  shakeIntensity = 0,
  scale = 0.78,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const shakeX =
    shakeIntensity > 0 ? Math.sin(frame * 1.9) * 14 * shakeIntensity : 0;
  const shakeY =
    shakeIntensity > 0 ? Math.cos(frame * 2.5) * 7 * shakeIntensity : 0;

  const radarPhase = (frame / (fps * 1.4)) % 1;
  const radarPhase2 = ((frame + fps * 0.7) / (fps * 1.4)) % 1;

  return (
    <div
      style={{
        position: "relative",
        width: BASE_W * scale,
        height: BASE_H * scale,
        translate: `${shakeX}px ${shakeY}px`,
        ...style,
      }}
    >
      {/* Pulsing Red Radar Rings */}
      {radarActive ? (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "38%",
            width: 0,
            height: 0,
            pointerEvents: "none",
          }}
        >
          {[radarPhase, radarPhase2].map((phase, idx) => (
            <div
              key={idx}
              style={{
                position: "absolute",
                width: 440,
                height: 440,
                marginLeft: -220,
                marginTop: -220,
                borderRadius: "50%",
                border: "4px solid #EF4444",
                scale: `${0.35 + phase * 0.95}`,
                opacity: (1 - phase) * 0.65,
              }}
            />
          ))}
        </div>
      ) : null}

      <div
        style={{
          position: "relative",
          width: BASE_W,
          height: BASE_H,
          scale: `${scale}`,
          transformOrigin: "top left",
        }}
      >
        {/* Mysterious hooded silhouette peeking behind laptop lid */}
        <Img
          src={staticFile("assets/icons/hacker-mysterious.png")}
          style={{
            position: "absolute",
            left: 196,
            top: -112 + Math.sin((frame / fps) * 2.2) * 3,
            width: 148,
            height: 148,
            objectFit: "contain",
            pointerEvents: "none",
          }}
        />

        <Img
          src={staticFile("assets/icons/laptop-red.png")}
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: BASE_W,
            height: BASE_H,
            objectFit: "contain",
          }}
        />

        {/* Screen Overlay Area inside laptop-red.png */}
        <div
          style={{
            position: "absolute",
            left: 79,
            top: 34,
            width: 382,
            height: 236,
            borderRadius: 10,
            backgroundColor: "rgba(15, 23, 42, 0.9)",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: 18,
            gap: 10,
            fontFamily: headingFont,
          }}
        >
          {state === "idle" ? (
            <span
              style={{
                color: "#FCA5A5",
                fontSize: 21,
                fontWeight: 700,
                letterSpacing: 1.5,
              }}
            >
              PENYADAP MISTERIUS...
            </span>
          ) : null}

          {state === "scanning" ? (
            <span
              style={{
                color: "#F87171",
                fontSize: 22,
                fontWeight: 800,
                letterSpacing: 1.5,
              }}
            >
              MEMINDAI PAKET...
            </span>
          ) : null}

          {state === "intercepted" ? (
            <>
              <Img
                src={staticFile("assets/icons/eye-open.png")}
                style={{ width: 84, height: 56, objectFit: "contain" }}
              />
              <span
                style={{
                  color: "#FCA5A5",
                  fontSize: 17,
                  fontWeight: 700,
                }}
              >
                BERHASIL DIINTIP!
              </span>
              <span
                style={{
                  fontFamily: monoFont,
                  color: "#FFFFFF",
                  backgroundColor: "rgba(239, 68, 68, 0.35)",
                  padding: "6px 14px",
                  borderRadius: 10,
                  border: "2px solid #EF4444",
                  fontSize: 20,
                  fontWeight: 700,
                }}
              >
                &quot;Resep Krabby Patty&quot;
              </span>
            </>
          ) : null}

          {state === "error" ? (
            <>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Img
                  src={staticFile("assets/icons/warning-error.png")}
                  style={{ width: 52, height: 52 }}
                />
                <span
                  style={{
                    color: "#EF4444",
                    fontSize: 22,
                    fontWeight: 800,
                    letterSpacing: 1,
                  }}
                >
                  ERROR / UNREADABLE
                </span>
              </div>
              <span
                style={{
                  fontFamily: monoFont,
                  color: "#94A3B8",
                  backgroundColor: "rgba(30, 41, 59, 0.9)",
                  padding: "8px 14px",
                  borderRadius: 8,
                  border: "2px solid #EF4444",
                  fontSize: 20,
                  fontWeight: 700,
                }}
              >
                {CIPHERTEXT_MESSAGE}
              </span>
            </>
          ) : null}

          {/* Red Scanning Bar */}
          {state === "scanning" || (scanningProgress > 0 && scanningProgress < 1) ? (
            <div
              style={{
                position: "absolute",
                left: 0,
                top: `${scanningProgress * 100}%`,
                width: "100%",
                height: 6,
                backgroundColor: "#EF4444",
                boxShadow: "0 0 18px 4px rgba(239, 68, 68, 0.85)",
              }}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
};
