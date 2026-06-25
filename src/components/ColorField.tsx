import type { ColorConfig } from "../types";
import { ColorSwatch, Field, Segmented, Slider } from "./ui";

/**
 * Reusable solid-or-gradient color editor. Used for dots, both corner parts,
 * and the background.
 */
export function ColorField({
  label,
  value,
  onColor,
  onGradient,
}: {
  label: string;
  value: ColorConfig;
  onColor: (patch: Partial<ColorConfig>) => void;
  onGradient: (patch: Partial<ColorConfig["gradient"]>) => void;
}) {
  return (
    <Field label={label}>
      <Segmented
        value={value.mode}
        options={[
          { value: "single", label: "Solid" },
          { value: "gradient", label: "Gradient" },
        ]}
        onChange={(mode) => onColor({ mode })}
      />

      {value.mode === "single" ? (
        <div className="color-row">
          <ColorSwatch
            value={value.color}
            ariaLabel={`${label} color`}
            onChange={(color) => onColor({ color })}
          />
        </div>
      ) : (
        <div className="gradient-controls">
          <div className="color-row">
            <ColorSwatch
              value={value.gradient.start}
              ariaLabel={`${label} gradient start`}
              onChange={(start) => onGradient({ start })}
            />
            <span className="color-row__arrow">→</span>
            <ColorSwatch
              value={value.gradient.end}
              ariaLabel={`${label} gradient end`}
              onChange={(end) => onGradient({ end })}
            />
          </div>
          <Segmented
            value={value.gradient.type}
            options={[
              { value: "linear", label: "Linear" },
              { value: "radial", label: "Radial" },
            ]}
            onChange={(type) => onGradient({ type })}
          />
          {value.gradient.type === "linear" ? (
            <Slider
              value={value.gradient.rotation}
              min={0}
              max={360}
              step={5}
              onChange={(rotation) => onGradient({ rotation })}
              format={(v) => `${v}°`}
            />
          ) : null}
        </div>
      )}
    </Field>
  );
}
