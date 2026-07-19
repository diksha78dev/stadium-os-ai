import type { AIRecommendation, MatchEvent, TransportStatus } from "@/types/domain";
import { getCrowdMetrics } from "./crowdService";
import { getFacilities } from "./facilitiesService";
import { getIncidents } from "./incidentService";
import { getVolunteers } from "./volunteerService";
import { getEnergyMetrics, getWasteMetrics, getCarbonMetric } from "./sustainabilityService";
import { getWeatherSnapshot } from "./weatherService";
import { getAccessibilityServices } from "./accessibilityService";

/**
 * Central access point for all simulated venue data. Production integration
 * replaces individual functions here with real API/IoT calls — consumers
 * (hooks, pages) never import the underlying `*Service.ts` files directly,
 * so the swap is confined to this file. See ARCHITECTURE.md.
 */
export const dataServices = {
  crowd: getCrowdMetrics,
  facilities: getFacilities,
  incidents: getIncidents,
  volunteers: getVolunteers,
  energy: getEnergyMetrics,
  waste: getWasteMetrics,
  carbon: getCarbonMetric,
  weather: getWeatherSnapshot,
  accessibilityServices: getAccessibilityServices,
  transport: (): TransportStatus[] => {
    const now = new Date().toISOString();
    return [
      { id: "t-metro", timestamp: now, source: "simulated", mode: "metro", label: "Blue Line — Metro Gate", etaMinutes: 4, capacityPercent: 71, status: "on-time" },
      { id: "t-bus", timestamp: now, source: "simulated", mode: "bus", label: "Shuttle Route 12", etaMinutes: 9, capacityPercent: 54, status: "delayed" },
      { id: "t-park", timestamp: now, source: "simulated", mode: "parking", label: "West Lot", etaMinutes: 0, capacityPercent: 88, status: "on-time" },
      { id: "t-ride", timestamp: now, source: "simulated", mode: "rideshare", label: "Pickup Zone B", etaMinutes: 6, capacityPercent: 40, status: "on-time" },
    ];
  },
  matchTimeline: (): MatchEvent[] => {
    const now = Date.now();
    return [
      { id: "m-1", timestamp: new Date(now).toISOString(), source: "simulated", label: "Gates open", scheduledAt: new Date(now - 3_600_000).toISOString(), status: "completed" },
      { id: "m-2", timestamp: new Date(now).toISOString(), source: "simulated", label: "Kickoff", scheduledAt: new Date(now + 1_800_000).toISOString(), status: "upcoming" },
      { id: "m-3", timestamp: new Date(now).toISOString(), source: "simulated", label: "Half-time", scheduledAt: new Date(now + 5_400_000).toISOString(), status: "upcoming" },
      { id: "m-4", timestamp: new Date(now).toISOString(), source: "simulated", label: "Full-time", scheduledAt: new Date(now + 9_000_000).toISOString(), status: "upcoming" },
    ];
  },
  /** Static fallback insight shown before the live AI route responds — same shape as API output. */
  sampleOperationalBrief: (): AIRecommendation[] => [
    {
      id: "brief-sample",
      timestamp: new Date().toISOString(),
      source: "simulated",
      module: "operational-brief",
      title: "North Concourse trending toward moderate congestion",
      confidence: 0.87,
      reasoningSummary:
        "Flow rate into North Concourse has risen 18% over the last 15 minutes while South Concourse remains under capacity, indicating uneven gate utilization ahead of kickoff.",
      recommendedActions: [
        "Open auxiliary Gate 3 to redistribute inbound flow",
        "Direct wayfinding signage toward South Concourse for the next 20 minutes",
        "Notify 2 additional crowd-management volunteers to North Concourse",
      ],
      riskLevel: "moderate",
    },
  ],
  sampleCrowdPrediction: (): AIRecommendation[] => [
    {
      id: "crowd-sample",
      timestamp: new Date().toISOString(),
      source: "simulated",
      module: "operational-brief",
      title: "East Stand approaching high-density threshold within 10 minutes",
      confidence: 0.81,
      reasoningSummary:
        "Inbound flow rate to East Stand has been rising steadily for three consecutive readings while egress remains flat, projecting an 80%+ density crossing before kickoff.",
      recommendedActions: [
        "Pre-position crowd-management volunteers at East Stand access points",
        "Trigger a wayfinding announcement favoring South Concourse entry",
      ],
      riskLevel: "high",
    },
  ],
  sampleRouteOptimizer: (): AIRecommendation[] => [
    {
      id: "route-sample",
      timestamp: new Date().toISOString(),
      source: "simulated",
      module: "route-optimizer",
      title: "Fastest accessible route: Metro Gate → Accessible Entrance, Main Plaza",
      confidence: 0.9,
      reasoningSummary:
        "Given current density readings, the Main Plaza accessible entrance has the shortest combined walk-and-wait time from Metro Gate, avoiding the North Concourse congestion.",
      recommendedActions: [
        "Route via Main Plaza accessible entrance rather than Gate 1",
        "Allow approximately 6 minutes from Metro Gate at current pace",
      ],
      riskLevel: "low",
    },
  ],
  sampleTransportAdvisor: (): AIRecommendation[] => [
    {
      id: "transport-sample",
      timestamp: new Date().toISOString(),
      source: "simulated",
      module: "transport-advisor",
      title: "Metro remains the fastest option despite Shuttle Route 12 delay",
      confidence: 0.85,
      reasoningSummary:
        "Shuttle Route 12 is running 5 minutes behind schedule while the Blue Line metro is on-time with capacity headroom, making it the more reliable choice for the next 20 minutes.",
      recommendedActions: [
        "Direct fans arriving by shuttle toward Metro Gate as an alternative",
        "Monitor West Lot parking, currently at 88% capacity",
      ],
      riskLevel: "low",
    },
  ],
  sampleSustainabilityAdvisor: (): AIRecommendation[] => [
    {
      id: "sustainability-sample",
      timestamp: new Date().toISOString(),
      source: "simulated",
      module: "sustainability-advisor",
      title: "Landfill diversion can improve by shifting concourse bin placement",
      confidence: 0.74,
      reasoningSummary:
        "Landfill category volume is disproportionately high relative to recyclable/compost near West Concessions, suggesting under-provisioned sorting bins in that zone.",
      recommendedActions: [
        "Add 2 additional compost bins near West Concessions",
        "Refresh signage distinguishing recyclable vs. compostable packaging",
      ],
      riskLevel: "low",
    },
  ],
  sampleIncidentAnalysis: (): AIRecommendation[] => [
    {
      id: "incident-sample",
      timestamp: new Date().toISOString(),
      source: "simulated",
      module: "incident-analyzer",
      title: "Escalator 3 stall pattern warrants preemptive closure",
      confidence: 0.79,
      reasoningSummary:
        "Three intermittent stalls within 20 minutes on West Stand Escalator 3 match a pre-failure pattern observed in prior maintenance logs, with rising crowd density nearby increasing fall risk if it stops unexpectedly.",
      recommendedActions: [
        "Take Escalator 3 offline for inspection before it fails under load",
        "Station a volunteer to redirect foot traffic to the adjacent stairwell",
      ],
      riskLevel: "high",
    },
  ],
  sampleVolunteerPlan: (): AIRecommendation[] => [
    {
      id: "volunteer-sample",
      timestamp: new Date().toISOString(),
      source: "simulated",
      module: "volunteer-planner",
      title: "Reassign one available team from South to North Concourse",
      confidence: 0.83,
      reasoningSummary:
        "North Concourse density is rising while South Concourse remains stable with an available (unassigned) crowd-management team, indicating a redeployment would close the coverage gap without leaving South understaffed.",
      recommendedActions: [
        "Reassign Volunteer Team A2 from South Concourse to North Concourse",
        "Re-evaluate coverage balance again in 15 minutes",
      ],
      riskLevel: "moderate",
    },
  ],
  sampleTranslation: (): AIRecommendation[] => [
    {
      id: "translate-sample",
      timestamp: new Date().toISOString(),
      source: "simulated",
      module: "multilingual-assistant",
      title: "Announcement translated for target languages",
      confidence: 0.7,
      reasoningSummary:
        "Translation preserves the announcement's urgency and formality level; venue-specific terms (gate, concourse) were kept literal rather than idiomatic for wayfinding clarity.",
      recommendedActions: [
        "Spanish: (translation unavailable in offline demo mode — connect GEMINI_API_KEY for live translation)",
        "French: (translation unavailable in offline demo mode — connect GEMINI_API_KEY for live translation)",
      ],
    },
  ],
};
