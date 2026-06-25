import { useCallback, useEffect, useRef, useState } from "react";
import type {
  ColorConfig,
  Contents,
  ContentType,
  LogoConfig,
  QRConfig,
  StyleConfig,
} from "../types";
import { createDefaultConfig } from "../defaults";
import { STORAGE_KEYS, loadJSON, saveJSON } from "../util/storage";

export type ColorKey =
  | "dotsColor"
  | "cornersSquareColor"
  | "cornersDotColor"
  | "backgroundColor";

/** Load saved config, overlaying it on defaults so older/partial data is safe. */
function loadInitial(): QRConfig {
  const def = createDefaultConfig();
  const saved = loadJSON<Partial<QRConfig> | null>(STORAGE_KEYS.config, null);
  if (!saved) return def;
  return {
    activeType: saved.activeType ?? def.activeType,
    contents: { ...def.contents, ...saved.contents },
    style: { ...def.style, ...saved.style },
    logo: { ...def.logo, ...saved.logo },
  };
}

/**
 * Owns the single QRConfig and exposes typed, granular updaters.
 * Autosaves to localStorage (debounced) on every change.
 */
export function useQRConfig() {
  const [config, setConfig] = useState<QRConfig>(loadInitial);

  const timer = useRef<number | undefined>(undefined);
  useEffect(() => {
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(
      () => saveJSON(STORAGE_KEYS.config, config),
      250,
    );
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [config]);

  const setActiveType = useCallback(
    (activeType: ContentType) => setConfig((c) => ({ ...c, activeType })),
    [],
  );

  const updateContent = useCallback(
    <T extends ContentType>(type: T, patch: Partial<Contents[T]>) =>
      setConfig((c) => ({
        ...c,
        contents: {
          ...c.contents,
          [type]: { ...c.contents[type], ...patch },
        } as Contents,
      })),
    [],
  );

  const updateStyle = useCallback(
    (patch: Partial<StyleConfig>) =>
      setConfig((c) => ({ ...c, style: { ...c.style, ...patch } })),
    [],
  );

  const updateColor = useCallback(
    (key: ColorKey, patch: Partial<ColorConfig>) =>
      setConfig((c) => ({
        ...c,
        style: {
          ...c.style,
          [key]: { ...c.style[key], ...patch },
        } as StyleConfig,
      })),
    [],
  );

  const updateGradient = useCallback(
    (key: ColorKey, patch: Partial<ColorConfig["gradient"]>) =>
      setConfig((c) => ({
        ...c,
        style: {
          ...c.style,
          [key]: {
            ...c.style[key],
            gradient: { ...c.style[key].gradient, ...patch },
          },
        } as StyleConfig,
      })),
    [],
  );

  const updateLogo = useCallback(
    (patch: Partial<LogoConfig>) =>
      setConfig((c) => ({ ...c, logo: { ...c.logo, ...patch } })),
    [],
  );

  const replaceConfig = useCallback(
    (next: QRConfig) => setConfig(structuredClone(next)),
    [],
  );

  const reset = useCallback(() => setConfig(createDefaultConfig()), []);

  return {
    config,
    setActiveType,
    updateContent,
    updateStyle,
    updateColor,
    updateGradient,
    updateLogo,
    replaceConfig,
    reset,
  };
}
