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
import { MotionPacket, NetworkCurve, RoutingRipple } from "../components/NetworkPath";
import { PhoneMockup } from "../components/PhoneMockup";
import { headingFont } from "../fonts";

const VO_SRC = staticFile("assets/audio/vo/vo_scene4.mp3");
const SFX_WHOOSH = staticFile("assets/audio/sfx/sfx-whoosh.wav");
const SFX_ERROR_BUZZ = staticFile("assets/audio/sfx/sfx-error-buzz.wav");
const SFX_SERVER_PING = staticFile("assets/audio/sfx/sfx-server-ping.wav");

const Scene4Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const voStart = Math.round(0.3 * fps); // 18

  // Smooth transition from danger bg (Laptop Merah phase) to safe indigo bg (Server phase)
  const bgBlend = interpolate(
    frame,
    [Math.round(15.3 * fps), Math.round(17.3 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  // Leg 1: Alice (left) -> above Laptop Merah -> Server (0.8s -> 17.3s)
  const leg1Progress = interpolate(
    frame,
    [Math.round(0.8 * fps), Math.round(17.3 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.3, 0.1, 0.3, 1),
    },
  );

  // Leg 2: Server -> Bob (right) (21.3s -> 29.2s)
  const leg2Progress = interpolate(
    frame,
    [Math.round(21.3 * fps), Math.round(29.2 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.25, 0.85, 0.35, 1),
    },
  );

  // Laptop Merah intercepts ciphertext & fails (8.3s -> 13.8s shake)
  const isError = frame >= Math.round(8.3 * fps);
  const shakeIntensity = interpolate(
    frame,
    [Math.round(8.3 * fps), Math.round(10.3 * fps), Math.round(13.1 * fps)],
    [0, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  // Host smiles happily when hacker fails!
  const hostEye =
    frame >= Math.round(10.3 * fps) && frame <= Math.round(14.8 * fps)
      ? "happy"
      : undefined;

  // Align no-key badge with VO line "Karena nggak punya kunci pembukanya"
  const noKeyPop = interpolate(
    frame,
    [Math.round(23.8 * fps), Math.round(24.7 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.back(1.6)),
    },
  );

  // Fade capsule into Bob's screen instead of freezing on top of the chat bubble
  const leg2Opacity = interpolate(leg2Progress, [0.85, 1], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const leg2Scale = interpolate(leg2Progress, [0.85, 1], [0.62, 0.34], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Server routing pulse while packet passes through (16.8s -> 23.3s)
  const serverRouting =
    frame >= Math.round(16.8 * fps) && frame <= Math.round(23.3 * fps);
  const serverPulse = serverRouting ? 1 + Math.sin(frame * 0.25) * 0.04 : 1;

  return (
    <AbsoluteFill style={{ backgroundColor: "#091124" }}>
      <Img
        src={staticFile("assets/backgrounds/bg-network-danger.png")}
        style={{
          position: "absolute",
          inset: 0,
          width: 1920,
          height: 1080,
          opacity: 1 - bgBlend,
        }}
      />
      <Img
        src={staticFile("assets/backgrounds/bg-network.png")}
        style={{
          position: "absolute",
          inset: 0,
          width: 1920,
          height: 1080,
          opacity: bgBlend,
        }}
      />

      <ConceptBadge
        label={
          bgBlend < 0.5
            ? "TRANSMISI AMAN: PENYADAP GAGAL MEMBACA"
            : "SERVER HANYA MENERUSKAN PAKET TERENKRIPSI"
        }
        tone={bgBlend < 0.5 ? "gold" : "blue"}
      />

      {/* Curved Cubic Bezier Transmission Paths */}
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <NetworkCurve
          d="M 555,410 C 710,560 880,460 1030,275"
          color="#38BDF8"
          strokeWidth={5}
          dashSpeed={-2.5}
          opacity={0.8}
        />
        <NetworkCurve
          d="M 1110,275 C 1280,275 1380,355 1545,410"
          color="#38BDF8"
          strokeWidth={5}
          dashSpeed={-2.5}
          opacity={0.8}
        />
      </svg>

      {/* Alice Phone (Far Left) */}
      <div style={{ position: "absolute", left: 325, top: 205 }}>
        <PhoneMockup
          owner="krabs"
          mode="ciphertext"
          badgeLabel="CIPHERTEXT"
          badgeTone="blue"
          scale={0.54}
        />
      </div>

      <RoutingRipple cx={1070} cy={250} active={serverRouting} color="#34D399" />

      {/* Server (Center-Top) */}
      <div
        style={{
          position: "absolute",
          left: 990,
          top: 155,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
          scale: `${serverPulse}`,
        }}
      >
        <Img
          src={staticFile("assets/icons/server-rack.png")}
          style={{ width: 160, height: 190, objectFit: "contain" }}
        />
        <span
          style={{
            fontFamily: headingFont,
            fontSize: 22,
            fontWeight: 800,
            color: serverRouting ? "#34D399" : "#7DD3FC",
            letterSpacing: 1,
          }}
        >
          {serverRouting ? "ROUTING PAKET..." : "SERVER"}
        </span>
      </div>

      {/* No-Key Badge over Server */}
      {noKeyPop > 0.01 ? (
        <div
          style={{
            position: "absolute",
            left: 1155,
            top: 145,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 6,
            scale: `${noKeyPop}`,
            opacity: noKeyPop,
          }}
        >
          <Img
            src={staticFile("assets/icons/no-key.png")}
            style={{ width: 105, height: 105 }}
          />
          <span
            style={{
              fontFamily: headingFont,
              fontSize: 18,
              fontWeight: 800,
              color: "#FCA5A5",
              backgroundColor: "rgba(15, 23, 42, 0.85)",
              padding: "4px 12px",
              borderRadius: 999,
            }}
          >
            TANPA KUNCI
          </span>
        </div>
      ) : null}

      {/* Red Hacker Laptop (Center-Bottom) */}
      <div style={{ position: "absolute", left: 825, top: 495 }}>
        <LaptopHacker
          state={isError ? "error" : "scanning"}
          radarActive={!isError}
          scanningProgress={isError ? 0 : (frame % 60) / 60}
          shakeIntensity={shakeIntensity}
          scale={0.78}
        />
      </div>

      {/* Bob Phone (Far Right) */}
      <div style={{ position: "absolute", left: 1500, top: 205 }}>
        <PhoneMockup
          owner="spongebob"
          mode={leg2Progress > 0.92 ? "ciphertext" : "idle"}
          scale={0.54}
        />
      </div>

      {/* Animated Capsule Along Bezier Leg 1 & Leg 2 */}
      {frame >= Math.round(0.8 * fps) && frame < Math.round(17.8 * fps) ? (
        <MotionPacket
          p0={{ x: 555, y: 410 }}
          p1={{ x: 710, y: 560 }}
          p2={{ x: 880, y: 460 }}
          p3={{ x: 1030, y: 275 }}
          progress={leg1Progress}
          variant="encrypted"
          scale={0.62}
        />
      ) : null}

      {frame >= Math.round(21.3 * fps) && frame < Math.round(29.3 * fps) ? (
        <MotionPacket
          p0={{ x: 1110, y: 275 }}
          p1={{ x: 1280, y: 275 }}
          p2={{ x: 1380, y: 355 }}
          p3={{ x: 1545, y: 410 }}
          progress={leg2Progress}
          variant="encrypted"
          scale={leg2Scale}
          opacity={leg2Opacity}
        />
      ) : null}

      {/* Host Waist-Up in Lower-Left Corner */}
      <HostCharacter
        voSrc={VO_SRC}
        voStartFrame={voStart}
        eyeState={hostEye}
        leftArmDeg={12}
        rightArmDeg={-15}
        waistUp
        scale={0.74}
        style={{
          position: "absolute",
          left: 56,
          top: 465,
        }}
      />

      {/* Synchronized VO Audio + Captions */}
      <Sequence from={voStart} layout="none">
        <Audio name="VO Scene 4" src={VO_SRC} />
        <CleanCaptions
          name="Captions Scene 4"
          width={1520}
          style={{
            position: "absolute",
            bottom: 58,
            translate: "200px 0px",
          }}
          captions={[
            {
              text: "Sekarang, kapsul Ciphertext ini",
              startMs: 150,
              endMs: 1850,
              timestampMs: 1000,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "meluncur lewat jaringan.",
              startMs: 1900,
              endMs: 3500,
              timestampMs: 2700,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Lihat pas melewati Laptop Merah!",
              startMs: 3650,
              endMs: 5450,
              timestampMs: 4550,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Si penyadap misterius nyoba nyegat...",
              startMs: 5650,
              endMs: 8050,
              timestampMs: 6850,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "eh, yang muncul cuma kode acak",
              startMs: 8200,
              endMs: 10500,
              timestampMs: 9350,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "dan peringatan error! Gagal total!",
              startMs: 10550,
              endMs: 13700,
              timestampMs: 12125,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Lanjut, paketnya tiba di Server.",
              startMs: 13850,
              endMs: 15950,
              timestampMs: 14900,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Terus, Server bisa baca nggak?",
              startMs: 16150,
              endMs: 18100,
              timestampMs: 17125,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Nggak bisa juga!",
              startMs: 18300,
              endMs: 19500,
              timestampMs: 18900,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Pada End-to-End Encryption,",
              startMs: 19550,
              endMs: 21550,
              timestampMs: 20550,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Server cuma kurir penerus paket.",
              startMs: 21600,
              endMs: 23900,
              timestampMs: 22750,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Karena nggak punya kunci pembukanya,",
              startMs: 23950,
              endMs: 25800,
              timestampMs: 24875,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Server pun nggak bisa ngintip pesanmu.",
              startMs: 25850,
              endMs: 28290,
              timestampMs: 27070,
              confidence: null,
            },
          ]}
        />
      </Sequence>

      <Sequence from={Math.round(0.8 * fps)} layout="none">
        <Audio name="SFX Capsule Leg 1" src={SFX_WHOOSH} volume={0.26} />
      </Sequence>
      <Sequence from={Math.round(8.3 * fps)} layout="none">
        <Audio name="SFX Hacker Error" src={SFX_ERROR_BUZZ} volume={0.32} />
      </Sequence>
      <Sequence from={Math.round(17.0 * fps)} layout="none">
        <Audio name="SFX Server Routing" src={SFX_SERVER_PING} volume={0.26} />
      </Sequence>
      <Sequence from={Math.round(21.3 * fps)} layout="none">
        <Audio name="SFX Capsule Leg 2" src={SFX_WHOOSH} volume={0.24} />
      </Sequence>
    </AbsoluteFill>
  );
};

export const Scene4Transmit = Interactive.create({
  Component: Scene4Inner,
  layout: "absolute-fill",
});
