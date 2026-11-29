import React from "react";
import type { Caption } from "@remotion/captions";
import { createTikTokStyleCaptions } from "@remotion/captions";
import {
  Interactive,
  useCurrentFrame,
  useVideoConfig,
  type InteractivitySchema,
} from "remotion";
import { headingFont } from "../fonts";

const cleanCaptionsSchema = {
  ...Interactive.captionsSchema,
  width: {
    type: "number",
    default: 1520,
    description: "Caption container width",
    hiddenFromList: false,
  },
  combineTokensWithinMilliseconds: {
    type: "number",
    default: 2600,
    description: "Combine tokens within (ms)",
    hiddenFromList: false,
  },
} satisfies InteractivitySchema;

type CleanCaptionsProps = {
  width: number;
  captions: Caption[];
  combineTokensWithinMilliseconds?: number;
  style?: React.CSSProperties;
};

const CleanCaptionsContent: React.FC<CleanCaptionsProps> = ({
  width,
  captions,
  combineTokensWithinMilliseconds = 2600,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { pages } = createTikTokStyleCaptions({
    captions,
    combineTokensWithinMilliseconds,
  });

  const currentTimeMs = (frame / fps) * 1000;
  const activePage = pages.find(
    (page, index) =>
      currentTimeMs >= page.startMs &&
      currentTimeMs < (pages[index + 1]?.startMs ?? Infinity),
  );

  // Keep each phrase visible until 220ms after its last spoken word so pauses stay crisp
  const lastToMs =
    activePage?.tokens[activePage.tokens.length - 1]?.toMs ??
    (activePage ? activePage.startMs + 1200 : 0);
  const visiblePage =
    activePage && currentTimeMs < lastToMs + 220 ? activePage : null;

  return (
    <div
      style={{
        width,
        minHeight: 72,
        backgroundColor: "transparent",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: "0 24px",
        pointerEvents: "none",
        ...style,
      }}
    >
      {visiblePage ? (
        <span
          style={{
            fontFamily: headingFont,
            fontSize: 42,
            fontWeight: 800,
            lineHeight: 1.25,
            color: "#FFFFFF",
            letterSpacing: "0.01em",
            WebkitTextStroke: "8px rgba(9, 17, 36, 0.94)",
            paintOrder: "stroke fill",
            textShadow: "0 4px 14px rgba(2, 6, 23, 0.88)",
            textWrap: "balance",
            whiteSpace: "pre-wrap",
          }}
        >
          {visiblePage.text}
        </span>
      ) : null}
    </div>
  );
};

export const CleanCaptions = Interactive.create({
  Component: CleanCaptionsContent,
  componentName: "<CleanCaptions>",
  schema: cleanCaptionsSchema,
  layout: "none",
});
