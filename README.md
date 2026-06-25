# SimpleQR

A fast, customizable **QR code generator** that runs entirely in your browser. No backend, no accounts, nothing uploaded — generation, logo embedding, and export all happen client-side.

Built with Vite + React + TypeScript, powered by [`qr-code-styling`](https://github.com/kozakdenys/qr-code-styling).

## Features

- **9 content types** — URL, plain text, WiFi, email, phone, SMS, vCard contact, geo location, and calendar event. Each builds the correct, scanner-ready string.
- **Shape customization** — dot styles (square, rounded, dots, classy, extra-rounded) plus independent corner-frame and corner-dot shapes.
- **Colors & gradients** — solid or linear/radial gradient fills for dots, corners, and background; transparent background option.
- **Center logo** — drag-and-drop an image, adjust size and margin, clear dots behind it. Error correction auto-bumps to **High** so the code still scans.
- **PNG + SVG export** — raster for quick use, vector for print and scaling.
- **Templates & memory** — your last design is restored automatically, and you can save/load named templates. All stored locally in your browser.
- **Light / dark mode.**

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL (default `http://localhost:5173`).

## Scripts

| Command            | What it does                                  |
| ------------------ | --------------------------------------------- |
| `npm run dev`      | Start the Vite dev server                     |
| `npm run build`    | Type-check and build to `dist/`               |
| `npm run preview`  | Preview the production build locally          |
| `npm test`         | Run the unit tests (Vitest)                   |
| `npm run lint`     | Type-check only (`tsc --noEmit`)              |

## Deploying to Netlify

This is a static site. To deploy:

1. Push the repo to GitHub (already configured).
2. In Netlify, **Add new site → Import an existing project** and pick this repo.
3. Set the build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Deploy. Netlify auto-detects Vite, so the defaults usually work as-is.

## Project structure

```
src/
  encoders/      Pure functions: typed fields → QR string (unit-tested)
  qr/            buildOptions (config → qr-code-styling), download + useQRCode
  hooks/         useQRConfig (state + autosave), useTheme, useTemplates
  components/    UI: tabs, controls, color/logo/export/template panels, preview
  types.ts       The QRConfig data model (single source of truth)
  defaults.ts    Default config + factory
  App.tsx        Wiring
```

The encoders and `buildOptions` are pure and have no DOM dependency, which is where the test coverage is focused.

## License

MIT
