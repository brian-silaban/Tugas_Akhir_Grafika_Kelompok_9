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
import { ConceptBadge } from "../components/ConceptBadge";
import { HostCharacter } from "../components/HostCharacter";
import { LaptopHacker } from "../components/LaptopHacker";
import { MotionPacket, NetworkCurve } from "../components/NetworkPath";
import { PhoneMockup } from "../components/PhoneMockup";

const VO_SRC = staticFile("assets/audio/vo/vo_scene2.mp3");
const SFX_TYPING = staticFile("assets/audio/sfx/sfx-typing.wav");
const SFX_WHOOSH = staticFile("assets/audio/sfx/sfx-whoosh.wav");
const SFX_ALERT = staticFile("assets/audio/sfx/sfx-alert-intercept.wav");

const Scene2Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const voStart = Math.round(0.3 * fps); // 18

  // Typewriter aligned with VO "Nak, resep Krabby Patty: daging segar dan saus spesial!"
  const typeProgress = interpolate(
    frame,
    [Math.round(7.5 * fps), Math.round(11.5 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  // Squash-and-stretch on bubble entry (7.4s) and packet launch (13.5s)
  const bubbleEnterX = interpolate(
    frame,
    [Math.round(7.4 * fps), Math.round(7.58 * fps), Math.round(7.78 * fps), Math.round(7.95 * fps)],
    [0.72, 1.09, 0.96, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const bubbleEnterY = interpolate(
    frame,
    [Math.round(7.4 * fps), Math.round(7.58 * fps), Math.round(7.78 * fps), Math.round(7.95 * fps)],
    [1.18, 0.9, 1.04, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const sendRecoilX = interpolate(
    frame,
    [Math.round(13.45 * fps), Math.round(13.62 * fps), Math.round(13.85 * fps)],
    [1, 1.08, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const sendRecoilY = interpolate(
    frame,
    [Math.round(13.45 * fps), Math.round(13.62 * fps), Math.round(13.85 * fps)],
    [1, 0.93, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const bubbleScaleX = bubbleEnterX * sendRecoilX;
  const bubbleScaleY = bubbleEnterY * sendRecoilY;

  // Plaintext packet launches left -> right toward mysterious hacker laptop
  const packetProgress = interpolate(
    frame,
    [Math.round(13.5 * fps), Math.round(17.5 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.25, 0.8, 0.35, 1),
    },
  );
  const showPacket =
    frame >= Math.round(13.5 * fps) && frame <= Math.round(17.7 * fps);

  // Red scanning bar, then intercepted right on "membacanya dengan mudah!"
  const scanProgress = interpolate(
    frame,
    [Math.round(17.2 * fps), Math.round(19.0 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const laptopState =
    frame >= Math.round(19.0 * fps)
      ? "intercepted"
      : frame >= Math.round(17.0 * fps)
        ? "scanning"
        : "idle";

  const phonePop = interpolate(frame, [0, Math.round(0.6 * fps)], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.5)),
  });

  const phoneMode =
    frame < Math.round(7.4 * fps)
      ? "idle"
      : typeProgress < 1
        ? "typewriter"
        : "plaintext";

  // Host gestures toward HP Alice while speaking
  const hostRightArm = interpolate(
    frame,
    [Math.round(0.5 * fps), Math.round(1.5 * fps)],
    [-12, -78],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    },
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#091124" }}>
      <Img
        src={staticFile("assets/backgrounds/bg-network-danger.png")}
        style={{ position: "absolute", inset: 0, width: 1920, height: 1080 }}
      />

      <ConceptBadge label="PLAINTEXT: PESAN POLOS TANPA ENKRIPSI" tone="red" />

      {/* Red Unencrypted Connection Path */}
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <NetworkCurve
          d="M 810,460 C 980,380 1120,380 1280,465"
          color="#EF4444"
          strokeWidth={6}
          dashSpeed={-3.2}
          opacity={0.85}
        />
      </svg>

      {/* Alice Phone (Left-Center) */}
      <div
        style={{
          position: "absolute",
          left: 480,
          top: 175,
          scale: `${phonePop}`,
        }}
      >
        <PhoneMockup
          owner="krabs"
          mode={phoneMode}
          progress={typeProgress}
          badgeLabel="PLAINTEXT"
          badgeTone="red"
          bubbleScaleX={bubbleScaleX}
          bubbleScaleY={bubbleScaleY}
          scale={0.76}
        />
      </div>

      {/* Moving Unencrypted Packet */}
      {showPacket ? (
        <MotionPacket
          p0={{ x: 800, y: 460 }}
          p1={{ x: 960, y: 380 }}
          p2={{ x: 1120, y: 380 }}
          p3={{ x: 1290, y: 465 }}
          progress={packetProgress}
          variant="plaintext"
          scale={0.85}
        />
      ) : null}

      {/* Red Hacker Laptop (Right) */}
      <div
        style={{
          position: "absolute",
          left: 1245,
          top: 295,
          scale: `${phonePop}`,
        }}
      >
        <LaptopHacker
          state={laptopState}
          radarActive={frame >= Math.round(12.0 * fps)}
          scanningProgress={scanProgress}
          scale={0.96}
        />
      </div>

      {/* Host Waist-Up in Lower-Left Corner above Subtitle Safe Zone */}
      <HostCharacter
        voSrc={VO_SRC}
        voStartFrame={voStart}
        leftArmDeg={10}
        rightArmDeg={hostRightArm}
        gestureRightArm
        waistUp
        scale={0.78}
        style={{
          position: "absolute",
          left: 72,
          top: 445,
        }}
      />

      {/* Synchronized VO Audio + Captions */}
      <Sequence from={voStart} layout="none">
        <Audio name="VO Scene 2" src={VO_SRC} />
        <CleanCaptions
          name="Captions Scene 2"
          width={1520}
          style={{
            position: "absolute",
            bottom: 58,
            translate: "200px 0px",
          }}
          captions={[
            {
              text: "Semua bermula dari pesan asli",
              startMs: 100,
              endMs: 1460,
              timestampMs: 780,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "yang disebut Plaintext,",
              startMs: 1460,
              endMs: 2650,
              timestampMs: 2055,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "teks yang masih bisa dibaca manusia.",
              startMs: 2850,
              endMs: 4700,
              timestampMs: 3775,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Misalnya Tuan Krabs ngetik ke SpongeBob:",
              startMs: 5450,
              endMs: 7250,
              timestampMs: 6350,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Nak, resep Krabby Patty: daging segar & saus spesial!",
              startMs: 7450,
              endMs: 11200,
              timestampMs: 9325,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Bayangkan kalau dikirim polos tanpa enkripsi.",
              startMs: 11900,
              endMs: 15450,
              timestampMs: 13675,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Penyadap misterius di jaringan",
              startMs: 16200,
              endMs: 17610,
              timestampMs: 16905,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "bisa langsung menyalin dan membacanya dengan mudah!",
              startMs: 17610,
              endMs: 19950,
              timestampMs: 18780,
              confidence: null,
            },
          ]}
        />
      </Sequence>

      <Sequence from={Math.round(7.5 * fps)} durationInFrames={Math.round(4.1 * fps)} layout="none">
        <Audio name="SFX Typing" src={SFX_TYPING} volume={0.22} />
      </Sequence>
      <Sequence from={Math.round(13.5 * fps)} layout="none">
        <Audio name="SFX Packet Launch" src={SFX_WHOOSH} volume={0.28} />
      </Sequence>
      <Sequence from={Math.round(19.0 * fps)} layout="none">
        <Audio name="SFX Intercept Alert" src={SFX_ALERT} volume={0.32} />
      </Sequence>
    </AbsoluteFill>
  );
};

export const Scene2Plaintext = Interactive.create({
  Component: Scene2Inner,
  layout: "absolute-fill",
});
