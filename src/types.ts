/**
 * Central data model for SimpleQR.
 *
 * One `QRConfig` object is the single source of truth for the whole app:
 * the UI edits it, persistence saves it, and `buildOptions` maps it to the
 * options consumed by `qr-code-styling`.
 */

// ---------------------------------------------------------------------------
// Content
// ---------------------------------------------------------------------------

export type ContentType =
  | "url"
  | "text"
  | "wifi"
  | "email"
  | "phone"
  | "sms"
  | "vcard"
  | "geo"
  | "event";

export interface UrlContent {
  url: string;
}

export interface TextContent {
  text: string;
}

export type WifiEncryption = "WPA" | "WEP" | "nopass";

export interface WifiContent {
  ssid: string;
  password: string;
  encryption: WifiEncryption;
  hidden: boolean;
}

export interface EmailContent {
  to: string;
  subject: string;
  body: string;
}

export interface PhoneContent {
  number: string;
}

export interface SmsContent {
  number: string;
  message: string;
}

export interface VcardContent {
  firstName: string;
  lastName: string;
  org: string;
  title: string;
  phone: string;
  email: string;
  url: string;
  address: string;
}

export interface GeoContent {
  lat: string;
  lng: string;
}

export interface EventContent {
  title: string;
  location: string;
  start: string; // value from <input type="datetime-local">
  end: string; // value from <input type="datetime-local">
  description: string;
}

/** Every content type's state is kept so switching tabs never loses input. */
export interface Contents {
  url: UrlContent;
  text: TextContent;
  wifi: WifiContent;
  email: EmailContent;
  phone: PhoneContent;
  sms: SmsContent;
  vcard: VcardContent;
  geo: GeoContent;
  event: EventContent;
}

// ---------------------------------------------------------------------------
// Style
// ---------------------------------------------------------------------------

export type DotType =
  | "square"
  | "rounded"
  | "dots"
  | "classy"
  | "classy-rounded"
  | "extra-rounded";

export type CornerSquareType = "square" | "dot" | "extra-rounded";
export type CornerDotType = "square" | "dot";
export type ErrorCorrectionLevel = "L" | "M" | "Q" | "H";

export type ColorMode = "single" | "gradient";
export type GradientType = "linear" | "radial";

export interface ColorConfig {
  mode: ColorMode;
  /** Used when `mode === "single"`. */
  color: string;
  gradient: {
    type: GradientType;
    /** Rotation in degrees (converted to radians at build time). */
    rotation: number;
    start: string;
    end: string;
  };
}

export interface StyleConfig {
  /** QR is square; this is width and height in px. */
  size: number;
  /** Quiet-zone margin in px. */
  margin: number;

  dotsType: DotType;
  dotsColor: ColorConfig;

  cornersSquareType: CornerSquareType;
  cornersSquareColor: ColorConfig;

  cornersDotType: CornerDotType;
  cornersDotColor: ColorConfig;

  backgroundColor: ColorConfig;
  backgroundTransparent: boolean;

  errorCorrection: ErrorCorrectionLevel;
}

// ---------------------------------------------------------------------------
// Logo
// ---------------------------------------------------------------------------

export interface LogoConfig {
  /** Data URL of the uploaded image, or null when no logo. */
  src: string | null;
  /** Friendly file name, for display only. */
  name: string | null;
  /** Fraction of the QR the logo occupies (0–1). */
  imageSize: number;
  /** Gap in px between logo and surrounding dots. */
  margin: number;
  /** Clear dots behind the logo so it reads cleanly. */
  hideBackgroundDots: boolean;
}

// ---------------------------------------------------------------------------
// Top-level config + templates
// ---------------------------------------------------------------------------

export interface QRConfig {
  activeType: ContentType;
  contents: Contents;
  style: StyleConfig;
  logo: LogoConfig;
}

export interface Template {
  id: string;
  name: string;
  config: QRConfig;
  createdAt: number;
}
