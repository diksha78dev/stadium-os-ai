import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { AccessibilityControls } from "@/components/features/accessibility/AccessibilityControls";
import { PreferencesProvider } from "@/providers/PreferencesProvider";

function renderWithProvider() {
  return render(
    <PreferencesProvider>
      <AccessibilityControls />
    </PreferencesProvider>,
  );
}

afterEach(() => {
  cleanup();
  window.localStorage.clear();
  document.documentElement.className = "";
});

describe("AccessibilityControls", () => {
  it("toggles high contrast mode on the document root", async () => {
    const user = userEvent.setup();
    renderWithProvider();

    const toggle = screen.getByRole("switch", { name: /toggle high contrast mode/i });
    expect(document.documentElement.classList.contains("high-contrast")).toBe(false);

    await user.click(toggle);
    expect(document.documentElement.classList.contains("high-contrast")).toBe(true);
  });

  it("toggles reduced motion on the document root", async () => {
    const user = userEvent.setup();
    renderWithProvider();

    const toggle = screen.getByRole("switch", { name: /toggle reduced motion/i });
    await user.click(toggle);
    expect(document.documentElement.classList.contains("motion-reduced")).toBe(true);
  });

  it("applies the selected text scale class", async () => {
    const user = userEvent.setup();
    renderWithProvider();

    await user.click(screen.getByRole("radio", { name: "Large" }));
    expect(document.documentElement.classList.contains("text-scale-112")).toBe(true);
  });

  it("has no detectable accessibility violations", async () => {
    const { container } = renderWithProvider();
    expect(await axe(container)).toHaveNoViolations();
  });
});
