import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";

export type Point2D = {
  readonly x: number;
  readonly y: number;
};

export const evalCubicBezier = (
  p0: Point2D,
  p1: Point2D,
  p2: Point2D,
  p3: Point2D,
  t: number,
): Point2D => {
  const u = 1 - t;
  return {
    x:
      u * u * u * p0.x +
      3 * u * u * t * p1.x +
      3 * u * t * t * p2.x +
      t * t * t * p3.x,
    y:
      u * u * u * p0.y +
      3 * u * u * t * p1.y +
      3 * u * t * t * p2.y +
      t * t * t * p3.y,
  };
};

type NetworkCurveProps = {
  readonly d: string;
  readonly color?: string;
  readonly strokeWidth?: number;
  readonly dashSpeed?: number;
  readonly opacity?: number;
};

export const NetworkCurve: React.FC<NetworkCurveProps> = ({
  d,
  color = "#38BDF8",
  strokeWidth = 5,
  dashSpeed = -2.5,
  opacity = 0.75,
}) => {
  const frame = useCurrentFrame();
  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeDasharray="16 14"
      strokeDashoffset={frame * dashSpeed}
      strokeLinecap="round"
      opacity={opacity}
    />
  );
};

type MotionCapsuleProps = {
  readonly p0: Point2D;
  readonly p1: Point2D;
  readonly p2: Point2D;
  readonly p3: Point2D;
  readonly progress: number;
  readonly variant: "encrypted" | "plaintext";
  readonly scale?: number;
  readonly opacity?: number;
};

export const MotionPacket: React.FC<MotionCapsuleProps> = ({
  p0,
  p1,
  p2,
  p3,
  progress,
  variant,
  scale = 0.65,
  opacity = 1,
}) => {
  const clamped = Math.max(0, Math.min(1, progress));
  const trails = [0.06, 0.04, 0.02, 0];

  if (opacity <= 0.01) {
    return null;
  }

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity }}>
      {trails.map((offset, idx) => {
        const t = Math.max(0, clamped - offset);
        const pt = evalCubicBezier(p0, p1, p2, p3, t);
        const isHead = offset === 0;
        const alpha = isHead ? 1 : 0.14 + idx * 0.1;

        if (variant === "encrypted") {
          const w = 280 * scale;
          const h = 140 * scale;
          return (
            <Img
              key={idx}
              src={staticFile("assets/icons/capsule-encrypted.png")}
              style={{
                position: "absolute",
                left: pt.x - w / 2,
                top: pt.y - h / 2,
                width: w,
                height: h,
                opacity: alpha,
                scale: isHead ? "1" : `${0.82 + idx * 0.04}`,
              }}
            />
          );
        }

        const bw = 136 * scale;
        const bh = 68 * scale;
        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: pt.x - bw / 2,
              top: pt.y - bh / 2,
              width: bw,
              height: bh,
              borderRadius: 16,
              backgroundColor: "#EF4444",
              border: "3px solid #FCA5A5",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#FFFFFF",
              fontSize: 20 * scale,
              fontWeight: 800,
              opacity: alpha,
              boxShadow: isHead ? "0 8px 24px rgba(239, 68, 68, 0.55)" : "none",
            }}
          >
            RESEP
          </div>
        );
      })}
    </div>
  );
};

export const ParticleBurst: React.FC<{
  readonly cx: number;
  readonly cy: number;
  readonly progress: number; // 0..1
  readonly color?: string;
  readonly secondaryColor?: string;
  readonly radius?: number;
}> = ({
  cx,
  cy,
  progress,
  color = "#38BDF8",
  secondaryColor = "#FBBF24",
  radius = 120,
}) => {
  if (progress <= 0 || progress >= 1) {
    return null;
  }

  const count = 12;
  const opacity = 1 - progress;

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {Array.from({ length: count }).map((_, idx) => {
        const angle = (idx / count) * Math.PI * 2;
        const dist = radius * Math.pow(progress, 0.65);
        const px = cx + Math.cos(angle) * dist;
        const py = cy + Math.sin(angle) * dist;
        const dotSize = (1 - progress * 0.65) * 14;
        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: px - dotSize / 2,
              top: py - dotSize / 2,
              width: dotSize,
              height: dotSize,
              borderRadius: "50%",
              backgroundColor: idx % 2 === 0 ? color : secondaryColor,
              opacity,
            }}
          />
        );
      })}
    </div>
  );
};

export const RoutingRipple: React.FC<{
  readonly cx: number;
  readonly cy: number;
  readonly active: boolean;
  readonly color?: string;
}> = ({ cx, cy, active, color = "#34D399" }) => {
  const frame = useCurrentFrame();

  if (!active) {
    return null;
  }

  const period = 72;
  const phases = [(frame % period) / period, ((frame + period / 2) % period) / period];

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {phases.map((phase, idx) => (
        <div
          key={idx}
          style={{
            position: "absolute",
            left: cx - 150,
            top: cy - 150,
            width: 300,
            height: 300,
            borderRadius: "50%",
            border: `3px solid ${color}`,
            scale: `${0.42 + phase * 0.85}`,
            opacity: (1 - phase) * 0.55,
          }}
        />
      ))}
    </div>
  );
};
