import React from "react";
import { Composition, Folder } from "remotion";
import { BehindTheMessage } from "./BehindTheMessage";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2Plaintext } from "./scenes/Scene2Plaintext";
import { Scene3Encrypt } from "./scenes/Scene3Encrypt";
import { Scene4Transmit } from "./scenes/Scene4Transmit";
import { Scene5Decrypt } from "./scenes/Scene5Decrypt";
import { Scene6Outro } from "./scenes/Scene6Outro";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="BehindTheMessage"
        component={BehindTheMessage}
        durationInFrames={10575}
        fps={60}
        width={1920}
        height={1080}
      />
      <Folder name="Scenes">
        <Composition
          id="Scene1Hook"
          component={Scene1Hook}
          durationInFrames={1260}
          fps={60}
          width={1920}
          height={1080}
        />
        <Composition
          id="Scene2Plaintext"
          component={Scene2Plaintext}
          durationInFrames={1680}
          fps={60}
          width={1920}
          height={1080}
        />
        <Composition
          id="Scene3Encrypt"
          component={Scene3Encrypt}
          durationInFrames={2190}
          fps={60}
          width={1920}
          height={1080}
        />
        <Composition
          id="Scene4Transmit"
          component={Scene4Transmit}
          durationInFrames={2370}
          fps={60}
          width={1920}
          height={1080}
        />
        <Composition
          id="Scene5Decrypt"
          component={Scene5Decrypt}
          durationInFrames={1920}
          fps={60}
          width={1920}
          height={1080}
        />
        <Composition
          id="Scene6Outro"
          component={Scene6Outro}
          durationInFrames={1230}
          fps={60}
          width={1920}
          height={1080}
        />
      </Folder>
    </>
  );
};
