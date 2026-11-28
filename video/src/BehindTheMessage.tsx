import React from "react";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2Plaintext } from "./scenes/Scene2Plaintext";
import { Scene3Encrypt } from "./scenes/Scene3Encrypt";
import { Scene4Transmit } from "./scenes/Scene4Transmit";
import { Scene5Decrypt } from "./scenes/Scene5Decrypt";
import { Scene6Outro } from "./scenes/Scene6Outro";

export const BehindTheMessage: React.FC = () => {
  return (
    <TransitionSeries>
      <TransitionSeries.Sequence name="Scene 1 - Hook" durationInFrames={1125}>
        <Scene1Hook name="Scene 1 Hook" />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 15 })}
      />

      <TransitionSeries.Sequence
        name="Scene 2 - Plaintext"
        durationInFrames={1320}
      >
        <Scene2Plaintext name="Scene 2 Plaintext" />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 15 })}
      />

      <TransitionSeries.Sequence
        name="Scene 3 - Enkripsi"
        durationInFrames={1845}
      >
        <Scene3Encrypt name="Scene 3 Encrypt" />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 15 })}
      />

      <TransitionSeries.Sequence
        name="Scene 4 - Transmisi"
        durationInFrames={1800}
      >
        <Scene4Transmit name="Scene 4 Transmit" />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 15 })}
      />

      <TransitionSeries.Sequence
        name="Scene 5 - Dekripsi"
        durationInFrames={1545}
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
  );
};
