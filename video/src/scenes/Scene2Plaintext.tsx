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
    [Math.round(8.5 * fps), Math.round(12.0 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  // Squash-and-stretch on bubble entry (8.4s) and packet launch (13.9s)
  const bubbleEnterX = interpolate(
    frame,
    [Math.round(8.4 * fps), Math.round(8.58 * fps), Math.round(8.78 * fps), Math.round(8.95 * fps)],
    [0.72, 1.09, 0.96, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const bubbleEnterY = interpolate(
    frame,
    [Math.round(8.4 * fps), Math.round(8.58 * fps), Math.round(8.78 * fps), Math.round(8.95 * fps)],
    [1.18, 0.9, 1.04, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const sendRecoilX = interpolate(
    frame,
    [Math.round(13.85 * fps), Math.round(14.02 * fps), Math.round(14.25 * fps)],
    [1, 1.08, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const sendRecoilY = interpolate(
    frame,
    [Math.round(13.85 * fps), Math.round(14.02 * fps), Math.round(14.25 * fps)],
    [1, 0.93, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const bubbleScaleX = bubbleEnterX * sendRecoilX;
  const bubbleScaleY = bubbleEnterY * sendRecoilY;

  // Plaintext packet launches left -> right toward hacker laptop
  const packetProgress = interpolate(
    frame,
    [Math.round(13.9 * fps), Math.round(17.8 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.25, 0.8, 0.35, 1),
    },
  );
  const showPacket =
    frame >= Math.round(13.9 * fps) && frame <= Math.round(18.0 * fps);

  // Red scanning bar, then intercepted right on "dan membacanya dengan mudah!"
  const scanProgress = interpolate(
    frame,
    [Math.round(17.5 * fps), Math.round(19.3 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const laptopState =
    frame >= Math.round(19.3 * fps)
      ? "intercepted"
      : frame >= Math.round(17.3 * fps)
        ? "scanning"
        : "idle";

  const phonePop = interpolate(frame, [0, Math.round(0.6 * fps)], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.5)),
  });

  const phoneMode =
    frame < Math.round(8.4 * fps)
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
          radarActive={frame >= Math.round(13.2 * fps)}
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
              startMs: 340,
              endMs: 1810,
              timestampMs: 1075,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "yang disebut Plaintext,",
              startMs: 1820,
              endMs: 3120,
              timestampMs: 2470,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "teks yang masih bisa dibaca manusia.",
              startMs: 3460,
              endMs: 5260,
              timestampMs: 4360,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Misalnya, Tuan Krabs ngetik ke SpongeBob:",
              startMs: 5540,
              endMs: 7800,
              timestampMs: 6670,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Nak, resep Krabby Patty:",
              startMs: 8220,
              endMs: 9740,
              timestampMs: 8980,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "daging segar & saus spesial!",
              startMs: 10020,
              endMs: 11800,
              timestampMs: 10910,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Nah, bayangkan kalau pesan ini",
              startMs: 12120,
              endMs: 14170,
              timestampMs: 13145,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "dikirim polos tanpa enkripsi.",
              startMs: 14180,
              endMs: 15740,
              timestampMs: 14960,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Laptop penyadap di jaringan",
              startMs: 16000,
              endMs: 17920,
              timestampMs: 16960,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "bisa langsung menyalin",
              startMs: 17930,
              endMs: 18950,
              timestampMs: 18440,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "dan membacanya dengan mudah!",
              startMs: 18960,
              endMs: 19880,
              timestampMs: 19420,
              confidence: null,
            },
          ]}
        />
      </Sequence>

      <Sequence from={Math.round(8.5 * fps)} durationInFrames={Math.round(3.5 * fps)} layout="none">
        <Audio name="SFX Typing" src={SFX_TYPING} volume={0.22} />
      </Sequence>
      <Sequence from={Math.round(13.9 * fps)} layout="none">
        <Audio name="SFX Packet Launch" src={SFX_WHOOSH} volume={0.28} />
      </Sequence>
      <Sequence from={Math.round(19.3 * fps)} layout="none">
        <Audio name="SFX Intercept Alert" src={SFX_ALERT} volume={0.32} />
      </Sequence>
    </AbsoluteFill>
  );
};

export const Scene2Plaintext = Interactive.create({
  Component: Scene2Inner,
  layout: "absolute-fill",
});
