import { loadFont as loadPlusJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";

const jakarta = loadPlusJakarta("normal", {
  weights: ["500", "700", "800"],
  subsets: ["latin"],
});

const jetbrains = loadJetBrainsMono("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
});

export const headingFont = jakarta.fontFamily;
export const monoFont = jetbrains.fontFamily;
