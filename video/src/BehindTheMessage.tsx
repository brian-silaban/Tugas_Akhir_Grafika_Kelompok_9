import React from "react";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2Plaintext } from "./scenes/Scene2Plaintext";
import { Scene3Encrypt } from "./scenes/Scene3Encrypt";
import { Scene4Transmit } from "./scenes/Scene4Transmit";
import { Scene5Decrypt } from "./scenes/Scene5Decrypt";
import { Scene6Outro } from "./scenes/Scene6Outro";

const BGM_SRC = staticFile("assets/audio/bgm/bgm-ambient-tech.wav");

const BgmTrack: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Keep background music low so Indonesian VO remains dominant throughout.
  const volume = interpolate(
    frame,
    [0, Math.round(1.5 * fps), durationInFrames - Math.round(2.0 * fps), durationInFrames],
    [0, 0.13, 0.13, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  return <Audio name="BGM Ambient Tech" src={BGM_SRC} loop volume={volume} />;
};

export const BehindTheMessage: React.FC = () => {
  return (
    <>
      <BgmTrack />
      <TransitionSeries>
      <TransitionSeries.Sequence name="Scene 1 - Hook" durationInFrames={1080}>
        <Scene1Hook name="Scene 1 Hook" />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 15 })}
      />

      <TransitionSeries.Sequence
        name="Scene 2 - Plaintext"
        durationInFrames={1305}
      >
        <Scene2Plaintext name="Scene 2 Plaintext" />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 15 })}
      />

      <TransitionSeries.Sequence
        name="Scene 3 - Enkripsi"
        durationInFrames={1815}
      >
        <Scene3Encrypt name="Scene 3 Encrypt" />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 15 })}
      />

      <TransitionSeries.Sequence
        name="Scene 4 - Transmisi"
        durationInFrames={1695}
      >
        <Scene4Transmit name="Scene 4 Transmit" />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 15 })}
      />

      <TransitionSeries.Sequence
        name="Scene 5 - Dekripsi"
        durationInFrames={1380}
      >
        <Scene5Decrypt name="Scene 5 Decrypt" />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 15 })}
      />

      <TransitionSeries.Sequence
        name="Scene 6 - Penutup"
        durationInFrames={1020}
      >
        <Scene6Outro name="Scene 6 Outro" />
      </TransitionSeries.Sequence>
      </TransitionSeries>
    </>
  );
};
