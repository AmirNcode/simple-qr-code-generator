import type { RefObject } from "react";

export function QRPreview({
  containerRef,
  isEmpty,
}: {
  containerRef: RefObject<HTMLDivElement | null>;
  isEmpty: boolean;
}) {
  return (
    <div className="preview-card">
      <div className={`qr-mount${isEmpty ? " is-empty" : ""}`}>
        <div ref={containerRef} className="qr-mount__canvas" />
        {isEmpty ? (
          <div className="qr-mount__overlay">
            <p>Enter content to generate your QR code</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
