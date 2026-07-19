import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import { AIInsightCard } from "@/components/shared/AIInsightCard";
import type { AIRecommendation } from "@/types/domain";

const insight: AIRecommendation = {
  id: "brief-1",
  timestamp: new Date().toISOString(),
  source: "simulated",
  module: "operational-brief",
  title: "North Concourse trending toward moderate congestion",
  confidence: 0.87,
  reasoningSummary: "Flow rate rising while South Concourse remains flat.",
  recommendedActions: ["Open auxiliary Gate 3", "Redirect signage to South Concourse"],
  riskLevel: "moderate",
};

describe("AIInsightCard", () => {
  it("renders the title, confidence, reasoning, and actions", () => {
    render(<AIInsightCard insight={insight} />);

    expect(screen.getByText(insight.title)).toBeInTheDocument();
    expect(screen.getByText(/87%/)).toBeInTheDocument();
    expect(screen.getByText(insight.reasoningSummary)).toBeInTheDocument();
    for (const action of insight.recommendedActions) {
      expect(screen.getByText(action)).toBeInTheDocument();
    }
  });

  it("always renders the decision-support disclaimer", () => {
    render(<AIInsightCard insight={insight} />);
    expect(screen.getByText(/AI-assisted decision support/i)).toBeInTheDocument();
  });

  it("renders the risk level badge when present", () => {
    render(<AIInsightCard insight={insight} />);
    expect(screen.getByText("Moderate")).toBeInTheDocument();
  });

  it("omits the risk badge when riskLevel is not set", () => {
    const { riskLevel, ...withoutRisk } = insight;
    render(<AIInsightCard insight={withoutRisk} />);
    expect(screen.queryByText("Moderate")).not.toBeInTheDocument();
  });

  it("has no detectable accessibility violations", async () => {
    const { container } = render(<AIInsightCard insight={insight} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
