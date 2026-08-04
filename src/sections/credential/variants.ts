import type { CredentialVariant } from "./types";

export interface VariantStyle {
  bg: string;
  bgGradient: string;
  cardBg: string;
  text: string;
  textSecondary: string;
  accent: string;
  accentBg: string;
  border: string;
  headerBg: string;
  footerBg: string;
  pattern: string;
  photoRing: string;
}

export const VARIANT_STYLES: Record<CredentialVariant, VariantStyle> = {
  obra: {
    bg: "#1a1a1a",
    bgGradient: "linear-gradient(160deg, #1a1a1a 0%, #2d2d2d 100%)",
    cardBg: "#FFFBEB",
    text: "#1a1a1a",
    textSecondary: "#78716c",
    accent: "#F5B800",
    accentBg: "#F5B800",
    border: "#1a1a1a",
    headerBg: "#F5B800",
    footerBg: "#1a1a1a",
    pattern: "wood",
    photoRing: "#F5B800",
  },
  editorial: {
    bg: "#ffffff",
    bgGradient: "linear-gradient(160deg, #ffffff 0%, #f8fafc 100%)",
    cardBg: "#ffffff",
    text: "#0f172a",
    textSecondary: "#64748b",
    accent: "#1B3A8C",
    accentBg: "#1B3A8C",
    border: "#1B3A8C",
    headerBg: "#1B3A8C",
    footerBg: "#1B3A8C",
    pattern: "lines",
    photoRing: "#1B3A8C",
  },
  territorio: {
    bg: "#0c4a6e",
    bgGradient: "linear-gradient(160deg, #0c4a6e 0%, #075985 50%, #0369a1 100%)",
    cardBg: "#fef3c7",
    text: "#1c1917",
    textSecondary: "#78716c",
    accent: "#0ea5e9",
    accentBg: "#0ea5e9",
    border: "#0c4a6e",
    headerBg: "#0c4a6e",
    footerBg: "#0c4a6e",
    pattern: "collage",
    photoRing: "#0ea5e9",
  },
};
