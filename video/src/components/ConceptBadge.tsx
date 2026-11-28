import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { headingFont } from "../fonts";

type ConceptBadgeProps = {
  readonly label: string;
  readonly tone?: "blue" | "red" | "emerald" | "gold";
};

export const ConceptBadge: React.FC<ConceptBadgeProps> = ({
  label,
  tone = "blue",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const palette =
    tone === "red"
      ? {
          bg: "rgba(127, 29, 29, 0.85)",
          border: "#EF4444",
          dot: "#F87171",
          text: "#FEF2F2",
        }
      : tone === "emerald"
        ? {
            bg: "rgba(6, 78, 59, 0.85)",
            border: "#10B981",
            dot: "#34D399",
            text: "#ECFDF5",
          }
        : tone === "gold"
          ? {
              bg: "rgba(120, 53, 15, 0.85)",
              border: "#F59E0B",
              dot: "#FBBF24",
              text: "#FFFBEB",
            }
          : {
              bg: "rgba(15, 29, 64, 0.86)",
              border: "#38BDF8",
              dot: "#38BDF8",
              text: "#F0F9FF",
            };

  const enterScale = interpolate(frame, [0, Math.round(fps * 0.45)], [0.85, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.6)),
  });

  const enterOpacity = interpolate(frame, [0, Math.round(fps * 0.35)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 46,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        opacity: enterOpacity,
        scale: `${enterScale}`,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "12px 30px",
          borderRadius: 999,
          backgroundColor: palette.bg,
          border: `2.5px solid ${palette.border}`,
          boxShadow: "0 10px 30px rgba(2, 6, 23, 0.45)",
          fontFamily: headingFont,
          fontSize: 28,
          fontWeight: 800,
          letterSpacing: 1.5,
          color: palette.text,
        }}
      >
        <div
          style={{
            width: 14,
            height: 14,
            borderRadius: "50%",
            backgroundColor: palette.dot,
          }}
        />
        <span>{label}</span>
      </div>
    </div>
  );
};
