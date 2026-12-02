import {
  HeroSection,
  ToolsSection,
  ProblemSection,
  WorkflowSection,
  DemoSection,
  BenefitsSection,
  AudienceSection,
  PrivacySection,
  PricingSection,
  FaqSection,
} from '@/components/features/home';
import { InstallSection } from '@/components/features/install';
import { FinalCTA } from '@/components/common';
export default function Home() {
  return (
    <main id="main">
      <HeroSection />
      <ToolsSection />
      <ProblemSection />
      <WorkflowSection />
      <DemoSection />
      <BenefitsSection />
      <AudienceSection />
      <PrivacySection />
      <InstallSection />
      <PricingSection />
      <FaqSection />
      <FinalCTA />
    </main>
  );
}
