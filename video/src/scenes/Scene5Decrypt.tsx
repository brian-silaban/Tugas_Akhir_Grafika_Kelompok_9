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
import { ParticleBurst } from "../components/NetworkPath";
import { PhoneMockup } from "../components/PhoneMockup";

const VO_SRC = staticFile("assets/audio/vo/vo_scene5.mp3");
const SFX_WHOOSH = staticFile("assets/audio/sfx/sfx-whoosh.wav");
const SFX_POP = staticFile("assets/audio/sfx/sfx-pop.wav");
const SFX_UNLOCK = staticFile("assets/audio/sfx/sfx-lock-unlock.wav");
const SFX_SCRAMBLE = staticFile("assets/audio/sfx/sfx-scramble.wav");
const SFX_SUCCESS = staticFile("assets/audio/sfx/sfx-success-chime.wav");

const Scene5Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const voStart = Math.round(0.3 * fps); // 18

  // 0.1s -> 3.4s: Encrypted capsule flies into SpongeBob's device
  const capsuleFly = interpolate(
    frame,
    [Math.round(0.1 * fps), Math.round(3.4 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    },
  );
  const capsuleVisible = frame < Math.round(3.8 * fps);

  // 5.0s -> 11.1s: SpongeBob's gold key enters from right, slides into lock
  const keyAppear = interpolate(
    frame,
    [Math.round(5.0 * fps), Math.round(6.0 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.back(1.6)),
    },
  );
  // Slide flipped key teeth directly into the padlock center at (976, 548)
  const keySlideX = interpolate(
    frame,
    [Math.round(9.8 * fps), Math.round(11.1 * fps)],
    [1260, 940],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.25, 1, 0.5, 1),
    },
  );
  const keyRotate = interpolate(
    frame,
    [Math.round(11.1 * fps), Math.round(12.1 * fps)],
    [0, 90],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.back(1.5)),
    },
  );
  const keyFadeOut = interpolate(
    frame,
    [Math.round(12.4 * fps), Math.round(13.3 * fps)],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  // Lock opens at 12.1s + particle burst
  const isUnlocked = frame >= Math.round(12.1 * fps);
  const burstProgress = interpolate(
    frame,
    [Math.round(12.1 * fps), Math.round(13.6 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  // Reverse text scrambling aligned with "Dalam sekejap, Ciphertext langsung kebuka"
  const decryptProgress = interpolate(
    frame,
    [Math.round(17.2 * fps), Math.round(21.5 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const phoneMode =
    frame < Math.round(17.2 * fps)
      ? "ciphertext"
      : decryptProgress < 1
        ? "reverse-scrambling"
        : "decrypted";

  // Device bounces gently + green check badge pops at 22.0s
  const checkPop = interpolate(
    frame,
    [Math.round(22.0 * fps), Math.round(23.0 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.back(1.8)),
    },
  );
  const phoneBounce = interpolate(
    frame,
    [Math.round(22.0 * fps), Math.round(22.5 * fps), Math.round(23.2 * fps)],
    [1, 1.05, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const bubbleScaleX = interpolate(
    frame,
    [Math.round(21.9 * fps), Math.round(22.1 * fps), Math.round(22.35 * fps)],
    [1, 1.07, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const bubbleScaleY = interpolate(
    frame,
    [Math.round(21.9 * fps), Math.round(22.1 * fps), Math.round(22.35 * fps)],
    [1, 0.94, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#091124" }}>
      <Img
        src={staticFile("assets/backgrounds/bg-network.png")}
        style={{ position: "absolute", inset: 0, width: 1920, height: 1080 }}
      />

      <ConceptBadge
        label="DEKRIPSI: MEMBUKA SEGEL DI PERANGKAT PENERIMA"
        tone="emerald"
      />

      {/* Bob Phone Centered */}
      <div
        style={{
          position: "absolute",
          left: 808,
          top: 136,
          scale: `${phoneBounce}`,
        }}
      >
        <PhoneMockup
          owner="spongebob"
          mode={phoneMode}
          progress={decryptProgress}
          scrambleSeed={Math.floor(frame / 3)}
          badgeLabel={
            decryptProgress > 0.75 ? "PLAINTEXT TERDEKRIPSI" : "CIPHERTEXT"
          }
          badgeTone={decryptProgress > 0.75 ? "emerald" : "blue"}
          bubbleScaleX={bubbleScaleX}
          bubbleScaleY={bubbleScaleY}
          showLock={
            frame >= Math.round(3.4 * fps) && frame < Math.round(22.0 * fps)
              ? isUnlocked
                ? "open"
                : "closed"
              : null
          }
          showCheckBadge={frame >= Math.round(22.0 * fps)}
          checkScale={checkPop}
          scale={0.76}
        />
      </div>

      {/* Incoming Capsule Flying into Bob's Phone */}
      {capsuleVisible ? (
        <Img
          src={staticFile("assets/icons/capsule-encrypted.png")}
          style={{
            position: "absolute",
            left: interpolate(capsuleFly, [0, 1], [340, 865]),
            top: interpolate(capsuleFly, [0, 1], [360, 480]),
            width: 240,
            height: 120,
            opacity: interpolate(capsuleFly, [0, 0.85, 1], [1, 1, 0]),
            scale: `${interpolate(capsuleFly, [0, 1], [1, 0.55])}`,
          }}
        />
      ) : null}

      {/* Flip asset horizontally so teeth enter the lock from the right, then turn clockwise */}
      {keyAppear > 0.01 && keyFadeOut > 0.01 ? (
        <div
          style={{
            position: "absolute",
            left: keySlideX,
            top: 498,
            width: 200,
            height: 100,
            opacity: Math.min(keyAppear, keyFadeOut),
            scale: `${keyAppear}`,
            rotate: `${keyRotate}deg`,
            transformOrigin: "36px 50px",
            pointerEvents: "none",
          }}
        >
          <Img
            src={staticFile("assets/icons/key-gold.png")}
            style={{
              width: 200,
              height: 100,
              objectFit: "contain",
              scale: "-1 1",
            }}
          />
        </div>
      ) : null}

      {/* Particle Sparkle Burst when Lock Opens */}
      <ParticleBurst
        cx={976}
        cy={548}
        progress={burstProgress}
        color="#10B981"
        secondaryColor="#FBBF24"
        radius={150}
      />

      {/* Host Waist-Up in Lower-Left Corner */}
      <HostCharacter
        voSrc={VO_SRC}
        voStartFrame={voStart}
        eyeState={frame >= Math.round(22.0 * fps) ? "happy" : undefined}
        leftArmDeg={12}
        rightArmDeg={-68}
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
        <Audio name="VO Scene 5" src={VO_SRC} />
        <CleanCaptions
          name="Captions Scene 5"
          width={1520}
          style={{
            position: "absolute",
            bottom: 58,
            translate: "200px 0px",
          }}
          captions={[
            {
              text: "Akhirnya, kapsul pesan ini",
              startMs: 100,
              endMs: 1860,
              timestampMs: 980,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "sampai dengan selamat di perangkat SpongeBob!",
              startMs: 1860,
              endMs: 3700,
              timestampMs: 2780,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Cuma perangkat SpongeBob yang punya",
              startMs: 4450,
              endMs: 6500,
              timestampMs: 5475,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "kunci pasangan untuk membuka segelnya.",
              startMs: 6500,
              endMs: 9250,
              timestampMs: 7875,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Begitu kuncinya masuk dan diputar,",
              startMs: 10000,
              endMs: 11780,
              timestampMs: 10890,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "sistem langsung menjalankan proses Dekripsi,",
              startMs: 11950,
              endMs: 14180,
              timestampMs: 13065,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "kebalikan dari enkripsi tadi.",
              startMs: 14350,
              endMs: 15950,
              timestampMs: 15150,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Dalam sekejap, Ciphertext langsung kebuka",
              startMs: 16700,
              endMs: 19560,
              timestampMs: 18130,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "dan balik lagi jadi Plaintext!",
              startMs: 19560,
              endMs: 21200,
              timestampMs: 20380,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Pesan dari Tuan Krabs pun bisa dibaca",
              startMs: 21900,
              endMs: 23600,
              timestampMs: 22750,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "SpongeBob dengan aman.",
              startMs: 23600,
              endMs: 24900,
              timestampMs: 24250,
              confidence: null,
            },
          ]}
        />
      </Sequence>

      <Sequence from={Math.round(0.1 * fps)} layout="none">
        <Audio name="SFX Incoming Capsule" src={SFX_WHOOSH} volume={0.24} />
      </Sequence>
      <Sequence from={Math.round(5.0 * fps)} layout="none">
        <Audio name="SFX SpongeBob Key Appear" src={SFX_POP} volume={0.2} />
      </Sequence>
      <Sequence from={Math.round(12.0 * fps)} layout="none">
        <Audio name="SFX Lock Unlock" src={SFX_UNLOCK} volume={0.36} />
      </Sequence>
      <Sequence from={Math.round(17.2 * fps)} durationInFrames={Math.round(4.3 * fps)} layout="none">
        <Audio name="SFX Reverse Scramble" src={SFX_SCRAMBLE} volume={0.18} />
      </Sequence>
      <Sequence from={Math.round(22.0 * fps)} layout="none">
        <Audio name="SFX Decrypt Success" src={SFX_SUCCESS} volume={0.32} />
      </Sequence>
    </AbsoluteFill>
  );
};

export const Scene5Decrypt = Interactive.create({
  Component: Scene5Inner,
  layout: "absolute-fill",
});
