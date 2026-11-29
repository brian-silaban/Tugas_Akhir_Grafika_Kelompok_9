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
import { headingFont } from "../fonts";

const VO_SRC = staticFile("assets/audio/vo/vo_scene3.mp3");
const SFX_REWIND = staticFile("assets/audio/sfx/sfx-rewind.wav");
const SFX_POP = staticFile("assets/audio/sfx/sfx-pop.wav");
const SFX_SCRAMBLE = staticFile("assets/audio/sfx/sfx-scramble.wav");
const SFX_LOCK_SEAL = staticFile("assets/audio/sfx/sfx-lock-seal.wav");
const SFX_WHOOSH = staticFile("assets/audio/sfx/sfx-whoosh.wav");

const Scene3Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const voStart = Math.round(0.5 * fps); // 30

  // Quick rewind flash 0s -> 0.95s
  const rewindAlpha = interpolate(
    frame,
    [0, Math.round(0.35 * fps), Math.round(0.95 * fps)],
    [0.5, 0.25, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  // Orbiting Gold Key around Alice Phone (9.8s -> 23.8s)
  const orbitAppear = interpolate(
    frame,
    [Math.round(9.8 * fps), Math.round(10.9 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.back(1.6)),
    },
  );
  const orbitFadeOut = interpolate(
    frame,
    [Math.round(22.8 * fps), Math.round(24.3 * fps)],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const keyOpacity = Math.min(orbitAppear, orbitFadeOut);
  const orbitAngle = ((frame - Math.round(9.8 * fps)) / fps) * 2.1;
  const keyCenterX = 960 + Math.cos(orbitAngle) * 320;
  const keyCenterY = 470 + Math.sin(orbitAngle) * 145;
  const keyDepthScale = 0.82 + Math.sin(orbitAngle) * 0.25;
  const keyInFront = Math.sin(orbitAngle) >= 0;

  // Text scrambling 17.3s -> 23.8s
  const scrambleProgress = interpolate(
    frame,
    [Math.round(17.3 * fps), Math.round(23.8 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const phoneMode =
    frame < Math.round(17.3 * fps)
      ? "plaintext"
      : scrambleProgress < 1
        ? "scrambling"
        : "ciphertext";

  // Lock closed snaps in at 24.3s + particle burst
  const lockPop = interpolate(
    frame,
    [Math.round(24.3 * fps), Math.round(25.3 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.back(1.8)),
    },
  );
  const burstProgress = interpolate(
    frame,
    [Math.round(24.7 * fps), Math.round(26.1 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  // Sealed capsule slides out from Alice's phone right edge (25.8s -> 27.4s)
  const capsulePop = interpolate(
    frame,
    [Math.round(25.8 * fps), Math.round(26.9 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.back(1.6)),
    },
  );
  const capsuleSlideX = interpolate(
    frame,
    [Math.round(25.8 * fps), Math.round(27.4 * fps)],
    [1105, 1280],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    },
  );

  const keyElement =
    keyOpacity > 0.01 ? (
      <Img
        src={staticFile("assets/icons/key-gold.png")}
        style={{
          position: "absolute",
          left: keyCenterX - 95,
          top: keyCenterY - 48,
          width: 190,
          height: 96,
          objectFit: "contain",
          opacity: keyOpacity,
          scale: `${keyDepthScale * orbitAppear}`,
          rotate: `${Math.sin(orbitAngle * 1.5) * 14}deg`,
          pointerEvents: "none",
        }}
      />
    ) : null;

  return (
    <AbsoluteFill style={{ backgroundColor: "#091124" }}>
      <Img
        src={staticFile("assets/backgrounds/bg-network.png")}
        style={{ position: "absolute", inset: 0, width: 1920, height: 1080 }}
      />

      <ConceptBadge label="END-TO-END ENCRYPTION: PROSES ENKRIPSI" tone="blue" />

      {/* Orbiting Key behind phone when on far side of ellipse */}
      {!keyInFront ? keyElement : null}

      {/* Alice Phone Centered */}
      <div
        style={{
          position: "absolute",
          left: 792,
          top: 136,
        }}
      >
        <PhoneMockup
          owner="krabs"
          mode={phoneMode}
          progress={scrambleProgress}
          scrambleSeed={Math.floor(frame / 3)}
          badgeLabel={
            scrambleProgress > 0.35 ? "CIPHERTEXT (TERENKRIPSI)" : "PLAINTEXT"
          }
          badgeTone={scrambleProgress > 0.35 ? "blue" : "red"}
          showLock={frame >= Math.round(24.3 * fps) ? "closed" : null}
          lockScale={lockPop}
          scale={0.76}
        />
      </div>

      {/* Orbiting Key in front of phone when on near side of ellipse */}
      {keyInFront ? keyElement : null}

      {/* Particle burst on lock seal */}
      <ParticleBurst
        cx={960}
        cy={560}
        progress={burstProgress}
        color="#38BDF8"
        secondaryColor="#FBBF24"
        radius={160}
      />

      {/* Sealed Capsule Preview (Right of Phone) */}
      {capsulePop > 0.01 ? (
        <div
          style={{
            position: "absolute",
            left: capsuleSlideX,
            top: 390,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
            scale: `${capsulePop}`,
            opacity: capsulePop,
          }}
        >
          <Img
            src={staticFile("assets/icons/capsule-encrypted.png")}
            style={{ width: 280, height: 140 }}
          />
          <span
            style={{
              fontFamily: headingFont,
              fontSize: 22,
              fontWeight: 800,
              color: "#7DD3FC",
              letterSpacing: 1,
            }}
          >
            TERKUNCI RAPAT
          </span>
        </div>
      ) : null}

      {/* Host Waist-Up in Lower-Left Corner */}
      <HostCharacter
        voSrc={VO_SRC}
        voStartFrame={voStart}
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

      {/* Place rewind indicator in top-right safe area so it never covers the chat bubble */}
      {rewindAlpha > 0.01 ? (
        <AbsoluteFill
          style={{
            backgroundColor: `rgba(56, 189, 248, ${rewindAlpha * 0.22})`,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 142,
              right: 120,
              padding: "12px 26px",
              borderRadius: 14,
              backgroundColor: "rgba(15, 29, 64, 0.92)",
              border: "2.5px solid #38BDF8",
              opacity: Math.min(1, rewindAlpha * 2.2),
            }}
          >
            <span
              style={{
                fontFamily: headingFont,
                fontSize: 30,
                fontWeight: 800,
                color: "#FFFFFF",
                letterSpacing: 3,
              }}
            >
              ◀◀ REWIND
            </span>
          </div>
        </AbsoluteFill>
      ) : null}

      {/* Synchronized VO Audio + Captions */}
      <Sequence from={voStart} layout="none">
        <Audio name="VO Scene 3" src={VO_SRC} />
        <CleanCaptions
          name="Captions Scene 3"
          width={1520}
          style={{
            position: "absolute",
            bottom: 58,
            translate: "200px 0px",
          }}
          captions={[
            {
              text: "Nah, biar hal tadi nggak kejadian,",
              startMs: 150,
              endMs: 2550,
              timestampMs: 1350,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "End-to-End Encryption jadi penyelamat!",
              startMs: 2600,
              endMs: 5500,
              timestampMs: 4050,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Sebelum pesan Tuan Krabs keluar,",
              startMs: 5650,
              endMs: 7800,
              timestampMs: 6725,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "sistem menjalankan proses Enkripsi.",
              startMs: 7850,
              endMs: 10450,
              timestampMs: 9150,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Lewat pertukaran kunci,",
              startMs: 10600,
              endMs: 12300,
              timestampMs: 11450,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "terbentuklah kunci sesi rahasia",
              startMs: 12350,
              endMs: 14100,
              timestampMs: 13225,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "yang cuma diketahui pengirim dan penerima.",
              startMs: 14150,
              endMs: 16350,
              timestampMs: 15250,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Hasilnya? Teks asli tadi",
              startMs: 16500,
              endMs: 18250,
              timestampMs: 17375,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "langsung diacak jadi Ciphertext,",
              startMs: 18300,
              endMs: 20300,
              timestampMs: 19300,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "kode aneh yang nggak bakal ada artinya",
              startMs: 20450,
              endMs: 22350,
              timestampMs: 21400,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "buat orang lain.",
              startMs: 22400,
              endMs: 23900,
              timestampMs: 23150,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Pesan pun langsung dikunci dalam kapsul",
              startMs: 24050,
              endMs: 26300,
              timestampMs: 25175,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "sebelum meluncur keluar ke jaringan!",
              startMs: 26350,
              endMs: 28730,
              timestampMs: 27540,
              confidence: null,
            },
          ]}
        />
      </Sequence>

      <Sequence from={Math.round(0.05 * fps)} layout="none">
        <Audio name="SFX Rewind" src={SFX_REWIND} volume={0.24} />
      </Sequence>
      <Sequence from={Math.round(9.8 * fps)} layout="none">
        <Audio name="SFX Key Orbit" src={SFX_POP} volume={0.2} />
      </Sequence>
      <Sequence from={Math.round(17.3 * fps)} durationInFrames={Math.round(5.2 * fps)} layout="none">
        <Audio name="SFX Scramble Encrypt" src={SFX_SCRAMBLE} volume={0.18} />
      </Sequence>
      <Sequence from={Math.round(24.3 * fps)} layout="none">
        <Audio name="SFX Lock Seal" src={SFX_LOCK_SEAL} volume={0.36} />
      </Sequence>
      <Sequence from={Math.round(25.8 * fps)} layout="none">
        <Audio name="SFX Capsule Emerge" src={SFX_WHOOSH} volume={0.24} />
      </Sequence>
    </AbsoluteFill>
  );
};

export const Scene3Encrypt = Interactive.create({
  Component: Scene3Inner,
  layout: "absolute-fill",
});
