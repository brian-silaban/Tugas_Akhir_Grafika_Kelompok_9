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

  // 6.1s -> 12.1s: Typewriter message in Alice phone
  const typeProgress = interpolate(
    frame,
    [Math.round(6.1 * fps), Math.round(12.1 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  // Squash-and-stretch on bubble entry (6.0s) and packet launch (13.0s)
  const bubbleEnterX = interpolate(
    frame,
    [Math.round(6.0 * fps), Math.round(6.18 * fps), Math.round(6.38 * fps), Math.round(6.55 * fps)],
    [0.72, 1.09, 0.96, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const bubbleEnterY = interpolate(
    frame,
    [Math.round(6.0 * fps), Math.round(6.18 * fps), Math.round(6.38 * fps), Math.round(6.55 * fps)],
    [1.18, 0.9, 1.04, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const sendRecoilX = interpolate(
    frame,
    [Math.round(12.95 * fps), Math.round(13.12 * fps), Math.round(13.35 * fps)],
    [1, 1.08, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const sendRecoilY = interpolate(
    frame,
    [Math.round(12.95 * fps), Math.round(13.12 * fps), Math.round(13.35 * fps)],
    [1, 0.93, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const bubbleScaleX = bubbleEnterX * sendRecoilX;
  const bubbleScaleY = bubbleEnterY * sendRecoilY;

  // 13.0s -> 17.7s: Plaintext packet launches left -> right toward Laptop Merah
  const packetProgress = interpolate(
    frame,
    [Math.round(13.0 * fps), Math.round(17.7 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.25, 0.8, 0.35, 1),
    },
  );
  const showPacket =
    frame >= Math.round(13.0 * fps) && frame <= Math.round(17.9 * fps);

  // 17.3s -> 20.1s: Red scanning bar on Laptop Merah, then intercepted!
  const scanProgress = interpolate(
    frame,
    [Math.round(17.3 * fps), Math.round(20.1 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const laptopState =
    frame >= Math.round(20.1 * fps)
      ? "intercepted"
      : frame >= Math.round(17.1 * fps)
        ? "scanning"
        : "idle";

  const phonePop = interpolate(frame, [0, Math.round(0.6 * fps)], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.5)),
  });

  const phoneMode =
    frame < Math.round(6.0 * fps)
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
              startMs: 250,
              endMs: 1850,
              timestampMs: 1050,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "yang disebut Plaintext,",
              startMs: 1900,
              endMs: 3450,
              timestampMs: 2675,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "teks yang masih bisa dibaca manusia.",
              startMs: 3550,
              endMs: 5750,
              timestampMs: 4650,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Misalnya, Tuan Krabs ngetik ke SpongeBob:",
              startMs: 5850,
              endMs: 7850,
              timestampMs: 6850,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Nak, resep Krabby Patty: daging segar & saus spesial!",
              startMs: 7950,
              endMs: 12700,
              timestampMs: 10325,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Bayangkan kalau dikirim tanpa enkripsi.",
              startMs: 12800,
              endMs: 16150,
              timestampMs: 14475,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Penyadap misterius di jaringan",
              startMs: 16250,
              endMs: 17900,
              timestampMs: 17075,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "bisa langsung menyalin",
              startMs: 17950,
              endMs: 19150,
              timestampMs: 18550,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "dan membacanya dengan mudah!",
              startMs: 19200,
              endMs: 20480,
              timestampMs: 19840,
              confidence: null,
            },
          ]}
        />
      </Sequence>

      <Sequence from={Math.round(6.1 * fps)} durationInFrames={Math.round(5.8 * fps)} layout="none">
        <Audio name="SFX Typing" src={SFX_TYPING} volume={0.22} />
      </Sequence>
      <Sequence from={Math.round(13.0 * fps)} layout="none">
        <Audio name="SFX Packet Launch" src={SFX_WHOOSH} volume={0.28} />
      </Sequence>
      <Sequence from={Math.round(20.1 * fps)} layout="none">
        <Audio name="SFX Intercept Alert" src={SFX_ALERT} volume={0.32} />
      </Sequence>
    </AbsoluteFill>
  );
};

export const Scene2Plaintext = Interactive.create({
  Component: Scene2Inner,
  layout: "absolute-fill",
});
