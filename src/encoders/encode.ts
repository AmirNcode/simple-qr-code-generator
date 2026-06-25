/**
 * Content encoders: pure functions that turn typed form fields into the exact
 * string a QR scanner expects for each content type. No React, no DOM — fully
 * unit-testable.
 *
 * An encoder returns an empty string when its required field(s) are blank, so
 * the UI can show a "nothing to encode yet" placeholder instead of a broken QR.
 */

import type {
  Contents,
  ContentType,
  EmailContent,
  EventContent,
  GeoContent,
  PhoneContent,
  SmsContent,
  TextContent,
  UrlContent,
  VcardContent,
  WifiContent,
} from "../types";

/** Escape the special characters used as delimiters in the WIFI: scheme. */
function escapeWifi(value: string): string {
  return value.replace(/([\\;,:"])/g, "\\$1");
}

/** Escape per RFC 6350 (vCard) / RFC 5545 (iCalendar) text values. */
function escapeIcalText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

/** Join lines with CRLF, the line ending required by vCard / iCalendar. */
function crlf(lines: string[]): string {
  return lines.join("\r\n");
}

export function encodeUrl(c: UrlContent): string {
  const value = c.url.trim();
  if (!value) return "";
  // Prepend a scheme when none is present so the code opens as a link.
  const hasScheme = /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(value);
  return hasScheme ? value : `https://${value}`;
}

export function encodeText(c: TextContent): string {
  return c.text;
}

export function encodeWifi(c: WifiContent): string {
  const ssid = c.ssid.trim();
  if (!ssid) return "";
  const parts = [`T:${c.encryption}`, `S:${escapeWifi(ssid)}`];
  if (c.encryption !== "nopass") {
    parts.push(`P:${escapeWifi(c.password)}`);
  }
  if (c.hidden) {
    parts.push("H:true");
  }
  return `WIFI:${parts.join(";")};;`;
}

export function encodeEmail(c: EmailContent): string {
  const to = c.to.trim();
  if (!to) return "";
  const params = new URLSearchParams();
  if (c.subject) params.set("subject", c.subject);
  if (c.body) params.set("body", c.body);
  const query = params.toString();
  return query ? `mailto:${to}?${query}` : `mailto:${to}`;
}

export function encodePhone(c: PhoneContent): string {
  const number = c.number.trim();
  if (!number) return "";
  return `tel:${number}`;
}

export function encodeSms(c: SmsContent): string {
  const number = c.number.trim();
  if (!number) return "";
  return c.message ? `SMSTO:${number}:${c.message}` : `SMSTO:${number}`;
}

export function encodeVcard(c: VcardContent): string {
  const hasName = c.firstName.trim() || c.lastName.trim();
  const hasAny =
    hasName || c.org.trim() || c.phone.trim() || c.email.trim() || c.url.trim();
  if (!hasAny) return "";

  const lines = ["BEGIN:VCARD", "VERSION:3.0"];
  lines.push(`N:${escapeIcalText(c.lastName)};${escapeIcalText(c.firstName)};;;`);
  lines.push(
    `FN:${escapeIcalText(`${c.firstName} ${c.lastName}`.trim())}`,
  );
  if (c.org.trim()) lines.push(`ORG:${escapeIcalText(c.org)}`);
  if (c.title.trim()) lines.push(`TITLE:${escapeIcalText(c.title)}`);
  if (c.phone.trim()) lines.push(`TEL;TYPE=CELL:${escapeIcalText(c.phone)}`);
  if (c.email.trim()) lines.push(`EMAIL:${escapeIcalText(c.email)}`);
  if (c.url.trim()) lines.push(`URL:${escapeIcalText(c.url)}`);
  if (c.address.trim()) {
    lines.push(`ADR;TYPE=HOME:;;${escapeIcalText(c.address)};;;;`);
  }
  lines.push("END:VCARD");
  return crlf(lines);
}

export function encodeGeo(c: GeoContent): string {
  const lat = c.lat.trim();
  const lng = c.lng.trim();
  if (!lat || !lng) return "";
  return `geo:${lat},${lng}`;
}

/** Convert a `datetime-local` value ("2025-01-01T09:00") to iCal "20250101T090000". */
export function toICalDate(local: string): string {
  if (!local) return "";
  const digits = local.replace(/[^0-9T]/g, "");
  const [date, time = ""] = digits.split("T");
  const paddedTime = (time + "000000").slice(0, 6);
  return `${date}T${paddedTime}`;
}

export function encodeEvent(c: EventContent): string {
  const title = c.title.trim();
  if (!title) return "";
  const lines = ["BEGIN:VEVENT", `SUMMARY:${escapeIcalText(c.title)}`];
  if (c.location.trim()) lines.push(`LOCATION:${escapeIcalText(c.location)}`);
  const start = toICalDate(c.start);
  const end = toICalDate(c.end);
  if (start) lines.push(`DTSTART:${start}`);
  if (end) lines.push(`DTEND:${end}`);
  if (c.description.trim()) {
    lines.push(`DESCRIPTION:${escapeIcalText(c.description)}`);
  }
  lines.push("END:VEVENT");
  return crlf(lines);
}

/** Dispatch to the right encoder for the active content type. */
export function encodeContent(type: ContentType, contents: Contents): string {
  switch (type) {
    case "url":
      return encodeUrl(contents.url);
    case "text":
      return encodeText(contents.text);
    case "wifi":
      return encodeWifi(contents.wifi);
    case "email":
      return encodeEmail(contents.email);
    case "phone":
      return encodePhone(contents.phone);
    case "sms":
      return encodeSms(contents.sms);
    case "vcard":
      return encodeVcard(contents.vcard);
    case "geo":
      return encodeGeo(contents.geo);
    case "event":
      return encodeEvent(contents.event);
    default: {
      // Exhaustiveness guard: if a ContentType is added without an encoder,
      // TypeScript will flag this line.
      const _exhaustive: never = type;
      return _exhaustive;
    }
  }
}
