import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  Img,
  Interactive,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CleanCaptions } from "../components/CleanCaptions";
import { HostCharacter } from "../components/HostCharacter";
import { headingFont } from "../fonts";

const VO_SRC = staticFile("assets/audio/vo/vo_scene6.mp3");
const SFX_POP = staticFile("assets/audio/sfx/sfx-pop.wav");
const SFX_SUCCESS = staticFile("assets/audio/sfx/sfx-success-chime.wav");

type SummaryCardProps = {
  readonly stepNum: string;
  readonly title: string;
  readonly desc: string;
  readonly iconSrc: string;
  readonly accent: string;
  readonly enterFrame: number;
  readonly exitProgress: number;
};

const SummaryCard: React.FC<SummaryCardProps> = ({
  stepNum,
  title,
  desc,
  iconSrc,
  accent,
  enterFrame,
  exitProgress,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = interpolate(frame, [enterFrame, enterFrame + Math.round(0.55 * fps)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.5)),
  });
  const opacity = pop * (1 - exitProgress);

  return (
    <div
      style={{
        width: 365,
        height: 295,
        borderRadius: 26,
        backgroundColor: "rgba(15, 29, 64, 0.88)",
        border: `3px solid ${accent}`,
        boxShadow: "0 16px 36px rgba(2, 6, 23, 0.55)",
        padding: "24px 22px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        fontFamily: headingFont,
        scale: `${pop * (1 - exitProgress * 0.1)}`,
        opacity,
      }}
    >
      <div
        style={{
          alignSelf: "flex-start",
          padding: "4px 14px",
          borderRadius: 999,
          backgroundColor: accent,
          color: "#0F172A",
          fontSize: 16,
          fontWeight: 800,
        }}
      >
        {stepNum}
      </div>
      <div
        style={{
          width: 112,
          height: 112,
          borderRadius: 24,
          backgroundColor: "rgba(226, 232, 240, 0.92)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Img
          src={staticFile(iconSrc)}
          style={{ width: 84, height: 84, objectFit: "contain" }}
        />
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
          textAlign: "center",
        }}
      >
        <span style={{ color: "#FFFFFF", fontSize: 24, fontWeight: 800 }}>
          {title}
        </span>
        <span style={{ color: "#CBD5E1", fontSize: 17, fontWeight: 500 }}>
          {desc}
        </span>
      </div>
    </div>
  );
};

