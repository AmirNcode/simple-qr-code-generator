import { useState } from "react";
import type { QRConfig, Template } from "../types";
import { Section } from "./ui";

export function TemplatePanel({
  templates,
  config,
  saveTemplate,
  deleteTemplate,
  replaceConfig,
}: {
  templates: Template[];
  config: QRConfig;
  saveTemplate: (name: string, config: QRConfig) => void;
  deleteTemplate: (id: string) => void;
  replaceConfig: (config: QRConfig) => void;
}) {
  const [name, setName] = useState("");

  function handleSave() {
    saveTemplate(name, config);
    setName("");
  }

  return (
    <Section title="Templates" defaultOpen={false}>
      <div className="template-save">
        <input
          className="input"
          value={name}
          placeholder="Template name…"
          aria-label="Template name"
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSave();
          }}
        />
        <button
          type="button"
          className="btn btn--secondary btn--sm"
          onClick={handleSave}
        >
          Save
        </button>
      </div>

      {templates.length === 0 ? (
        <p className="muted">No saved templates yet.</p>
      ) : (
        <ul className="template-list">
          {templates.map((t) => (
            <li key={t.id} className="template-item">
              <button
                type="button"
                className="template-item__load"
                title="Load this template"
                onClick={() => replaceConfig(t.config)}
              >
                {t.name}
              </button>
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                aria-label={`Delete ${t.name}`}
                onClick={() => deleteTemplate(t.id)}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}
