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
import { LaptopHacker } from "../components/LaptopHacker";
import { NetworkCurve } from "../components/NetworkPath";
import { PhoneMockup } from "../components/PhoneMockup";
import { headingFont } from "../fonts";

const VO_SRC = staticFile("assets/audio/vo/vo_scene1.mp3");
const SFX_WHOOSH = staticFile("assets/audio/sfx/sfx-whoosh.wav");
const SFX_POP = staticFile("assets/audio/sfx/sfx-pop.wav");

const Scene1Inner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const voStart = Math.round(0.3 * fps); // 18

  // 0s -> 10.3s: Cafe scene; 10.3s -> 11.7s: Zoom-out transition to network
  const switchStart = Math.round(10.3 * fps);
  const switchEnd = Math.round(11.7 * fps);
  const netReveal = interpolate(frame, [switchStart, switchEnd], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // Host transitions from large center cafe greeting to lower-left corner
  const hostScale = interpolate(netReveal, [0, 1], [0.88, 0.56]);
  const hostLeft = interpolate(netReveal, [0, 1], [820, 86]);
  const hostTop = interpolate(netReveal, [0, 1], [115, 368]);
  // Ease arm back down smoothly after the opening greeting
  const waveBlend = interpolate(
    frame,
    [Math.round(4.2 * fps), Math.round(5.0 * fps)],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    },
  );
  const hostLeftArmDeg =
    interpolate(waveBlend, [0, 1], [12, 118]) +
    waveBlend * Math.sin((frame / fps) * 6.5) * 16;

  // Cafe wifi signal pulse
  const wifiPulse = 1 + Math.sin((frame / fps) * 4) * 0.08;
  const wifiOpacity = interpolate(netReveal, [0, 0.6], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Network topology elements pop in with easeOutBack
  const topologyPop = interpolate(
    frame,
    [Math.round(10.7 * fps), Math.round(12.2 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.back(1.4)),
    },
  );
  const nodesPop = interpolate(
    frame,
    [Math.round(12.6 * fps), Math.round(14.1 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.back(1.5)),
    },
  );

  // Hero title bounce aligned with "Yuk, kita intip di balik layar!"
  const titlePop = interpolate(
    frame,
    [Math.round(16.8 * fps), Math.round(17.9 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.back(1.7)),
    },
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#091124" }}>
      {/* Warm Cafe Background */}
      <Img
        src={staticFile("assets/backgrounds/bg-cafe.png")}
        style={{
          position: "absolute",
          inset: 0,
          width: 1920,
          height: 1080,
          opacity: 1 - netReveal,
          scale: `${1 + netReveal * 0.14}`,
        }}
      />

      {/* Deep Network Background */}
      <Img
        src={staticFile("assets/backgrounds/bg-network.png")}
        style={{
          position: "absolute",
          inset: 0,
          width: 1920,
          height: 1080,
          opacity: netReveal,
        }}
      />

      {/* Floating Wi-Fi Icon beside Host in Cafe */}
      {wifiOpacity > 0.01 ? (
        <Img
          src={staticFile("assets/icons/wifi-signal.png")}
          style={{
            position: "absolute",
            left: 1125,
            top: 155,
            width: 145,
            height: 145,
            opacity: wifiOpacity,
            scale: `${wifiPulse}`,
          }}
        />
      ) : null}

      {/* Network Topology Layer (revealed on zoom-out) */}
      {netReveal > 0.05 ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: netReveal,
            pointerEvents: "none",
          }}
        >
          {/* Animated Network Paths */}
          <svg
            width={1920}
            height={1080}
            viewBox="0 0 1920 1080"
            style={{ position: "absolute", inset: 0 }}
          >
            <NetworkCurve
              d="M 620,470 C 760,360 860,305 985,305"
              color="#38BDF8"
              strokeWidth={5}
              dashSpeed={-2.2}
              opacity={nodesPop * 0.8}
            />
            <NetworkCurve
              d="M 1135,305 C 1260,305 1360,360 1500,470"
              color="#38BDF8"
              strokeWidth={5}
              dashSpeed={-2.2}
              opacity={nodesPop * 0.8}
            />
            <NetworkCurve
              d="M 620,520 C 780,640 880,655 960,655"
              color="#EF4444"
              strokeWidth={4}
              dashSpeed={-2.8}
              opacity={nodesPop * 0.65}
            />
            <NetworkCurve
              d="M 1160,655 C 1280,655 1380,630 1500,520"
              color="#EF4444"
              strokeWidth={4}
              dashSpeed={-2.8}
              opacity={nodesPop * 0.65}
            />
          </svg>

          {/* Alice Phone (Left) */}
          <div
            style={{
              position: "absolute",
              left: 420,
              top: 255,
              scale: `${topologyPop}`,
              opacity: topologyPop,
            }}
          >
            <PhoneMockup
              owner="krabs"
              mode="idle"
              badgeTone="neutral"
              scale={0.54}
            />
          </div>

          {/* Server (Center-Top, clear below Hero Banner) */}
          <div
            style={{
              position: "absolute",
              left: 992,
              top: 215,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8,
              scale: `${nodesPop}`,
              opacity: nodesPop,
            }}
          >
            <Img
              src={staticFile("assets/icons/server-rack.png")}
              style={{ width: 136, height: 162, objectFit: "contain" }}
            />
            <span
              style={{
                fontFamily: headingFont,
                fontSize: 21,
                fontWeight: 800,
                color: "#7DD3FC",
                letterSpacing: 1,
              }}
            >
              SERVER
            </span>
          </div>

          {/* Red Hacker Laptop (Center-Bottom) */}
          <div
            style={{
              position: "absolute",
              left: 880,
              top: 525,
              scale: `${nodesPop}`,
              opacity: nodesPop,
            }}
          >
            <LaptopHacker
              state="idle"
              radarActive={frame > Math.round(13.8 * fps)}
              scale={0.68}
            />
          </div>

          {/* Bob Phone (Right) */}
          <div
            style={{
              position: "absolute",
              left: 1465,
              top: 255,
              scale: `${topologyPop}`,
              opacity: topologyPop,
            }}
          >
            <PhoneMockup
              owner="spongebob"
              mode="idle"
              badgeTone="neutral"
              scale={0.54}
            />
          </div>
        </div>
      ) : null}

      <HostCharacter
        voSrc={VO_SRC}
        voStartFrame={voStart}
        leftArmDeg={hostLeftArmDeg}
        rightArmDeg={-12}
        scale={hostScale}
        style={{
          position: "absolute",
          left: hostLeft,
          top: hostTop,
        }}
      />

      {/* Hero Title Banner (15.1s -> 18.75s) */}
      {titlePop > 0.01 ? (
        <div
          style={{
            position: "absolute",
            top: 42,
            left: 0,
            right: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            scale: `${titlePop}`,
            opacity: titlePop,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              padding: "16px 46px",
              borderRadius: 24,
              backgroundColor: "rgba(15, 29, 64, 0.9)",
              border: "3px solid #38BDF8",
              boxShadow: "0 18px 46px rgba(2, 6, 23, 0.65)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 4,
            }}
          >
            <span
              style={{
                fontFamily: headingFont,
                fontSize: 56,
                fontWeight: 800,
                color: "#FFFFFF",
                letterSpacing: 3,
              }}
            >
              BEHIND THE MESSAGE
            </span>
            <span
              style={{
                fontFamily: headingFont,
                fontSize: 24,
                fontWeight: 700,
                color: "#7DD3FC",
                letterSpacing: 1,
              }}
            >
              Rahasia di Balik Layar Chat
            </span>
          </div>
        </div>
      ) : null}

      {/* Synchronized VO Audio + Captions */}
      <Sequence from={voStart} layout="none">
        <Audio name="VO Scene 1" src={VO_SRC} />
        <CleanCaptions
          name="Captions Scene 1"
          width={1520}
          style={{
            position: "absolute",
            bottom: 58,
            translate: "200px 0px",
          }}
          captions={[
            {
              text: "Setiap hari kita kirim",
              startMs: 50,
              endMs: 1613,
              timestampMs: 832,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "ratusan chat pribadi lewat HP maupun laptop.",
              startMs: 1626,
              endMs: 4887,
              timestampMs: 3256,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Tapi pernah kepikiran nggak,",
              startMs: 5281,
              endMs: 6993,
              timestampMs: 6137,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "pas kamu pencet tombol kirim di Wi-Fi kafe,",
              startMs: 7387,
              endMs: 10200,
              timestampMs: 8794,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "sebenarnya pesanmu langsung sampai ke temanmu,",
              startMs: 10607,
              endMs: 13338,
              timestampMs: 11972,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "atau ada yang bisa ngintip di tengah jalan?",
              startMs: 13691,
              endMs: 16083,
              timestampMs: 14887,
              confidence: null,
              pageBreakAfter: true,
            },
            {
              text: "Yuk, kita intip di balik layar!",
              startMs: 16477,
              endMs: 19208,
              timestampMs: 17842,
              confidence: null,
            },
          ]}
        />
      </Sequence>

      <Sequence from={switchStart} layout="none">
        <Audio name="SFX Zoom Out" src={SFX_WHOOSH} volume={0.26} />
      </Sequence>
      <Sequence from={Math.round(10.8 * fps)} layout="none">
        <Audio name="SFX Phones Pop" src={SFX_POP} volume={0.2} />
      </Sequence>
      <Sequence from={Math.round(12.7 * fps)} layout="none">
        <Audio name="SFX Nodes Pop" src={SFX_POP} volume={0.2} />
      </Sequence>
      <Sequence from={Math.round(16.8 * fps)} layout="none">
        <Audio name="SFX Title Pop" src={SFX_POP} volume={0.28} />
      </Sequence>
    </AbsoluteFill>
  );
};

export const Scene1Hook = Interactive.create({
  Component: Scene1Inner,
  layout: "absolute-fill",
});
