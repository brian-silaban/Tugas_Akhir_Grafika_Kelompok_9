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
    [Math.round(19.2 * fps), Math.round(21.0 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  // Leg 1: Tuan Krabs -> above Laptop Merah -> Server (0.8s -> 20.5s)
  const leg1Progress = interpolate(
    frame,
    [Math.round(0.8 * fps), Math.round(20.5 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.3, 0.1, 0.3, 1),
    },
  );

  // Leg 2: Server -> SpongeBob (30.8s -> 38.4s)
  const leg2Progress = interpolate(
    frame,
    [Math.round(30.8 * fps), Math.round(38.4 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.25, 0.85, 0.35, 1),
    },
  );

  // Mysterious hacker intercepts ciphertext & fails (13.8s -> 18.2s shake)
  const isError = frame >= Math.round(13.8 * fps);
  const shakeIntensity = interpolate(
    frame,
    [Math.round(13.8 * fps), Math.round(15.6 * fps), Math.round(18.2 * fps)],
    [0, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  // Host smiles happily when hacker fails!
  const hostEye =
    frame >= Math.round(16.5 * fps) && frame <= Math.round(19.2 * fps)
      ? "happy"
      : undefined;

  // Align no-key badge with VO line "Karena nggak punya kunci pembukanya,"
  const noKeyPop = interpolate(
    frame,
    [Math.round(32.7 * fps), Math.round(33.6 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.back(1.6)),
    },
  );

  // Fade capsule into SpongeBob's screen instead of freezing on top of the chat bubble
  const leg2Opacity = interpolate(leg2Progress, [0.85, 1], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const leg2Scale = interpolate(leg2Progress, [0.85, 1], [0.62, 0.34], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Server routing pulse while packet passes through (20.4s -> 31.0s)
  const serverRouting =
    frame >= Math.round(20.4 * fps) && frame <= Math.round(31.0 * fps);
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
      {frame >= Math.round(0.8 * fps) && frame < Math.round(20.9 * fps) ? (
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

      {frame >= Math.round(30.8 * fps) && frame < Math.round(38.5 * fps) ? (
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
              startMs: 50,
              endMs: 2835,
              timestampMs: 1442,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "meluncur lewat jaringan.",
              startMs: 2849,
              endMs: 4642,
              timestampMs: 3746,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Lihat deh pas melewati Laptop Merah!",
              startMs: 5036,
              endMs: 7591,
              timestampMs: 6314,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Si penyadap misterius langsung nyoba",
              startMs: 7985,
              endMs: 10295,
              timestampMs: 9140,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "nyegat datanya.",
              startMs: 10308,
              endMs: 11395,
              timestampMs: 10852,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Eh, yang muncul di layarnya",
              startMs: 11789,
              endMs: 14031,
              timestampMs: 12910,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "cuma kode acak dan peringatan error!",
              startMs: 14045,
              endMs: 16490,
              timestampMs: 15268,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Gagal total!",
              startMs: 16884,
              endMs: 18175,
              timestampMs: 17530,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Lanjut, paketnya tiba di Server.",
              startMs: 18569,
              endMs: 21436,
              timestampMs: 20002,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Terus, Server bisa baca nggak?",
              startMs: 21830,
              endMs: 24452,
              timestampMs: 23141,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Nggak bisa juga!",
              startMs: 24846,
              endMs: 26164,
              timestampMs: 25505,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Pada End-to-End Encryption,",
              startMs: 26558,
              endMs: 28406,
              timestampMs: 27482,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Server itu cuma kayak kurir",
              startMs: 28786,
              endMs: 30675,
              timestampMs: 29730,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "yang meneruskan paket.",
              startMs: 30689,
              endMs: 32061,
              timestampMs: 31375,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Karena nggak punya kunci pembukanya,",
              startMs: 32455,
              endMs: 34724,
              timestampMs: 33590,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Server pun nggak bisa ngintip isi pesanmu.",
              startMs: 35159,
              endMs: 37904,
              timestampMs: 36532,
              confidence: null,
            },
          ]}
        />
      </Sequence>

      <Sequence from={Math.round(0.8 * fps)} layout="none">
        <Audio name="SFX Capsule Leg 1" src={SFX_WHOOSH} volume={0.26} />
      </Sequence>
      <Sequence from={Math.round(13.8 * fps)} layout="none">
        <Audio name="SFX Hacker Error" src={SFX_ERROR_BUZZ} volume={0.32} />
      </Sequence>
      <Sequence from={Math.round(20.4 * fps)} layout="none">
        <Audio name="SFX Server Routing" src={SFX_SERVER_PING} volume={0.26} />
      </Sequence>
      <Sequence from={Math.round(30.8 * fps)} layout="none">
        <Audio name="SFX Capsule Leg 2" src={SFX_WHOOSH} volume={0.24} />
      </Sequence>
    </AbsoluteFill>
  );
};

export const Scene4Transmit = Interactive.create({
  Component: Scene4Inner,
  layout: "absolute-fill",
});