const Scene6Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const voStart = Math.round(0.3 * fps); // 18

  // 9.8s -> 10.6s: Summary cards transition out -> Hero shield + team credits
  const cardsExit = interpolate(
    frame,
    [Math.round(9.8 * fps), Math.round(10.6 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const heroPop = interpolate(
    frame,
    [Math.round(10.4 * fps), Math.round(11.5 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.back(1.7)),
    },
  );

  const shieldPulse = 1 + Math.sin((frame / fps) * 3.2) * 0.04;

  // Ease Host wave arm up smoothly for the closing goodbye
  const waveBlend = interpolate(
    frame,
    [Math.round(16.6 * fps), Math.round(17.2 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    },
  );
  const hostLeftArmDeg =
    interpolate(waveBlend, [0, 1], [14, 115]) +
    waveBlend * Math.sin((frame / fps) * 6.5) * 16;

  // Final alpha fade-out (last 1.0s)
  const fadeOut = interpolate(
    frame,
    [durationInFrames - Math.round(1.0 * fps), durationInFrames],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#091124" }}>
      <Img
        src={staticFile("assets/backgrounds/bg-network.png")}
        style={{ position: "absolute", inset: 0, width: 1920, height: 1080 }}
      />

      {/* Grounded stage line beneath Host waist fade */}
      <div
        style={{
          position: "absolute",
          left: 790,
          top: 432,
          width: 340,
          height: 3,
          borderRadius: 2,
          background:
            "linear-gradient(90deg, transparent 0%, rgba(56, 189, 248, 0.55) 50%, transparent 100%)",
          pointerEvents: "none",
        }}
      />

      <HostCharacter
        voSrc={VO_SRC}
        voStartFrame={voStart}
        eyeState="happy"
        leftArmDeg={hostLeftArmDeg}
        rightArmDeg={-14}
        waistUp
        scale={0.72}
        style={{
          position: "absolute",
          left: 845,
          top: 56,
        }}
      />

      {/* 4 Staggered Horizontal Summary Cards (0.5s -> 9.1s) */}
      {cardsExit < 1 ? (
        <div
          style={{
            position: "absolute",
            left: 140,
            right: 140,
            top: 495,
            display: "flex",
            justifyContent: "space-between",
            pointerEvents: "none",
          }}
        >
          <SummaryCard
            stepNum="LANGKAH 1"
            title="Plaintext"
            desc="Pesan asli diketik di perangkat pengirim"
            iconSrc="assets/icons/phone-frame.png"
            accent="#38BDF8"
            enterFrame={Math.round(0.6 * fps)}
            exitProgress={cardsExit}
          />
          <SummaryCard
            stepNum="LANGKAH 2"
            title="Enkripsi"
            desc="Diacak menjadi kode rahasia & digembok"
            iconSrc="assets/icons/lock-closed.png"
            accent="#FBBF24"
            enterFrame={Math.round(2.3 * fps)}
            exitProgress={cardsExit}
          />
          <SummaryCard
            stepNum="LANGKAH 3"
            title="Aman di Jalur"
            desc="Penyadap & server tak bisa membaca"
            iconSrc="assets/icons/capsule-encrypted.png"
            accent="#60A5FA"
            enterFrame={Math.round(4.2 * fps)}
            exitProgress={cardsExit}
          />
          <SummaryCard
            stepNum="LANGKAH 4"
            title="Dekripsi"
            desc="Dibuka kunci SpongeBob & terbaca aman"
            iconSrc="assets/icons/check-badge.png"
            accent="#34D399"
            enterFrame={Math.round(6.2 * fps)}
            exitProgress={cardsExit}
          />
        </div>
      ) : null}

      {/* Hero Shield + Title & Team Credits (9.0s -> 17.0s) */}
      {heroPop > 0.01 ? (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 475,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
            scale: `${heroPop}`,
            opacity: heroPop,
            pointerEvents: "none",
          }}
        >
          <Img
            src={staticFile("assets/icons/shield-check.png")}
            style={{
              width: 175,
              height: 200,
              objectFit: "contain",
              scale: `${shieldPulse}`,
            }}
          />
          <span
            style={{
              fontFamily: headingFont,
              fontSize: 44,
              fontWeight: 800,
              color: "#FFFFFF",
              letterSpacing: 2,
            }}
          >
            Behind the Message
          </span>
          <span
            style={{
              fontFamily: headingFont,
              fontSize: 21,
              fontWeight: 700,
              color: "#7DD3FC",
              textAlign: "center",
            }}
          >
            Brian Decon Christoffel Silaban • Samuel Halasson Lumbantoruan • Leo Sahputra Perangin-angin
          </span>
        </div>
      ) : null}

      {/* Synchronized VO Audio + Captions */}
      <Sequence from={voStart} layout="none">
        <Audio name="VO Scene 6" src={VO_SRC} />
        <CleanCaptions
          name="Captions Scene 6"
          width={1520}
          style={{
            position: "absolute",
            bottom: 58,
            translate: "200px 0px",
          }}
          captions={[
            {
              text: "Jadi, End-to-End Encryption memastikan",
              startMs: 50,
              endMs: 3025,
              timestampMs: 1538,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "cuma pengirim dan penerima aja",
              startMs: 3039,
              endMs: 4969,
              timestampMs: 4004,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "yang bisa membaca pesan,",
              startMs: 4982,
              endMs: 6599,
              timestampMs: 5790,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "bukan penyadap, bukan pula server.",
              startMs: 7034,
              endMs: 9683,
              timestampMs: 8358,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Pastikan fitur enkripsi di aplikasimu aktif,",
              startMs: 10077,
              endMs: 13325,
              timestampMs: 11701,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "dan jaga selalu keamanan perangkatmu!",
              startMs: 13746,
              endMs: 16300,
              timestampMs: 15023,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Terima kasih sudah menonton.",
              startMs: 16694,
              endMs: 18732,
              timestampMs: 17713,
              confidence: null,
            },
          ]}
        />
      </Sequence>

      <Sequence from={Math.round(0.6 * fps)} layout="none">
        <Audio name="SFX Card 1" src={SFX_POP} volume={0.16} />
      </Sequence>
      <Sequence from={Math.round(2.3 * fps)} layout="none">
        <Audio name="SFX Card 2" src={SFX_POP} volume={0.16} />
      </Sequence>
      <Sequence from={Math.round(4.2 * fps)} layout="none">
        <Audio name="SFX Card 3" src={SFX_POP} volume={0.16} />
      </Sequence>
      <Sequence from={Math.round(6.2 * fps)} layout="none">
        <Audio name="SFX Card 4" src={SFX_POP} volume={0.16} />
      </Sequence>
      <Sequence from={Math.round(10.4 * fps)} layout="none">
        <Audio name="SFX Shield Chime" src={SFX_SUCCESS} volume={0.28} />
      </Sequence>

      {/* Final Curtain Fade-Out */}
      {fadeOut > 0.01 ? (
        <AbsoluteFill
          style={{
            backgroundColor: "#000000",
            opacity: fadeOut,
            pointerEvents: "none",
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};

export const Scene6Outro = Interactive.create({
  Component: Scene6Inner,
  layout: "absolute-fill",
});
