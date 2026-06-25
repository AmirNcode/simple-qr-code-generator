import { useEffect, useMemo, useRef } from "react";
import QRCodeStyling from "qr-code-styling";
import type { QRConfig } from "../types";
import { buildOptions } from "./buildOptions";

/**
 * Bridges React to the imperative qr-code-styling library.
 *
 * - Creates one QRCodeStyling instance and appends it to `containerRef`.
 * - Calls `.update()` whenever the derived options change.
 * - Exposes `qrRef` so the export controls can trigger downloads.
 */
export function useQRCode(config: QRConfig) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const qrRef = useRef<QRCodeStyling | null>(null);

  const { options, isEmpty } = useMemo(() => buildOptions(config), [config]);

  // Create once and mount into the DOM.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const qr = new QRCodeStyling(options);
    qrRef.current = qr;
    el.replaceChildren();
    qr.append(el);
    return () => {
      qrRef.current = null;
      el.replaceChildren();
    };
    // Intentionally run once; subsequent changes go through the update effect.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Re-render the QR whenever options change.
  useEffect(() => {
    qrRef.current?.update(options);
  }, [options]);

  return { containerRef, qrRef, isEmpty };
}
