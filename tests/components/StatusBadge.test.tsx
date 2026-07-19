import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import { StatusBadge, OperationalStatusBadge } from "@/components/shared/StatusBadge";
import type { RiskLevel } from "@/types/domain";

describe("StatusBadge", () => {
  const cases: { level: RiskLevel; label: string }[] = [
    { level: "critical", label: "Critical" },
    { level: "high", label: "High" },
    { level: "moderate", label: "Moderate" },
    { level: "low", label: "Low" },
  ];

  it.each(cases)("renders the correct label for $level", ({ level, label }) => {
    render(<StatusBadge level={level} />);
    expect(screen.getByText(label)).toBeInTheDocument();
  });

  it("has no detectable accessibility violations", async () => {
    const { container } = render(<StatusBadge level="high" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("OperationalStatusBadge", () => {
  it("renders on-time status", () => {
    render(<OperationalStatusBadge status="on-time" />);
    expect(screen.getByText("On Time")).toBeInTheDocument();
  });

  it("renders disrupted status", () => {
    render(<OperationalStatusBadge status="disrupted" />);
    expect(screen.getByText("Disrupted")).toBeInTheDocument();
  });
});
