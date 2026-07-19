import { HeroSection } from "@/components/features/landing/HeroSection";
import {
  FeatureShowcaseSection,
  AIWorkflowSection,
  StatsSection,
  AccessibilitySustainabilitySection,
} from "@/components/features/landing/LandingSections";
import {
  DashboardPreviewSection,
  CTASection,
} from "@/components/features/landing/DashboardPreviewSection";

export default function LandingPage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <FeatureShowcaseSection />
      <DashboardPreviewSection />
      <AIWorkflowSection />
      <AccessibilitySustainabilitySection />
      <CTASection />
    </>
  );
}
