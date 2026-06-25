import type QRCodeStyling from "qr-code-styling";
import type { QRConfig } from "../types";

export type ExportExtension = "png" | "svg";

/** Trigger a browser download of the current QR in the requested format. */
export async function downloadQR(
  qr: QRCodeStyling,
  name: string,
  extension: ExportExtension,
): Promise<void> {
  await qr.download({ name, extension });
}

/** Turn arbitrary text into a safe, lowercase file-name slug. */
export function slugify(value: string, fallback = "qr-code"): string {
  const slug = value
    .toLowerCase()
    .trim()
    .replace(/^https?:\/\//, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
  return slug || fallback;
}

/** Suggest a download file name based on the active content. */
export function suggestFileName(config: QRConfig): string {
  const { activeType, contents } = config;
  switch (activeType) {
    case "url":
      return slugify(contents.url.url);
    case "text":
      return slugify(contents.text.text);
    case "wifi":
      return slugify(contents.wifi.ssid, "wifi");
    case "email":
      return slugify(contents.email.to, "email");
    case "phone":
      return slugify(contents.phone.number, "phone");
    case "sms":
      return slugify(contents.sms.number, "sms");
    case "vcard":
      return slugify(
        `${contents.vcard.firstName}-${contents.vcard.lastName}`,
        "contact",
      );
    case "geo":
      return slugify(`${contents.geo.lat}-${contents.geo.lng}`, "location");
    case "event":
      return slugify(contents.event.title, "event");
    default:
      return "qr-code";
  }
}
