import { ROUTES } from '@/constants/routes';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Eyebrow, Reveal } from '@/components/ui';
import { PricingCards } from '@/components/features/pricing';
export function PricingSection() {
  return (
    <section className="section pricing-section">
      <div className="container pricing-container">
        <Reveal className="section-heading centered">
          <Eyebrow>SMALL COMMITMENT. MEANINGFUL CONNECTIONS.</Eyebrow>
          <h2>
            Your next chapter,
            <br />
            simply priced.
          </h2>
          <p>Start with a few cards. Make room for more conversations.</p>
        </Reveal>
        <Reveal>
          <PricingCards variant="summary" />
        </Reveal>
        <Reveal>
          <Link href={ROUTES.PRICING} className="text-link">
            View Pricing & all the details
            <ArrowRight size={16} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
