import { useState } from "react";
import type { RefObject } from "react";
import type QRCodeStyling from "qr-code-styling";
import { downloadQR } from "../qr/download";

export function ExportPanel({
  qrRef,
  isEmpty,
  suggestedName,
}: {
  qrRef: RefObject<QRCodeStyling | null>;
  isEmpty: boolean;
  suggestedName: string;
}) {
  const [filename, setFilename] = useState("");

  async function handleDownload(extension: "png" | "svg") {
    if (!qrRef.current || isEmpty) return;
    await downloadQR(qrRef.current, filename.trim() || suggestedName, extension);
  }

  return (
    <section className="export-panel">
      <input
        className="input"
        value={filename}
        placeholder={suggestedName}
        aria-label="Download file name"
        spellCheck={false}
        onChange={(e) => setFilename(e.target.value)}
      />
      <div className="export-buttons">
        <button
          type="button"
          className="btn btn--primary"
          disabled={isEmpty}
          onClick={() => handleDownload("png")}
        >
          Download PNG
        </button>
        <button
          type="button"
          className="btn btn--secondary"
          disabled={isEmpty}
          onClick={() => handleDownload("svg")}
        >
          Download SVG
        </button>
      </div>
      {isEmpty ? (
        <p className="export-note">Add content above to enable downloads.</p>
      ) : null}
    </section>
  );
}
