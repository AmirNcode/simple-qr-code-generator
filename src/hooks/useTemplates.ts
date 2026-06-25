import { useCallback, useState } from "react";
import type { QRConfig, Template } from "../types";
import { STORAGE_KEYS, loadJSON, saveJSON } from "../util/storage";

function newId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

/** Named, reusable QR designs persisted in localStorage. */
export function useTemplates() {
  const [templates, setTemplates] = useState<Template[]>(() =>
    loadJSON<Template[]>(STORAGE_KEYS.templates, []),
  );

  const saveTemplate = useCallback((name: string, config: QRConfig) => {
    setTemplates((prev) => {
      const template: Template = {
        id: newId(),
        name: name.trim() || "Untitled",
        config: structuredClone(config),
        createdAt: Date.now(),
      };
      const next = [template, ...prev];
      saveJSON(STORAGE_KEYS.templates, next);
      return next;
    });
  }, []);

  const deleteTemplate = useCallback((id: string) => {
    setTemplates((prev) => {
      const next = prev.filter((t) => t.id !== id);
      saveJSON(STORAGE_KEYS.templates, next);
      return next;
    });
  }, []);

  return { templates, saveTemplate, deleteTemplate };
}
