import {
  HeroSection,
  ToolsSection,
  ProblemSection,
  DemoSection,
  BenefitsSection,
  AudienceSection,
  PrivacySection,
  PricingSection,
  FaqSection,
} from '@/components/features/home';
import { InstallSection } from '@/components/features/install';
import { FinalCTA, JsonLd } from '@/components/common';
import { HOME_FAQ } from '@/constants/faq';
import { faqSchema, softwareSchema } from '@/lib/structured-data';
export default function Home() {
  return (
    <main id="main" className="home-page">
      <JsonLd data={softwareSchema} />
      <JsonLd data={faqSchema(HOME_FAQ)} />
      <HeroSection />
      <ToolsSection />
      <ProblemSection />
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

