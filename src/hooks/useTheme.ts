import { useCallback, useEffect, useState } from "react";
import { STORAGE_KEYS, loadJSON, saveJSON } from "../util/storage";

export type Theme = "light" | "dark";

function getInitialTheme(): Theme {
  const stored = loadJSON<Theme | null>(STORAGE_KEYS.theme, null);
  if (stored === "light" || stored === "dark") return stored;
  if (
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-color-scheme: dark)").matches
  ) {
    return "dark";
  }
  return "light";
}

/** Light/dark theme, applied to <html data-theme> and persisted locally. */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    saveJSON(STORAGE_KEYS.theme, theme);
  }, [theme]);

  const toggle = useCallback(
    () => setTheme((t) => (t === "dark" ? "light" : "dark")),
    [],
  );

  return { theme, toggle };
}
