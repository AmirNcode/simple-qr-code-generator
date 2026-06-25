import type { Theme } from "../hooks/useTheme";

export function Header({
  theme,
  onToggleTheme,
  onReset,
}: {
  theme: Theme;
  onToggleTheme: () => void;
  onReset: () => void;
}) {
  return (
    <header className="header">
      <div className="header__brand">
        <span className="header__logo" aria-hidden="true">
          ▦
        </span>
        <div>
          <h1 className="header__title">SimpleQR</h1>
          <p className="header__subtitle">Customizable QR code generator</p>
        </div>
      </div>
      <div className="header__actions">
        <button type="button" className="btn btn--ghost btn--sm" onClick={onReset}>
          Reset
        </button>
        <button
          type="button"
          className="btn btn--ghost btn--icon"
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          onClick={onToggleTheme}
        >
          {theme === "dark" ? "☀" : "☾"}
        </button>
      </div>
    </header>
  );
}
