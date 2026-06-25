import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

// qr-code-styling touches the canvas API, which jsdom does not implement.
// Mock it so the component can render in tests without a real canvas.
vi.mock("qr-code-styling", () => ({
  default: class QRCodeStylingMock {
    append() {}
    update() {}
    async download() {}
  },
}));

import App from "./App";

describe("App", () => {
  it("renders the header and content tabs", () => {
    render(<App />);
    expect(screen.getByText("SimpleQR")).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "URL" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "WiFi" })).toBeInTheDocument();
  });

  it("shows the empty-state prompt before any content is entered", () => {
    render(<App />);
    expect(
      screen.getByText(/Enter content to generate/i),
    ).toBeInTheDocument();
  });
});
