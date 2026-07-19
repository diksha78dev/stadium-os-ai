import type { Metadata } from "next";
import { Settings as SettingsIcon } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { RoleSwitcher } from "@/components/features/settings/RoleSwitcher";
import { ThemeSettings } from "@/components/features/settings/ThemeSettings";
import { AccessibilityControls } from "@/components/features/accessibility/AccessibilityControls";

export const metadata: Metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <SectionHeader
        as="h1"
        title="Settings"
        description="Role, appearance, and accessibility preferences"
        icon={SettingsIcon}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <RoleSwitcher />
        <ThemeSettings />
      </div>

      <AccessibilityControls />
    </div>
  );
}
