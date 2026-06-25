import { ContentPanel } from "./components/ContentPanel";
import { ExportPanel } from "./components/ExportPanel";
import { Header } from "./components/Header";
import { LogoPanel } from "./components/LogoPanel";
import { QRPreview } from "./components/QRPreview";
import { StylePanel } from "./components/StylePanel";
import { TemplatePanel } from "./components/TemplatePanel";
import { useQRConfig } from "./hooks/useQRConfig";
import { useTemplates } from "./hooks/useTemplates";
import { useTheme } from "./hooks/useTheme";
import { suggestFileName } from "./qr/download";
import { useQRCode } from "./qr/useQRCode";

export default function App() {
  const {
    config,
    setActiveType,
    updateContent,
    updateStyle,
    updateColor,
    updateGradient,
    updateLogo,
    replaceConfig,
    reset,
  } = useQRConfig();

  const { theme, toggle } = useTheme();
  const { templates, saveTemplate, deleteTemplate } = useTemplates();
  const { containerRef, qrRef, isEmpty } = useQRCode(config);

  return (
    <div className="app">
      <Header theme={theme} onToggleTheme={toggle} onReset={reset} />

      <main className="layout">
        <div className="controls">
          <ContentPanel
            activeType={config.activeType}
            contents={config.contents}
            setActiveType={setActiveType}
            updateContent={updateContent}
          />
          <StylePanel
            style={config.style}
            updateStyle={updateStyle}
            updateColor={updateColor}
            updateGradient={updateGradient}
          />
          <LogoPanel
            logo={config.logo}
            errorCorrection={config.style.errorCorrection}
            updateLogo={updateLogo}
            updateStyle={updateStyle}
          />
          <TemplatePanel
            templates={templates}
            config={config}
            saveTemplate={saveTemplate}
            deleteTemplate={deleteTemplate}
            replaceConfig={replaceConfig}
          />
        </div>

        <aside className="preview">
          <QRPreview containerRef={containerRef} isEmpty={isEmpty} />
          <ExportPanel
            qrRef={qrRef}
            isEmpty={isEmpty}
            suggestedName={suggestFileName(config)}
          />
        </aside>
      </main>

      <footer className="footer">
        Runs entirely in your browser — nothing is uploaded.
      </footer>
    </div>
  );
}
