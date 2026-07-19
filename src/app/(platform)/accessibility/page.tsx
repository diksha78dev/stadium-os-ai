import type { Metadata } from "next";
import { Accessibility, MapPin } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { DataCard } from "@/components/shared/DataCard";
import { AccessibilityControls } from "@/components/features/accessibility/AccessibilityControls";
import { dataServices } from "@/lib/services";
import type { AccessibilityService } from "@/types/domain";

export const metadata: Metadata = { title: "Accessibility" };

const categoryLabel: Record<AccessibilityService["category"], string> = {
  mobility: "Mobility",
  sensory: "Sensory",
  cognitive: "Cognitive",
  companion: "Companion Care",
};

export default function AccessibilityPage() {
  const services = dataServices.accessibilityServices();

  return (
    <div className="space-y-6">
      <SectionHeader
        as="h1"
        title="Accessibility"
        description="Platform-wide display preferences and on-site accessibility services"
        icon={Accessibility}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <AccessibilityControls />

        <DataCard title="Need help right now?" icon={MapPin}>
          <p className="text-sm text-muted-foreground">
            Accessibility support volunteers are stationed at every accessible
            entrance. Approach any staff member wearing a teal armband, or use
            the Emergency Center for urgent assistance.
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            The Smart Navigation map highlights every wheelchair-accessible
            route, entrance, and restroom in the venue.
          </p>
        </DataCard>
      </div>

      <DataCard title="On-Site Accessibility Services" ariaLabel="Directory of on-site accessibility services">
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {services.map((service) => (
            <li key={service.id} className="rounded-lg border border-border p-4">
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-medium text-foreground">{service.name}</p>
                <span className="shrink-0 rounded-full bg-secondary px-2 py-0.5 text-[10px] font-medium text-secondary-foreground">
                  {categoryLabel[service.category]}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                {service.description}
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                <MapPin className="mr-1 inline size-3" aria-hidden="true" />
                {service.zone}
              </p>
            </li>
          ))}
        </ul>
      </DataCard>
    </div>
  );
}
