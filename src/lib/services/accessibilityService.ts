import type { AccessibilityService } from "@/types/domain";

export function getAccessibilityServices(): AccessibilityService[] {
  const now = new Date().toISOString();
  const base = { timestamp: now, source: "simulated" as const };

  const services: Omit<AccessibilityService, "id" | "timestamp" | "source">[] = [
    {
      name: "Wheelchair Seating & Companion Areas",
      description: "Designated wheelchair-accessible seating with companion seats in every stand.",
      zone: "Main Plaza",
      category: "mobility",
    },
    {
      name: "Sensory Room",
      description: "A low-stimulation quiet space for fans with sensory sensitivities, near North Concourse.",
      zone: "North Concourse",
      category: "sensory",
    },
    {
      name: "Assistive Listening Devices",
      description: "Available for loan at Information Desks; compatible with hearing aid telecoils.",
      zone: "Main Plaza",
      category: "sensory",
    },
    {
      name: "Accessible Shuttle Service",
      description: "Door-to-gate shuttle for fans with mobility needs, coordinating with West Lot parking.",
      zone: "West Stand",
      category: "mobility",
    },
    {
      name: "Cognitive Support Guides",
      description: "Plain-language wayfinding guides and pre-visit social stories for neurodivergent fans.",
      zone: "South Concourse",
      category: "cognitive",
    },
    {
      name: "Companion Care Assistance",
      description: "Trained volunteer support for fans attending with a personal care companion.",
      zone: "East Stand",
      category: "companion",
    },
  ];

  return services.map((s, i) => ({ id: `acc-${i}`, ...base, ...s }));
}
