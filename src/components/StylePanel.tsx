import type {
  ColorConfig,
  CornerDotType,
  CornerSquareType,
  DotType,
  ErrorCorrectionLevel,
  StyleConfig,
} from "../types";
import type { ColorKey } from "../hooks/useQRConfig";
import { ColorField } from "./ColorField";
import { Checkbox, Field, Option, Section, Select, Slider } from "./ui";

const DOT_TYPES: Option<DotType>[] = [
  { value: "square", label: "Square" },
  { value: "rounded", label: "Rounded" },
  { value: "dots", label: "Dots" },
  { value: "classy", label: "Classy" },
  { value: "classy-rounded", label: "Classy rounded" },
  { value: "extra-rounded", label: "Extra rounded" },
];

const CORNER_SQUARE_TYPES: Option<CornerSquareType>[] = [
  { value: "square", label: "Square" },
  { value: "dot", label: "Dot" },
  { value: "extra-rounded", label: "Extra rounded" },
];

const CORNER_DOT_TYPES: Option<CornerDotType>[] = [
  { value: "square", label: "Square" },
  { value: "dot", label: "Dot" },
];

const ECL: Option<ErrorCorrectionLevel>[] = [
  { value: "L", label: "Low — 7%" },
  { value: "M", label: "Medium — 15%" },
  { value: "Q", label: "Quartile — 25%" },
  { value: "H", label: "High — 30%" },
];

export function StylePanel({
  style,
  updateStyle,
  updateColor,
  updateGradient,
}: {
  style: StyleConfig;
  updateStyle: (patch: Partial<StyleConfig>) => void;
  updateColor: (key: ColorKey, patch: Partial<ColorConfig>) => void;
  updateGradient: (
    key: ColorKey,
    patch: Partial<ColorConfig["gradient"]>,
  ) => void;
}) {
  return (
    <>
      <Section title="Shape">
        <Field label="Dot style">
          <Select
            value={style.dotsType}
            options={DOT_TYPES}
            ariaLabel="Dot style"
            onChange={(dotsType) => updateStyle({ dotsType })}
          />
        </Field>
        <div className="field-row">
          <Field label="Corner frame">
            <Select
              value={style.cornersSquareType}
              options={CORNER_SQUARE_TYPES}
              ariaLabel="Corner frame style"
              onChange={(cornersSquareType) =>
                updateStyle({ cornersSquareType })
              }
            />
          </Field>
          <Field label="Corner dot">
            <Select
              value={style.cornersDotType}
              options={CORNER_DOT_TYPES}
              ariaLabel="Corner dot style"
              onChange={(cornersDotType) => updateStyle({ cornersDotType })}
            />
          </Field>
        </div>
      </Section>

      <Section title="Colors">
        <ColorField
          label="Dots"
          value={style.dotsColor}
          onColor={(patch) => updateColor("dotsColor", patch)}
          onGradient={(patch) => updateGradient("dotsColor", patch)}
        />
        <ColorField
          label="Corner frame"
          value={style.cornersSquareColor}
          onColor={(patch) => updateColor("cornersSquareColor", patch)}
          onGradient={(patch) => updateGradient("cornersSquareColor", patch)}
        />
        <ColorField
          label="Corner dot"
          value={style.cornersDotColor}
          onColor={(patch) => updateColor("cornersDotColor", patch)}
          onGradient={(patch) => updateGradient("cornersDotColor", patch)}
        />
        <Checkbox
          checked={style.backgroundTransparent}
          label="Transparent background"
          onChange={(backgroundTransparent) =>
            updateStyle({ backgroundTransparent })
          }
        />
        {!style.backgroundTransparent ? (
          <ColorField
            label="Background"
            value={style.backgroundColor}
            onColor={(patch) => updateColor("backgroundColor", patch)}
            onGradient={(patch) => updateGradient("backgroundColor", patch)}
          />
        ) : null}
      </Section>

      <Section title="Size & quality" defaultOpen={false}>
        <Field label="Size">
          <Slider
            value={style.size}
            min={160}
            max={1024}
            step={16}
            onChange={(size) => updateStyle({ size })}
            format={(v) => `${v}px`}
          />
        </Field>
        <Field label="Quiet-zone margin">
          <Slider
            value={style.margin}
            min={0}
            max={64}
            step={2}
            onChange={(margin) => updateStyle({ margin })}
            format={(v) => `${v}px`}
          />
        </Field>
        <Field
          label="Error correction"
          hint="Higher = more scannable, denser code"
        >
          <Select
            value={style.errorCorrection}
            options={ECL}
            ariaLabel="Error correction level"
            onChange={(errorCorrection) => updateStyle({ errorCorrection })}
          />
        </Field>
      </Section>
    </>
  );
}
