import React from "react";
import { Img, staticFile } from "remotion";
import { headingFont, monoFont } from "../fonts";

export const PLAINTEXT_MESSAGE =
  "Nak, resep Krabby Patty: daging segar & saus spesial!";
export const CIPHERTEXT_MESSAGE = "#9x!Q7@mP2$vL8*kR4";
const SCRAMBLE_POOL = "!@#$%^&*0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

/**
 * Deterministic procedural text scrambler for Frame-by-Frame E2EE illustration.
 * progress = 0 -> plainText, progress = 1 -> cipherText.
 */
export const scrambleText = (
  sourceText: string,
  targetText: string,
  progress: number,
  seed: number,
): string => {
  const clamped = Math.max(0, Math.min(1, progress));
  if (clamped <= 0) {
    return sourceText;
  }
  if (clamped >= 1) {
    return targetText;
  }

  const len = Math.round(
    sourceText.length + (targetText.length - sourceText.length) * clamped,
  );
  let out = "";
  for (let i = 0; i < len; i++) {
    const settlePoint = (i + 1) / (len + 1);
    if (clamped > settlePoint + 0.25) {
      out += targetText[i] ?? "";
    } else if (clamped < settlePoint - 0.35 && i < sourceText.length) {
      out += sourceText[i];
    } else {
      const idx = Math.abs((seed * 31 + i * 17) % SCRAMBLE_POOL.length);
      out += SCRAMBLE_POOL[idx];
    }
  }
  return out;
};

export type PhoneMessageMode =
  | "idle"
  | "typewriter"
  | "plaintext"
  | "scrambling"
  | "ciphertext"
  | "reverse-scrambling"
  | "decrypted";

type PhoneMockupProps = {
  readonly owner: "krabs" | "spongebob";
  readonly mode: PhoneMessageMode;
  readonly progress?: number; // 0..1 for typewriter / scrambling
  readonly scrambleSeed?: number;
  readonly badgeLabel?: string;
  readonly badgeTone?: "red" | "blue" | "emerald" | "neutral";
  readonly bubbleScaleX?: number;
  readonly bubbleScaleY?: number;
  readonly showLock?: "closed" | "open" | null;
  readonly showCheckBadge?: boolean;
  readonly checkScale?: number;
  readonly lockScale?: number;
  readonly lockRotateDeg?: number;
  readonly scale?: number;
  readonly style?: React.CSSProperties;
};

const BASE_W = 440;
const BASE_H = 820;
const SCREEN_LEFT = 32;
const SCREEN_TOP = 76;
const SCREEN_W = 376;
const SCREEN_H = 668;

