import React from "react";
import { useWindowedAudioData, visualizeAudio } from "@remotion/media-utils";
import { Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

export type EyeState = "open" | "blink" | "happy";
export type MouthState = "idle" | "talkSmall" | "talkOpen" | "talkO";

type HostCharacterProps = {
  readonly voSrc?: string;
  readonly voStartFrame?: number;
  readonly eyeState?: EyeState;
  readonly leftArmDeg?: number;
  readonly rightArmDeg?: number;
  readonly headDeg?: number;
  readonly waveLeftArm?: boolean;
  readonly gestureRightArm?: boolean;
  readonly scale?: number;
  readonly waistUp?: boolean;
  readonly style?: React.CSSProperties;
};

const RIG = {
  width: 320,
  height: 916,
  bodyTop: 216,
  neckAnchor: { x: 160, y: 246 },
  shoulderLeft: { x: 88, y: 322 },
  shoulderRight: { x: 232, y: 322 },
  head: { left: 30, top: 0, width: 260, height: 280, pivotX: 130, pivotY: 246 },
  arm: { width: 140, height: 320, pivotX: 70, pivotY: 48 },
  eyesOffset: { left: 60, top: 104, width: 140, height: 100 },
  mouthOffset: { left: 90, top: 190, width: 80, height: 60 },
} as const;

const EYE_FILES: Record<EyeState, string> = {
  open: "assets/characters/face/eyes-open.png",
  blink: "assets/characters/face/eyes-blink.png",
  happy: "assets/characters/face/eyes-happy.png",
};

const MOUTH_FILES: Record<MouthState, string> = {
  idle: "assets/characters/face/mouth-idle.png",
  talkSmall: "assets/characters/face/mouth-talk-small.png",
  talkOpen: "assets/characters/face/mouth-talk-open.png",
  talkO: "assets/characters/face/mouth-talk-o.png",
};

const AudioReactiveMouth: React.FC<{
  readonly voSrc: string;
  readonly voStartFrame: number;
}> = ({ voSrc, voStartFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const audioFrame = frame - voStartFrame;
  const clampedAudioFrame = Math.max(0, audioFrame);

  const { audioData, dataOffsetInSeconds } = useWindowedAudioData({
    src: voSrc,
    frame: clampedAudioFrame,
    fps,
    windowInSeconds: 30,
  });

  let mouth: MouthState = "idle";
  let talkScaleY = 1;

  if (audioData && audioFrame >= 0) {
    const frequencies = visualizeAudio({
      fps,
      frame: audioFrame,
      audioData,
      numberOfSamples: 64,
      optimizeFor: "speed",
      dataOffsetInSeconds,
    });

    const lowSlice = frequencies.slice(1, 7);
    const midSlice = frequencies.slice(7, 22);
    const lowEnergy =
      lowSlice.reduce((sum, val) => sum + val, 0) / lowSlice.length;
    const midEnergy =
      midSlice.reduce((sum, val) => sum + val, 0) / midSlice.length;
    const vocalEnergy = lowEnergy * 0.55 + midEnergy * 0.45;

    if (vocalEnergy < 0.03) {
      mouth = "idle";
    } else if (vocalEnergy < 0.085) {
      mouth = "talkSmall";
      talkScaleY = 1 + Math.min(0.08, vocalEnergy * 0.6);
    } else if (lowEnergy > midEnergy * 1.45 && lowEnergy > 0.1) {
      mouth = "talkO";
      talkScaleY = 1 + Math.min(0.12, vocalEnergy * 0.4);
    } else {
      mouth = "talkOpen";
      talkScaleY = 1 + Math.min(0.14, vocalEnergy * 0.45);
    }
  }

  return (
    <Img
      src={staticFile(MOUTH_FILES[mouth])}
      style={{
        position: "absolute",
        left: RIG.mouthOffset.left,
        top: RIG.mouthOffset.top,
        width: RIG.mouthOffset.width,
        height: RIG.mouthOffset.height,
        scale: `1 ${talkScaleY}`,
        transformOrigin: "40px 22px",
      }}
    />
  );
};

export const HostCharacter: React.FC<HostCharacterProps> = ({
  voSrc,
  voStartFrame = 0,
  eyeState,
  leftArmDeg = 10,
  rightArmDeg = -10,
  headDeg = 0,
  waveLeftArm = false,
  gestureRightArm = false,
  scale = 1,
  waistUp = false,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Gentle organic breathing & head nod
  const breathY = Math.sin((frame / fps) * 2.4) * 3.5;
  const idleHeadTilt =
    headDeg + Math.sin((frame / fps) * 1.7) * 1.8;

  // Automatic blinking every ~3.4s (when not overridden by "happy")
  const blinkCycle = frame % Math.round(fps * 3.4);
  const isAutoBlink = blinkCycle >= Math.round(fps * 3.22) && blinkCycle < Math.round(fps * 3.35);
  const activeEye: EyeState =
    eyeState ?? (isAutoBlink ? "blink" : "open");

  const effectiveLeftArm = waveLeftArm
    ? leftArmDeg + Math.sin((frame / fps) * 6.5) * 16
    : leftArmDeg + Math.sin((frame / fps) * 2.1) * 1.8;

  const effectiveRightArm = gestureRightArm
    ? rightArmDeg + Math.sin((frame / fps) * 3.4) * 4.5
    : rightArmDeg - Math.sin((frame / fps) * 2.1) * 1.8;

  const visibleHeight = waistUp ? 535 : RIG.height;

  const rigContent = (
    <div
      style={{
        position: "relative",
        width: RIG.width,
        height: RIG.height,
        scale: `${scale}`,
        transformOrigin: "top left",
      }}
    >
      {/* Left arm renders behind torso */}
      <Img
        src={staticFile("assets/characters/host-arm-left.png")}
        style={{
          position: "absolute",
          left: RIG.shoulderLeft.x - RIG.arm.pivotX,
          top: RIG.shoulderLeft.y - RIG.arm.pivotY + breathY,
          width: RIG.arm.width,
          height: RIG.arm.height,
          rotate: `${effectiveLeftArm}deg`,
          transformOrigin: `${RIG.arm.pivotX}px ${RIG.arm.pivotY}px`,
        }}
      />

      {/* Right arm renders behind torso */}
      <Img
        src={staticFile("assets/characters/host-arm-right.png")}
        style={{
          position: "absolute",
          left: RIG.shoulderRight.x - RIG.arm.pivotX,
          top: RIG.shoulderRight.y - RIG.arm.pivotY + breathY,
          width: RIG.arm.width,
          height: RIG.arm.height,
          rotate: `${effectiveRightArm}deg`,
          transformOrigin: `${RIG.arm.pivotX}px ${RIG.arm.pivotY}px`,
        }}
      />

      <Img
        src={staticFile("assets/characters/host-body.png")}
        style={{
          position: "absolute",
          left: 0,
          top: RIG.bodyTop + breathY * 0.5,
          width: 320,
          height: 700,
        }}
      />

      <div
        style={{
          position: "absolute",
          left: RIG.head.left,
          top: RIG.head.top + breathY * 0.85,
          width: RIG.head.width,
          height: RIG.head.height,
          rotate: `${idleHeadTilt}deg`,
          transformOrigin: `${RIG.head.pivotX}px ${RIG.head.pivotY}px`,
        }}
      >
        <Img
          src={staticFile("assets/characters/host-head.png")}
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: RIG.head.width,
            height: RIG.head.height,
          }}
        />
        <Img
          src={staticFile(EYE_FILES[activeEye])}
          style={{
            position: "absolute",
            left: RIG.eyesOffset.left,
            top: RIG.eyesOffset.top,
            width: RIG.eyesOffset.width,
            height: RIG.eyesOffset.height,
          }}
        />
        {voSrc ? (
          <AudioReactiveMouth voSrc={voSrc} voStartFrame={voStartFrame} />
        ) : (
          <Img
            src={staticFile(MOUTH_FILES.idle)}
            style={{
              position: "absolute",
              left: RIG.mouthOffset.left,
              top: RIG.mouthOffset.top,
              width: RIG.mouthOffset.width,
              height: RIG.mouthOffset.height,
            }}
          />
        )}
      </div>
    </div>
  );

  return (
    <div
      style={{
        position: "relative",
        width: RIG.width * scale,
        height: visibleHeight * scale,
        pointerEvents: "none",
        ...style,
      }}
    >
      {waistUp ? (
        /* Wide mask box lets arms extend freely while softening the waist edge */
        <div
          style={{
            position: "absolute",
            left: -260,
            right: -260,
            top: -140,
            bottom: 0,
            paddingLeft: 260,
            paddingTop: 140,
            overflow: "hidden",
            WebkitMaskImage:
              "linear-gradient(to bottom, #000 0%, #000 84%, transparent 100%)",
            maskImage:
              "linear-gradient(to bottom, #000 0%, #000 84%, transparent 100%)",
          }}
        >
          {rigContent}
        </div>
      ) : (
        rigContent
      )}
    </div>
  );
};
