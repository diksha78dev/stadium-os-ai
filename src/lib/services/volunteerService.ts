import type { Volunteer } from "@/types/domain";

export function getVolunteers(): Volunteer[] {
  const now = new Date().toISOString();
  const base = { timestamp: now, source: "simulated" as const };

  const roster: Omit<Volunteer, "id" | "timestamp" | "source">[] = [
    { name: "Volunteer Team A1", role: "crowd-management", assignedZone: "North Concourse", status: "deployed" },
    { name: "Volunteer Team A2", role: "crowd-management", assignedZone: "South Concourse", status: "available" },
    { name: "Volunteer Team M1", role: "medical-support", assignedZone: "East Stand", status: "deployed" },
    { name: "Volunteer Team W1", role: "way-finding", assignedZone: "Main Plaza", status: "deployed" },
    { name: "Volunteer Team ACC1", role: "accessibility-support", assignedZone: "West Stand", status: "on-break" },
    { name: "Volunteer Team A3", role: "crowd-management", assignedZone: "Metro Gate", status: "available" },
  ];

  return roster.map((v, i) => ({ id: `vol-${i}`, ...base, ...v }));
}
