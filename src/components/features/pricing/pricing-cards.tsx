import { Check } from 'lucide-react';
import { SignupLink } from '@/components/common/signup-link';
type Feature = {
  label: string;
  free: boolean;
  pro: boolean;
};

const features: Feature[] = [
  {
    label: 'Contact viewing, editing, and duplicate resolution',
    free: true,
    pro: true,
  },
  { label: 'Open or copy existing email drafts', free: true, pro: true },
  { label: 'Single card camera and file scanning', free: true, pro: true },
  { label: 'Save contacts to Google Sheets', free: true, pro: true },
  {
    label: 'Person research and company enrichment',
    free: false,
    pro: true,
  },
  { label: 'Server CSV and Excel export', free: true, pro: true },
  { label: 'Bulk card scanning', free: false, pro: true },
];

const plans = [
  {
    name: 'Free Forever',
    price: 'C$0',
    cadence: 'forever',
    description: 'A useful starting point. No credit card required.',
    scans: '10 lifetime card scans',
    drafts: '20 lifetime email draft creations',
    recipients: 'Up to 50 broadcast recipients',
    key: 'free' as const,
  },
  {
    name: 'Pro Monthly',
    price: 'C$14.99',
    cadence: '/ month + GST',
    description: 'More capacity and the tools to grow your outreach.',
    scans: '100 card scans each billing month',
    drafts: '200 email draft creations each billing month',
    recipients: 'Up to 100 broadcast recipients',
    key: 'pro' as const,
  },
];

export function PricingCards() {
  return (
    <>
      <div className="pricing-cards">
        {plans.map((plan) => (
          <article
            key={plan.key}
            className={`price-card${plan.key === 'pro' ? ' paid' : ''}`}
          >
            {plan.key === 'pro' && (
              <span className="popular">FOR REGULAR NETWORKERS</span>
            )}
            <span className="plan-label">
              {plan.key === 'free'
                ? 'A GOOD PLACE TO START'
                : 'KEEP THE CONVERSATION GOING'}
            </span>
            <h3>{plan.name}</h3>
            <p>{plan.description}</p>
            <div className="price">
              {plan.price}
              <span> {plan.cadence}</span>
            </div>
            <SignupLink
              tier={plan.key === 'free' ? 'free' : 'monthly'}
              className={`button ${plan.key === 'free' ? 'secondary' : 'primary'}`}
            >
              {plan.key === 'free' ? 'Start Free' : 'Choose Monthly'}
            </SignupLink>
            <ul>
              {[
                plan.scans,
                plan.drafts,
                plan.recipients,
                ...features
                  .filter((feature) => feature[plan.key])
                  .map((feature) => feature.label),
              ].map((item) => (
                <li key={item}>
                  <Check />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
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
