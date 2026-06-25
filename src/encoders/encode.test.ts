import { describe, expect, it } from "vitest";
import {
  encodeContent,
  encodeEmail,
  encodeEvent,
  encodeGeo,
  encodeSms,
  encodeUrl,
  encodeVcard,
  encodeWifi,
  toICalDate,
} from "./encode";
import { DEFAULT_CONTENTS } from "../defaults";

describe("encodeUrl", () => {
  it("prepends https:// when no scheme is present", () => {
    expect(encodeUrl({ url: "example.com" })).toBe("https://example.com");
  });

  it("keeps an existing scheme", () => {
    expect(encodeUrl({ url: "http://example.com" })).toBe("http://example.com");
    expect(encodeUrl({ url: "mailto:a@b.com" })).toBe("mailto:a@b.com");
  });

  it("returns empty string for blank input", () => {
    expect(encodeUrl({ url: "   " })).toBe("");
  });
});

describe("encodeWifi", () => {
  it("builds a WPA string with password", () => {
    expect(
      encodeWifi({
        ssid: "MyNet",
        password: "secret",
        encryption: "WPA",
        hidden: false,
      }),
    ).toBe("WIFI:T:WPA;S:MyNet;P:secret;;");
  });

  it("omits password for open networks and adds hidden flag", () => {
    expect(
      encodeWifi({
        ssid: "Open",
        password: "ignored",
        encryption: "nopass",
        hidden: true,
      }),
    ).toBe("WIFI:T:nopass;S:Open;H:true;;");
  });

  it("escapes special characters in ssid and password", () => {
    expect(
      encodeWifi({
        ssid: "Cafe;Wifi",
        password: "a,b:c\\d",
        encryption: "WPA",
        hidden: false,
      }),
    ).toBe("WIFI:T:WPA;S:Cafe\\;Wifi;P:a\\,b\\:c\\\\d;;");
  });

  it("returns empty string without an ssid", () => {
    expect(
      encodeWifi({ ssid: "", password: "x", encryption: "WPA", hidden: false }),
    ).toBe("");
  });
});

describe("encodeEmail", () => {
  it("encodes subject and body as query params", () => {
    expect(
      encodeEmail({ to: "a@b.com", subject: "Hi there", body: "Line one" }),
    ).toBe("mailto:a@b.com?subject=Hi+there&body=Line+one");
  });

  it("drops the query when there is no subject or body", () => {
    expect(encodeEmail({ to: "a@b.com", subject: "", body: "" })).toBe(
      "mailto:a@b.com",
    );
  });
});

describe("encodeSms", () => {
  it("uses SMSTO with a message", () => {
    expect(encodeSms({ number: "+15551234", message: "yo" })).toBe(
      "SMSTO:+15551234:yo",
    );
  });

  it("omits the trailing colon without a message", () => {
    expect(encodeSms({ number: "+15551234", message: "" })).toBe(
      "SMSTO:+15551234",
    );
  });
});

describe("encodeGeo", () => {
  it("formats latitude and longitude", () => {
    expect(encodeGeo({ lat: "51.5", lng: "-0.12" })).toBe("geo:51.5,-0.12");
  });

  it("requires both coordinates", () => {
    expect(encodeGeo({ lat: "51.5", lng: "" })).toBe("");
  });
});

describe("encodeVcard", () => {
  it("produces a vCard 3.0 block with the provided fields", () => {
    const out = encodeVcard({
      firstName: "Ada",
      lastName: "Lovelace",
      org: "Analytical Engines",
      title: "Engineer",
      phone: "+15551234",
      email: "ada@example.com",
      url: "example.com",
      address: "1 Mill Lane",
    });
    expect(out).toContain("BEGIN:VCARD");
    expect(out).toContain("VERSION:3.0");
    expect(out).toContain("N:Lovelace;Ada;;;");
    expect(out).toContain("FN:Ada Lovelace");
    expect(out).toContain("ORG:Analytical Engines");
    expect(out).toContain("TEL;TYPE=CELL:+15551234");
    expect(out).toContain("END:VCARD");
    expect(out.includes("\r\n")).toBe(true);
  });

  it("returns empty string when nothing meaningful is filled in", () => {
    expect(
      encodeVcard({
        firstName: "",
        lastName: "",
        org: "",
        title: "",
        phone: "",
        email: "",
        url: "",
        address: "",
      }),
    ).toBe("");
  });
});

describe("toICalDate", () => {
  it("converts a datetime-local value to iCal basic format", () => {
    expect(toICalDate("2025-01-02T09:30")).toBe("20250102T093000");
  });

  it("returns empty string for empty input", () => {
    expect(toICalDate("")).toBe("");
  });
});

describe("encodeEvent", () => {
  it("builds a VEVENT with start and end", () => {
    const out = encodeEvent({
      title: "Launch",
      location: "HQ",
      start: "2025-01-02T09:00",
      end: "2025-01-02T10:00",
      description: "Kickoff",
    });
    expect(out).toContain("BEGIN:VEVENT");
    expect(out).toContain("SUMMARY:Launch");
    expect(out).toContain("DTSTART:20250102T090000");
    expect(out).toContain("DTEND:20250102T100000");
    expect(out).toContain("END:VEVENT");
  });
});

describe("encodeContent dispatch", () => {
  it("routes to the encoder for the active type", () => {
    const contents = structuredClone(DEFAULT_CONTENTS);
    contents.url.url = "example.com";
    expect(encodeContent("url", contents)).toBe("https://example.com");
  });

  it("returns empty string when the active content is blank", () => {
    expect(encodeContent("text", DEFAULT_CONTENTS)).toBe("");
  });
});
