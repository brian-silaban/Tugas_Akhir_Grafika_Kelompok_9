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
    [Math.round(11.1 * fps), Math.round(15.9 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  // Squash-and-stretch on bubble entry (11.0s) and packet launch (18.5s)
  const bubbleEnterX = interpolate(
    frame,
    [Math.round(11.0 * fps), Math.round(11.18 * fps), Math.round(11.38 * fps), Math.round(11.55 * fps)],
    [0.72, 1.09, 0.96, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const bubbleEnterY = interpolate(
    frame,
    [Math.round(11.0 * fps), Math.round(11.18 * fps), Math.round(11.38 * fps), Math.round(11.55 * fps)],
    [1.18, 0.9, 1.04, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const sendRecoilX = interpolate(
    frame,
    [Math.round(18.45 * fps), Math.round(18.62 * fps), Math.round(18.85 * fps)],
    [1, 1.08, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const sendRecoilY = interpolate(
    frame,
    [Math.round(18.45 * fps), Math.round(18.62 * fps), Math.round(18.85 * fps)],
    [1, 0.93, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const bubbleScaleX = bubbleEnterX * sendRecoilX;
  const bubbleScaleY = bubbleEnterY * sendRecoilY;

  // Plaintext packet launches left -> right toward mysterious hacker laptop
  const packetProgress = interpolate(
    frame,
    [Math.round(18.5 * fps), Math.round(23.0 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.25, 0.8, 0.35, 1),
    },
  );
  const showPacket =
    frame >= Math.round(18.5 * fps) && frame <= Math.round(23.2 * fps);

  // Red scanning bar, then intercepted right on "dan membacanya dengan mudah!"
  const scanProgress = interpolate(
    frame,
    [Math.round(22.7 * fps), Math.round(25.0 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const laptopState =
    frame >= Math.round(25.0 * fps)
      ? "intercepted"
      : frame >= Math.round(22.5 * fps)
        ? "scanning"
        : "idle";

  const phonePop = interpolate(frame, [0, Math.round(0.6 * fps)], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.5)),
  });

  const phoneMode =
    frame < Math.round(11.0 * fps)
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
          radarActive={frame >= Math.round(17.5 * fps)}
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
              text: "Semua berawal dari pesan asli",
              startMs: 50,
              endMs: 2238,
              timestampMs: 1144,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "yang disebut Plaintext,",
              startMs: 2251,
              endMs: 3759,
              timestampMs: 3005,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "yaitu teks biasa yang masih gampang dibaca.",
              startMs: 4180,
              endMs: 7210,
              timestampMs: 5695,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Misalnya, Tuan Krabs ngetik ke SpongeBob:",
              startMs: 7604,
              endMs: 10662,
              timestampMs: 9133,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Nak, resep Krabby Patty:",
              startMs: 11069,
              endMs: 13175,
              timestampMs: 12122,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "daging segar & saus spesial!",
              startMs: 13569,
              endMs: 15770,
              timestampMs: 14670,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Nah, bayangkan kalau pesan ini",
              startMs: 16164,
              endMs: 18718,
              timestampMs: 17441,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "dikirim polos tanpa enkripsi.",
              startMs: 18732,
              endMs: 20906,
              timestampMs: 19819,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Penyadap misterius di jaringan",
              startMs: 21300,
              endMs: 23229,
              timestampMs: 22264,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "bisa langsung menyalin dan membacanya",
              startMs: 23243,
              endMs: 25580,
              timestampMs: 24412,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "dengan mudah!",
              startMs: 25593,
              endMs: 26504,
              timestampMs: 26048,
              confidence: null,
            },
          ]}
        />
      </Sequence>

      <Sequence from={Math.round(11.1 * fps)} durationInFrames={Math.round(4.8 * fps)} layout="none">
        <Audio name="SFX Typing" src={SFX_TYPING} volume={0.22} />
      </Sequence>
      <Sequence from={Math.round(18.5 * fps)} layout="none">
        <Audio name="SFX Packet Launch" src={SFX_WHOOSH} volume={0.28} />
      </Sequence>
      <Sequence from={Math.round(25.0 * fps)} layout="none">
        <Audio name="SFX Intercept Alert" src={SFX_ALERT} volume={0.32} />
      </Sequence>
    </AbsoluteFill>
  );
};

export const Scene2Plaintext = Interactive.create({
  Component: Scene2Inner,
  layout: "absolute-fill",
});
