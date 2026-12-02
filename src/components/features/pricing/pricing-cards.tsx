import { Check } from 'lucide-react';
import { SignupLink } from '@/components/common/signup-link';
export function PricingCards({ detailed = false }: { detailed?: boolean }) {
  return (
    <>
      <div className="pricing-cards">
        <article className="price-card">
          <span className="plan-label">A GOOD PLACE TO START</span>
          <h3>Free</h3>
          <p>For your first connections.</p>
          <div className="price">
            C$0<span> / get started</span>
          </div>
          <SignupLink className="button secondary">Start Free</SignupLink>
          <ul>
            <li>
              <Check />
              10 business-card scans (lifetime)
            </li>
            <li>
              <Check />
              20 email draft creations (lifetime)
            </li>
            <li>
              <Check />
              Use in your browser
            </li>
            <li>
              <Check />
              Installable app experience
            </li>
          </ul>
        </article>
        <article className="price-card paid">
          <span className="popular">FOR REGULAR NETWORKERS</span>
          <span className="plan-label">KEEP THE CONVERSATION GOING</span>
          <h3>Dovvy Monthly</h3>
          <p>A little more room to connect.</p>
          <div className="price">
            C$14.99<span> / month</span>
          </div>
          <SignupLink tier="monthly">Choose Monthly</SignupLink>
          <ul>
            {(detailed
              ? [
                  '100 business-card scans per billing month',
                  '200 email draft creations per billing month',
                  'Single & batch scanning (up to 10 images)',
                  'Contact review & duplicate handling',
                  'Automatic research & AI follow-up drafts',
                  'Google Sheets sync',
                  'CSV & Excel export',
                  'Browser & installable PWA access',
                ]
              : [
                  '100 business-card scans per billing month',
                  '200 email draft creations per billing month',
                  'Automatic research & AI follow-up drafts',
                  'Google Sheets integration',
                  'CSV & Excel export',
                ]
            ).map((item) => (
              <li key={item}>
                <Check />
                {item}
              </li>
            ))}
          </ul>
        </article>
      </div>
      <p className="pricing-fine">
        Billed monthly in Canadian dollars. C$14.99 excludes GST. No scan
        rollover.
        <br />
        Payments are non-refundable except where required by law.
      </p>
    </>
  );
}
