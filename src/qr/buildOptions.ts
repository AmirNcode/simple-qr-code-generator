import type { Options } from "qr-code-styling";
import type { ColorConfig, QRConfig } from "../types";
import { encodeContent } from "../encoders/encode";
import { PLACEHOLDER_DATA } from "../defaults";

type ColorPart = Pick<NonNullable<Options["dotsOptions"]>, "color" | "gradient">;

/** Map a ColorConfig to the `color` OR `gradient` shape qr-code-styling wants. */
export function colorToOptions(c: ColorConfig): ColorPart {
  if (c.mode === "gradient") {
    return {
      gradient: {
        type: c.gradient.type,
        // qr-code-styling expects radians; the UI works in degrees.
        rotation: (c.gradient.rotation * Math.PI) / 180,
        colorStops: [
          { offset: 0, color: c.gradient.start },
          { offset: 1, color: c.gradient.end },
        ],
      },
    };
  }
  return { color: c.color };
}

export interface BuildResult {
  options: Options;
  /** The encoded data string (empty when there is nothing to encode). */
  data: string;
  isEmpty: boolean;
}

/**
 * Pure mapping from our config model to qr-code-styling options.
 *
 * When there is no content yet, `isEmpty` is true and a harmless placeholder is
 * used as data so the preview can render a real (greyed-out) code.
 */
export function buildOptions(config: QRConfig): BuildResult {
  const data = encodeContent(config.activeType, config.contents);
  const isEmpty = data.length === 0;
  const { style, logo } = config;

  const backgroundOptions: ColorPart = style.backgroundTransparent
    ? { color: "rgba(0,0,0,0)" }
    : colorToOptions(style.backgroundColor);

  const options: Options = {
    width: style.size,
    height: style.size,
    type: "canvas",
    data: isEmpty ? PLACEHOLDER_DATA : data,
    margin: style.margin,
    qrOptions: {
      errorCorrectionLevel: style.errorCorrection,
    },
    image: logo.src ?? undefined,
    dotsOptions: {
      type: style.dotsType,
      ...colorToOptions(style.dotsColor),
    },
    cornersSquareOptions: {
      type: style.cornersSquareType,
      ...colorToOptions(style.cornersSquareColor),
    },
    cornersDotOptions: {
      type: style.cornersDotType,
      ...colorToOptions(style.cornersDotColor),
    },
    backgroundOptions,
    imageOptions: {
      crossOrigin: "anonymous",
      margin: logo.margin,
      imageSize: logo.imageSize,
      hideBackgroundDots: logo.hideBackgroundDots,
      saveAsBlob: true,
    },
  };

  return { options, data, isEmpty };
}
