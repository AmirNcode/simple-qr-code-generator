import { describe, expect, it } from "vitest";
import { buildOptions, colorToOptions } from "./buildOptions";
import { createDefaultConfig, PLACEHOLDER_DATA, solidColor } from "../defaults";

describe("colorToOptions", () => {
  it("returns a plain color for single mode", () => {
    expect(colorToOptions(solidColor("#ff0000"))).toEqual({ color: "#ff0000" });
  });

  it("builds a gradient with degrees converted to radians", () => {
    const result = colorToOptions({
      mode: "gradient",
      color: "#000000",
      gradient: { type: "linear", rotation: 90, start: "#111", end: "#222" },
    });
    expect(result.gradient?.type).toBe("linear");
    expect(result.gradient?.rotation).toBeCloseTo(Math.PI / 2);
    expect(result.gradient?.colorStops).toEqual([
      { offset: 0, color: "#111" },
      { offset: 1, color: "#222" },
    ]);
  });
});

describe("buildOptions", () => {
  it("flags empty content and falls back to placeholder data", () => {
    const { isEmpty, data, options } = buildOptions(createDefaultConfig());
    expect(isEmpty).toBe(true);
    expect(data).toBe("");
    expect(options.data).toBe(PLACEHOLDER_DATA);
  });

  it("encodes the active content into options.data", () => {
    const config = createDefaultConfig();
    config.contents.url.url = "example.com";
    const { isEmpty, options } = buildOptions(config);
    expect(isEmpty).toBe(false);
    expect(options.data).toBe("https://example.com");
  });

  it("maps dot type and error correction through", () => {
    const config = createDefaultConfig();
    config.style.dotsType = "classy";
    config.style.errorCorrection = "H";
    const { options } = buildOptions(config);
    expect(options.dotsOptions?.type).toBe("classy");
    expect(options.qrOptions?.errorCorrectionLevel).toBe("H");
  });

  it("uses a fully transparent background when requested", () => {
    const config = createDefaultConfig();
    config.style.backgroundTransparent = true;
    const { options } = buildOptions(config);
    expect(options.backgroundOptions?.color).toBe("rgba(0,0,0,0)");
  });

  it("passes the logo image and image options through", () => {
    const config = createDefaultConfig();
    config.logo.src = "data:image/png;base64,AAAA";
    config.logo.imageSize = 0.5;
    const { options } = buildOptions(config);
    expect(options.image).toBe("data:image/png;base64,AAAA");
    expect(options.imageOptions?.imageSize).toBe(0.5);
    expect(options.imageOptions?.hideBackgroundDots).toBe(true);
  });
});
