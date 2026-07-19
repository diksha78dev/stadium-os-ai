import type { Facility } from "@/types/domain";

/**
 * Simulated facility/map-layer data (gates, medical, food, parking,
 * accessible entrances, emergency exits). Coordinates are arranged around
 * an illustrative venue center — not tied to any real stadium.
 */
export function getFacilities(): Facility[] {
  const now = new Date().toISOString();
  const base = { timestamp: now, source: "simulated" as const };

  const facilities: Omit<Facility, "id" | "timestamp" | "source">[] = [
    { type: "gate", name: "Gate 1 — North", lat: 40.7135, lng: -74.0055, operational: true, wheelchairAccessible: true },
    { type: "gate", name: "Gate 2 — East", lat: 40.7128, lng: -74.003, operational: true, wheelchairAccessible: true },
    { type: "gate", name: "Gate 3 — Auxiliary", lat: 40.712, lng: -74.006, operational: false, wheelchairAccessible: false },
    { type: "gate", name: "Gate 4 — South", lat: 40.7112, lng: -74.0055, operational: true, wheelchairAccessible: true },
    { type: "parking", name: "West Lot", lat: 40.7128, lng: -74.008, operational: true, wheelchairAccessible: true },
    { type: "parking", name: "East Lot", lat: 40.7128, lng: -74.001, operational: true, wheelchairAccessible: false },
    { type: "medical", name: "Medical Station A", lat: 40.7124, lng: -74.0045, operational: true, wheelchairAccessible: true },
    { type: "medical", name: "Medical Station B", lat: 40.7132, lng: -74.0045, operational: true, wheelchairAccessible: true },
    { type: "food", name: "Concourse Food Court", lat: 40.7126, lng: -74.0038, operational: true, wheelchairAccessible: true },
    { type: "food", name: "West Concessions", lat: 40.7126, lng: -74.007, operational: true, wheelchairAccessible: true },
    { type: "restroom", name: "Restroom — North Concourse", lat: 40.7133, lng: -74.0048, operational: true, wheelchairAccessible: true },
    { type: "accessible-entrance", name: "Accessible Entrance — Main Plaza", lat: 40.7128, lng: -74.0042, operational: true, wheelchairAccessible: true },
    { type: "emergency-exit", name: "Emergency Exit 5", lat: 40.7118, lng: -74.0038, operational: true, wheelchairAccessible: true },
    { type: "information", name: "Information Desk", lat: 40.7128, lng: -74.0042, operational: true, wheelchairAccessible: true },
  ];

  return facilities.map((f, i) => ({
    id: `facility-${i}`,
    ...base,
    ...f,
  }));
}
