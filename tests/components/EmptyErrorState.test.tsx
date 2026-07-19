import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { EmptyState } from "@/components/shared/EmptyState";
import { ErrorState } from "@/components/shared/ErrorState";

describe("EmptyState", () => {
  it("renders title and description", () => {
    render(<EmptyState title="No incidents" description="All clear right now." />);
    expect(screen.getByText("No incidents")).toBeInTheDocument();
    expect(screen.getByText("All clear right now.")).toBeInTheDocument();
  });

  it("fires onAction when the action button is clicked", async () => {
    const onAction = vi.fn();
    const user = userEvent.setup();
    render(<EmptyState title="No data" actionLabel="Refresh" onAction={onAction} />);
    await user.click(screen.getByRole("button", { name: "Refresh" }));
    expect(onAction).toHaveBeenCalledOnce();
  });

  it("has no detectable accessibility violations", async () => {
    const { container } = render(<EmptyState title="No data" description="Nothing here yet." />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("ErrorState", () => {
  it("renders an alert role for assistive tech", () => {
    render(<ErrorState />);
    expect(screen.getByRole("alert")).toBeInTheDocument();
  });

  it("fires onRetry when retry is triggered", async () => {
    const onRetry = vi.fn();
    const user = userEvent.setup();
    render(<ErrorState onRetry={onRetry} />);
    await user.click(screen.getByRole("button", { name: /try again/i }));
    expect(onRetry).toHaveBeenCalledOnce();
  });

  it("compact variant exposes a retry control accessible by name", async () => {
    const onRetry = vi.fn();
    const user = userEvent.setup();
    render(<ErrorState compact onRetry={onRetry} title="Failed to load" />);
    await user.click(screen.getByRole("button", { name: "Retry" }));
    expect(onRetry).toHaveBeenCalledOnce();
  });
});
