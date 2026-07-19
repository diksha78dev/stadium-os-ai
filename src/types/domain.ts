/**
 * StadiumOS AI — Shared Domain Model
 *
 * Every feature module (dashboard widgets, AI modules, map layers, service
 * providers) consumes these interfaces. No feature should define its own
 * isolated shape for crowd, transport, facility, incident, volunteer,
 * accessibility, energy, waste, weather, or AI-recommendation data —
 * extend these types instead. This keeps mock data and any future real
 * backend integration interchangeable behind /lib/services.
 */

/** Common metadata every domain record carries, enabling shared UI (freshness badges, etc). */
export interface RecordMeta {
  id: string;
  timestamp: string; // ISO 8601
  source: "simulated" | "live";
}

export type RiskLevel = "critical" | "high" | "moderate" | "low";

// ---------------------------------------------------------------------------
// Crowd
// ---------------------------------------------------------------------------

export type ZoneName =
  | "North Concourse"
  | "South Concourse"
  | "East Stand"
  | "West Stand"
  | "Main Plaza"
  | "VIP Entrance"
  | "Metro Gate";

export interface CrowdMetric extends RecordMeta {
  zone: ZoneName;
  densityPercent: number; // 0-100, of safe capacity
  flowRate: number; // people/min through zone
  trend: "rising" | "falling" | "stable";
  riskLevel: RiskLevel;
}

// ---------------------------------------------------------------------------
// Transportation
// ---------------------------------------------------------------------------

export type TransportMode = "metro" | "bus" | "rideshare" | "walking" | "parking";

export interface TransportStatus extends RecordMeta {
  mode: TransportMode;
  label: string;
  etaMinutes: number;
  capacityPercent: number;
  status: "on-time" | "delayed" | "disrupted" | "closed";
}

// ---------------------------------------------------------------------------
// Facilities (map layer: gates, medical, food, accessible routes)
// ---------------------------------------------------------------------------

export type FacilityType =
  | "gate"
  | "parking"
  | "medical"
  | "food"
  | "restroom"
  | "accessible-entrance"
  | "emergency-exit"
  | "information";

export interface Facility extends RecordMeta {
  type: FacilityType;
  name: string;
  lat: number;
  lng: number;
  operational: boolean;
  wheelchairAccessible: boolean;
}

// ---------------------------------------------------------------------------
// Incidents
// ---------------------------------------------------------------------------

export type IncidentCategory =
  | "medical"
  | "security"
  | "crowd-congestion"
  | "infrastructure"
  | "weather";

export interface Incident extends RecordMeta {
  category: IncidentCategory;
  zone: ZoneName;
  description: string;
  riskLevel: RiskLevel;
  status: "open" | "responding" | "resolved";
}

// ---------------------------------------------------------------------------
// Volunteers
// ---------------------------------------------------------------------------

export interface Volunteer extends RecordMeta {
  name: string;
  role: "crowd-management" | "medical-support" | "way-finding" | "accessibility-support";
  assignedZone: ZoneName;
  status: "available" | "deployed" | "on-break";
}

// ---------------------------------------------------------------------------
// Accessibility
// ---------------------------------------------------------------------------

export interface AccessibilityService extends RecordMeta {
  name: string;
  description: string;
  zone: ZoneName;
  category: "mobility" | "sensory" | "cognitive" | "companion";
}

// ---------------------------------------------------------------------------
// Energy / Sustainability
// ---------------------------------------------------------------------------

export interface EnergyMetric extends RecordMeta {
  category: "electricity" | "water" | "solar-generation";
  valueKwhOrLiters: number;
  changePercent: number; // vs. baseline
}

export interface WasteMetric extends RecordMeta {
  category: "recyclable" | "compost" | "landfill";
  kilograms: number;
  diversionRatePercent: number;
}

export interface CarbonMetric extends RecordMeta {
  emissionsKgCo2e: number;
  offsetKgCo2e: number;
}

// ---------------------------------------------------------------------------
// Weather
// ---------------------------------------------------------------------------

export interface WeatherSnapshot extends RecordMeta {
  tempCelsius: number;
  condition: "clear" | "cloudy" | "rain" | "storm" | "extreme-heat";
  windKph: number;
  advisory: string | null;
}

// ---------------------------------------------------------------------------
// AI Recommendations (shared shape across all 7 AI modules)
// ---------------------------------------------------------------------------

export type AIModule =
  | "operational-brief"
  | "route-optimizer"
  | "incident-analyzer"
  | "volunteer-planner"
  | "sustainability-advisor"
  | "transport-advisor"
  | "multilingual-assistant";

export interface AIRecommendation extends RecordMeta {
  module: AIModule;
  title: string;
  confidence: number; // 0-1
  reasoningSummary: string;
  recommendedActions: string[];
  riskLevel?: RiskLevel;
}

// ---------------------------------------------------------------------------
// Match / Event Timeline
// ---------------------------------------------------------------------------

export interface MatchEvent extends RecordMeta {
  label: string;
  scheduledAt: string; // ISO 8601
  status: "upcoming" | "in-progress" | "completed";
}
