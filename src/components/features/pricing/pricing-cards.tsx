import { Check } from 'lucide-react';
import Link from 'next/link';
import { SignupLink } from '@/components/common/signup-link';
import { ROUTES } from '@/constants/routes';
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
  { label: 'Export contacts to CSV or Excel', free: true, pro: true },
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
    recipients: 'Up to 50 recipients per broadcast draft',
    key: 'free' as const,
  },
  {
    name: 'Pro Monthly',
    price: 'C$14.99',
    cadence: '/ month',
    description: 'More capacity and the tools to grow your outreach.',
    scans: '100 card scans each billing month',
    drafts: '200 email draft creations each billing month',
    recipients: 'Up to 100 recipients per broadcast draft',
    key: 'pro' as const,
  },
];

export function PricingCards({
  variant = 'full',
}: {
  variant?: 'full' | 'summary';
}) {
  const summary = variant === 'summary';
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
            {!summary && <p>{plan.description}</p>}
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
                ...(summary ? [] : [plan.recipients]),
              ].map((item) => (
                <li key={item}>
                  <Check />
                  {item}
                </li>
              ))}
              {!summary && plan.key === 'pro' && (
                <li className="includes-note">Everything in Free, plus:</li>
              )}
              {!summary &&
                features
                  .filter((feature) =>
                    plan.key === 'free' ? feature.free : !feature.free,
                  )
                  .map((feature) => (
                    <li key={feature.label}>
                      <Check />
                      {feature.label}
                    </li>
                  ))}
            </ul>
          </article>
        ))}
      </div>
      {summary ? (
        <p className="pricing-fine">
          Both plans include Google Sheets sync and CSV or Excel export. Pro
          adds batch scanning and AI contact enrichment.
        </p>
      ) : (
        <p className="pricing-fine">
          Pro is billed monthly in Canadian dollars, plus applicable taxes. Paid
          allowances do not roll over.{' '}
          <Link href={`${ROUTES.PRICING}#scan-allowance`}>
            See what counts toward your scan allowance.
          </Link>
          <br />
          Payments are non-refundable except as stated in our{' '}
          <Link href={ROUTES.TERMS}>Terms of Service</Link> or required by law.
        </p>
      )}
    </>
  );
}
