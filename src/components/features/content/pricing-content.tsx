import { ROUTES } from '@/constants/routes';
import Link from 'next/link';
import { FAQ } from '@/components/common';
import { PricingCards } from '@/components/features/pricing';
import { PRICE_FAQ } from '@/constants/content';
export function PricingContent() {
  return (
    <>
      <PricingCards />
      <div className="pricing-details">
        <h2 id="scan-allowance">What counts toward my scan allowance?</h2>
        <table className="scan-table">
          <thead>
            <tr>
              <th scope="col">What you do</th>
              <th scope="col">Scans used</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['One business card, front and back', '1 scan'],
              ['Each successfully scanned card in a Pro batch', '1 scan'],
              ['A failed scan attempt, including a failed retry', '0 scans'],
              ['A successful rescan or retry', '1 scan'],
              ['Person research or company enrichment with Pro', '0 scans'],
            ].map(([activity, cost]) => (
              <tr key={activity}>
                <td>{activity}</td>
                <td>{cost}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          Pro batches can contain up to 10 images: 10 single-sided cards or
          five cards with front and back images.
        </p>
        <h2>How do broadcast drafts work?</h2>
        <p>
          A broadcast is one shared email draft for a group of selected contacts.
          Free supports up to 50 recipients per broadcast; Pro supports up to
          100. Each broadcast uses one draft creation from your allowance. You
          review the draft and send it from your own email.
        </p>
        <h2>Pricing questions</h2>
        <FAQ items={PRICE_FAQ} />
        <div
          className="notice"
          style={{
            marginTop: 35,
          }}
        >
          Checkout takes place on app.dovvy.ca. See our{' '}
          <Link className="pricing-legal-link" href={ROUTES.TERMS}>
            Terms of Service
          </Link>{' '}
          and{' '}
          <Link className="pricing-legal-link" href={ROUTES.PRIVACY}>
            Privacy Policy
          </Link>.
        </div>
      </div>
    </>
  );
}
