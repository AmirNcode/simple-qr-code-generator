import { useRef, useState } from "react";
import type { ErrorCorrectionLevel, LogoConfig, StyleConfig } from "../types";
import { Checkbox, Field, Section, Slider } from "./ui";

export function LogoPanel({
  logo,
  errorCorrection,
  updateLogo,
  updateStyle,
}: {
  logo: LogoConfig;
  errorCorrection: ErrorCorrectionLevel;
  updateLogo: (patch: Partial<LogoConfig>) => void;
  updateStyle: (patch: Partial<StyleConfig>) => void;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [dragOver, setDragOver] = useState(false);

  function readFile(file: File | undefined | null) {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      updateLogo({ src: reader.result as string, name: file.name });
      // A center logo hides modules, so guarantee high error correction.
      if (errorCorrection === "L" || errorCorrection === "M") {
        updateStyle({ errorCorrection: "H" });
      }
    };
    reader.readAsDataURL(file);
  }

  const tooLarge = logo.imageSize > 0.5;

  return (
    <Section title="Logo" defaultOpen={false}>
      {logo.src ? (
        <>
          <div className="logo-preview">
            <img src={logo.src} alt="Logo preview" />
            <div className="logo-preview__meta">
              <span className="logo-preview__name">{logo.name}</span>
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => updateLogo({ src: null, name: null })}
              >
                Remove
              </button>
            </div>
          </div>

          <Field label="Logo size" hint={tooLarge ? "⚠ may not scan" : undefined}>
            <Slider
              value={logo.imageSize}
              min={0.2}
              max={0.6}
              step={0.05}
              onChange={(imageSize) => updateLogo({ imageSize })}
              format={(v) => `${Math.round(v * 100)}%`}
            />
          </Field>
          <Field label="Logo margin">
            <Slider
              value={logo.margin}
              min={0}
              max={24}
              step={1}
              onChange={(margin) => updateLogo({ margin })}
              format={(v) => `${v}px`}
            />
          </Field>
          <Checkbox
            checked={logo.hideBackgroundDots}
            label="Clear dots behind logo"
            onChange={(hideBackgroundDots) =>
              updateLogo({ hideBackgroundDots })
            }
          />
        </>
      ) : (
        <div
          className={`dropzone${dragOver ? " is-over" : ""}`}
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            readFile(e.dataTransfer.files[0]);
          }}
        >
          <strong>Click to upload</strong>
          <span>or drag an image here (PNG, SVG, JPG)</span>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => readFile(e.target.files?.[0])}
          />
        </div>
      )}
    </Section>
  );
}
