import { DoorOpen, ParkingCircle, Cross, UtensilsCrossed, Accessibility, DoorClosed, Info } from "lucide-react";
import type { FacilityType } from "@/types/domain";

export const facilityStyles: Record<
  FacilityType,
  { label: string; color: string; icon: typeof DoorOpen }
> = {
  gate: { label: "Gate", color: "#2563eb", icon: DoorOpen },
  parking: { label: "Parking", color: "#64748b", icon: ParkingCircle },
  medical: { label: "Medical", color: "#dc2626", icon: Cross },
  food: { label: "Food", color: "#d97706", icon: UtensilsCrossed },
  restroom: { label: "Restroom", color: "#0891b2", icon: Info },
  "accessible-entrance": { label: "Accessible Entrance", color: "#16a34a", icon: Accessibility },
  "emergency-exit": { label: "Emergency Exit", color: "#b91c1c", icon: DoorClosed },
  information: { label: "Information", color: "#3b82f6", icon: Info },
};

export function MapLegend() {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-2" aria-label="Map legend">
      {Object.entries(facilityStyles).map(([key, style]) => (
        <li key={key} className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <span
            className="inline-block size-2.5 rounded-full"
            style={{ backgroundColor: style.color }}
            aria-hidden="true"
          />
          {style.label}
        </li>
      ))}
    </ul>
  );
}