export const PhoneMockup: React.FC<PhoneMockupProps> = ({
  owner,
  mode,
  progress = 1,
  scrambleSeed = 0,
  badgeLabel,
  badgeTone = "blue",
  bubbleScaleX = 1,
  bubbleScaleY = 1,
  showLock = null,
  showCheckBadge = false,
  checkScale = 1,
  lockScale = 1,
  lockRotateDeg = 0,
  scale = 0.62,
  style,
}) => {
  const isSender = owner === "krabs";
  const avatarSrc = isSender
    ? staticFile("assets/icons/avatar-krabs.png")
    : staticFile("assets/icons/avatar-spongebob.png");
  const ownerName = isSender ? "Tuan Krabs (Pengirim)" : "SpongeBob (Penerima)";

  let displayedText = "";
  let isCipherStyle = false;
  let showIllustrationNote = false;

  if (mode === "typewriter") {
    const count = Math.floor(
      Math.max(0, Math.min(1, progress)) * PLAINTEXT_MESSAGE.length,
    );
    displayedText = PLAINTEXT_MESSAGE.slice(0, count);
  } else if (mode === "plaintext" || mode === "decrypted") {
    displayedText = PLAINTEXT_MESSAGE;
  } else if (mode === "scrambling") {
    displayedText = scrambleText(
      PLAINTEXT_MESSAGE,
      CIPHERTEXT_MESSAGE,
      progress,
      scrambleSeed,
    );
    isCipherStyle = progress > 0.25;
    showIllustrationNote = progress > 0.3;
  } else if (mode === "ciphertext") {
    displayedText = CIPHERTEXT_MESSAGE;
    isCipherStyle = true;
    showIllustrationNote = true;
  } else if (mode === "reverse-scrambling") {
    displayedText = scrambleText(
      CIPHERTEXT_MESSAGE,
      PLAINTEXT_MESSAGE,
      progress,
      scrambleSeed,
    );
    isCipherStyle = progress < 0.75;
    showIllustrationNote = progress < 0.7;
  }

  const badgeColors =
    badgeTone === "red"
      ? { bg: "rgba(239, 68, 68, 0.16)", border: "#EF4444", text: "#FCA5A5" }
      : badgeTone === "emerald"
        ? { bg: "rgba(16, 185, 129, 0.18)", border: "#10B981", text: "#6EE7B7" }
        : { bg: "rgba(56, 189, 248, 0.18)", border: "#38BDF8", text: "#7DD3FC" };

  return (
    <div
      style={{
        position: "relative",
        width: BASE_W * scale,
        height: BASE_H * scale,
        ...style,
      }}
    >
      <div
        style={{
          position: "relative",
          width: BASE_W,
          height: BASE_H,
          scale: `${scale}`,
          transformOrigin: "top left",
        }}
      >
        {/* Internal Screen Viewport (behind transparent frame window) */}
        <div
          style={{
            position: "absolute",
            left: SCREEN_LEFT,
            top: SCREEN_TOP,
            width: SCREEN_W,
            height: SCREEN_H,
            backgroundColor: "#0F172A",
            borderRadius: 24,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            fontFamily: headingFont,
          }}
        >
          {/* Chat App Header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              padding: "22px 22px 18px",
              backgroundColor: "#1E293B",
              borderBottom: "2px solid rgba(148, 163, 184, 0.18)",
            }}
          >
            <Img
              src={avatarSrc}
              style={{ width: 64, height: 64, borderRadius: 32 }}
            />
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span
                style={{
                  color: "#F8FAFC",
                  fontSize: 21,
                  fontWeight: 800,
                }}
              >
                {ownerName}
              </span>
              <span
                style={{
                  color:
                    badgeTone === "red"
                      ? "#F87171"
                      : badgeTone === "neutral"
                        ? "#94A3B8"
                        : "#34D399",
                  fontSize: 16,
                  fontWeight: 700,
                }}
              >
                {badgeTone === "red"
                  ? "● Tanpa Enkripsi"
                  : badgeTone === "neutral"
                    ? "● Online"
                    : "● E2EE Aktif"}
              </span>
            </div>
          </div>

          {/* Chat Body */}
          <div
            style={{
              flex: 1,
              padding: "28px 22px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 18,
              background:
                "linear-gradient(180deg, #0F172A 0%, #13203C 100%)",
            }}
          >
            {badgeLabel ? (
              <div
                style={{
                  alignSelf: isSender ? "flex-end" : "flex-start",
                  padding: "6px 14px",
                  borderRadius: 999,
                  backgroundColor: badgeColors.bg,
                  border: `2px solid ${badgeColors.border}`,
                  color: badgeColors.text,
                  fontSize: 16,
                  fontWeight: 800,
                  letterSpacing: 1,
                }}
              >
                {badgeLabel}
              </div>
            ) : null}

            {mode !== "idle" ? (
              <div
                style={{
                  alignSelf: isSender ? "flex-end" : "flex-start",
                  width: "92%",
                  padding: "20px 20px",
                  borderRadius: 22,
                  backgroundColor: isCipherStyle
                    ? "#1E293B"
                    : isSender
                      ? "#2563EB"
                      : "#0F766E",
                  border: isCipherStyle
                    ? "2.5px solid #38BDF8"
                    : "2px solid rgba(255,255,255,0.16)",
                  boxShadow: "0 12px 26px rgba(2, 6, 23, 0.45)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  scale: `${bubbleScaleX} ${bubbleScaleY}`,
                  transformOrigin: isSender ? "right center" : "left center",
                }}
              >
                <span
                  style={{
                    fontFamily: isCipherStyle ? monoFont : headingFont,
                    fontSize: isCipherStyle ? 21.5 : 22.5,
                    fontWeight: 700,
                    lineHeight: 1.38,
                    color: isCipherStyle ? "#38BDF8" : "#FFFFFF",
                    wordBreak: "break-word",
                  }}
                >
                  {displayedText}
                  {mode === "typewriter" && progress < 1 ? (
                    <span style={{ opacity: 0.75 }}>|</span>
                  ) : null}
                </span>

                {showIllustrationNote ? (
                  <span
                    style={{
                      fontSize: 15,
                      fontWeight: 500,
                      color: "#94A3B8",
                    }}
                  >
                    *ilustrasi ciphertext
                  </span>
                ) : null}
              </div>
            ) : (
              <div
                style={{
                  alignSelf: "center",
                  color: "#64748B",
                  fontSize: 20,
                  fontWeight: 700,
                }}
              >
                {isSender ? "Menunggu pesan..." : "Kotak masuk SpongeBob"}
              </div>
            )}

            {/* Lock or Check Overlay inside screen */}
            {showLock ? (
              <div
                style={{
                  alignSelf: "center",
                  marginTop: 8,
                  scale: `${lockScale}`,
                  rotate: `${lockRotateDeg}deg`,
                }}
              >
                <Img
                  src={staticFile(
                    showLock === "closed"
                      ? "assets/icons/lock-closed.png"
                      : "assets/icons/lock-open.png",
                  )}
                  style={{ width: 92, height: 110, objectFit: "contain" }}
                />
              </div>
            ) : null}

            {showCheckBadge ? (
              <div
                style={{
                  alignSelf: "center",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  marginTop: 8,
                  scale: `${checkScale}`,
                }}
              >
                <Img
                  src={staticFile("assets/icons/check-badge.png")}
                  style={{ width: 72, height: 72 }}
                />
                <span
                  style={{
                    color: "#34D399",
                    fontSize: 22,
                    fontWeight: 800,
                  }}
                >
                  Pesan Aman!
                </span>
              </div>
            ) : null}
          </div>

          {/* Fake Input Bar */}
          <div
            style={{
              height: 66,
              backgroundColor: "#1E293B",
              padding: "0 20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderTop: "2px solid rgba(148, 163, 184, 0.14)",
            }}
          >
            <div
              style={{
                width: "76%",
                height: 38,
                borderRadius: 19,
                backgroundColor: "#0F172A",
              }}
            />
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 22,
                backgroundColor: "#2563EB",
              }}
            />
          </div>
        </div>

        {/* Phone Frame Overlay */}
        <Img
          src={staticFile("assets/icons/phone-frame.png")}
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: BASE_W,
            height: BASE_H,
          }}
        />
      </div>
    </div>
  );
};
