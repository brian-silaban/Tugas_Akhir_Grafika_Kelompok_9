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

  // 0.2s -> 4.6s: Encrypted capsule flies into SpongeBob's device
  const capsuleFly = interpolate(
    frame,
    [Math.round(0.2 * fps), Math.round(4.6 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    },
  );
  const capsuleVisible = frame < Math.round(5.0 * fps);

  // 6.2s -> 12.9s: SpongeBob's gold key enters from right, slides into lock
  const keyAppear = interpolate(
    frame,
    [Math.round(6.2 * fps), Math.round(7.2 * fps)],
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
    [Math.round(11.6 * fps), Math.round(12.9 * fps)],
    [1260, 940],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.25, 1, 0.5, 1),
    },
  );
  const keyRotate = interpolate(
    frame,
    [Math.round(12.9 * fps), Math.round(14.0 * fps)],
    [0, 90],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.back(1.5)),
    },
  );
  const keyFadeOut = interpolate(
    frame,
    [Math.round(14.3 * fps), Math.round(15.2 * fps)],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  // Lock opens at 14.0s + particle burst
  const isUnlocked = frame >= Math.round(14.0 * fps);
  const burstProgress = interpolate(
    frame,
    [Math.round(14.0 * fps), Math.round(15.5 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  // Reverse text scrambling aligned with "Dalam sekejap, kode acak Ciphertext"
  const decryptProgress = interpolate(
    frame,
    [Math.round(20.6 * fps), Math.round(25.8 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const phoneMode =
    frame < Math.round(20.6 * fps)
      ? "ciphertext"
      : decryptProgress < 1
        ? "reverse-scrambling"
        : "decrypted";

  // Device bounces gently + green check badge pops at 26.4s
  const checkPop = interpolate(
    frame,
    [Math.round(26.4 * fps), Math.round(27.4 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.back(1.8)),
    },
  );
  const phoneBounce = interpolate(
    frame,
    [Math.round(26.4 * fps), Math.round(26.9 * fps), Math.round(27.6 * fps)],
    [1, 1.05, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const bubbleScaleX = interpolate(
    frame,
    [Math.round(26.3 * fps), Math.round(26.5 * fps), Math.round(26.75 * fps)],
    [1, 1.07, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const bubbleScaleY = interpolate(
    frame,
    [Math.round(26.3 * fps), Math.round(26.5 * fps), Math.round(26.75 * fps)],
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
            frame >= Math.round(4.6 * fps) && frame < Math.round(26.4 * fps)
              ? isUnlocked
                ? "open"
                : "closed"
              : null
          }
          showCheckBadge={frame >= Math.round(26.4 * fps)}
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
        eyeState={frame >= Math.round(26.4 * fps) ? "happy" : undefined}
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
              text: "Akhirnya, kapsul pesan ini sampai",
              startMs: 50,
              endMs: 2903,
              timestampMs: 1476,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "dengan selamat di perangkat SpongeBob!",
              startMs: 2917,
              endMs: 5227,
              timestampMs: 4072,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Nah, cuma perangkat SpongeBob yang punya",
              startMs: 5621,
              endMs: 8487,
              timestampMs: 7054,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "kunci pasangan buat membuka segelnya.",
              startMs: 8501,
              endMs: 11150,
              timestampMs: 9826,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Begitu kuncinya masuk dan diputar,",
              startMs: 11545,
              endMs: 13950,
              timestampMs: 12748,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "sistem langsung menjalankan proses Dekripsi,",
              startMs: 14289,
              endMs: 17156,
              timestampMs: 15722,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "kebalikan dari enkripsi tadi.",
              startMs: 17536,
              endMs: 19520,
              timestampMs: 18528,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Dalam sekejap, kode acak Ciphertext",
              startMs: 19914,
              endMs: 22984,
              timestampMs: 21449,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "langsung kebuka dan balik jadi Plaintext!",
              startMs: 22998,
              endMs: 25906,
              timestampMs: 24452,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Pesan dari Tuan Krabs pun bisa dibaca",
              startMs: 26300,
              endMs: 28759,
              timestampMs: 27530,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "SpongeBob dengan aman.",
              startMs: 28773,
              endMs: 30499,
              timestampMs: 29636,
              confidence: null,
            },
          ]}
        />
      </Sequence>

      <Sequence from={Math.round(0.2 * fps)} layout="none">
        <Audio name="SFX Incoming Capsule" src={SFX_WHOOSH} volume={0.24} />
      </Sequence>
      <Sequence from={Math.round(6.2 * fps)} layout="none">
        <Audio name="SFX SpongeBob Key Appear" src={SFX_POP} volume={0.2} />
      </Sequence>
      <Sequence from={Math.round(13.9 * fps)} layout="none">
        <Audio name="SFX Lock Unlock" src={SFX_UNLOCK} volume={0.36} />
      </Sequence>
      <Sequence from={Math.round(20.6 * fps)} durationInFrames={Math.round(5.0 * fps)} layout="none">
        <Audio name="SFX Reverse Scramble" src={SFX_SCRAMBLE} volume={0.18} />
      </Sequence>
      <Sequence from={Math.round(26.4 * fps)} layout="none">
        <Audio name="SFX Decrypt Success" src={SFX_SUCCESS} volume={0.32} />
      </Sequence>
    </AbsoluteFill>
  );
};

export const Scene5Decrypt = Interactive.create({
  Component: Scene5Inner,
  layout: "absolute-fill",
});
