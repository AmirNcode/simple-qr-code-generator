import type { ColorConfig, Contents, QRConfig } from "./types";

/** A solid-color field with a sensible gradient fallback ready to go. */
export function solidColor(color: string, gradientEnd = "#777777"): ColorConfig {
  return {
    mode: "single",
    color,
    gradient: {
      type: "linear",
      rotation: 0,
      start: color,
      end: gradientEnd,
    },
  };
}

export const DEFAULT_CONTENTS: Contents = {
  url: { url: "" },
  text: { text: "" },
  wifi: { ssid: "", password: "", encryption: "WPA", hidden: false },
  email: { to: "", subject: "", body: "" },
  phone: { number: "" },
  sms: { number: "", message: "" },
  vcard: {
    firstName: "",
    lastName: "",
    org: "",
    title: "",
    phone: "",
    email: "",
    url: "",
    address: "",
  },
  geo: { lat: "", lng: "" },
  event: { title: "", location: "", start: "", end: "", description: "" },
};

export function createDefaultConfig(): QRConfig {
  return {
    activeType: "url",
    contents: structuredClone(DEFAULT_CONTENTS),
    style: {
      size: 320,
      margin: 12,
      dotsType: "square",
      dotsColor: solidColor("#1f2937"),
      cornersSquareType: "square",
      cornersSquareColor: solidColor("#111827"),
      cornersDotType: "square",
      cornersDotColor: solidColor("#111827"),
      backgroundColor: solidColor("#ffffff"),
      backgroundTransparent: false,
      errorCorrection: "Q",
    },
    logo: {
      src: null,
      name: null,
      imageSize: 0.4,
      margin: 6,
      hideBackgroundDots: true,
    },
  };
}

/** Placeholder shown in the preview before the user types anything. */
export const PLACEHOLDER_DATA = "https://example.com";
