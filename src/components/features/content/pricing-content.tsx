import { ROUTES } from '@/constants/routes';
import Link from 'next/link';
import { FAQ } from '@/components/common';
import { PricingCards } from '@/components/features/pricing';
import { PRICE_FAQ } from '@/constants/content';
export function PricingContent() {
  return (
    <>
      <PricingCards detailed />
      <div className="pricing-details">
        <h2>What counts as a scan?</h2>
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
              ['A batch of 10 cards', '10 scans'],
              ['An initial failed extraction', '0 scans'],
              ['Every retry attempt, even after a failed extraction', '1 scan'],
              ['Every manual research rerun', '1 scan'],
            ].map(([activity, cost]) => (
              <tr key={activity}>
                <td>{activity}</td>
                <td>{cost}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <h2>A little more clarity.</h2>
        <FAQ items={PRICE_FAQ} />
        <div
          className="notice"
          style={{
            marginTop: 35,
          }}
        >
          Checkout takes place on app.dovvy.ca. See our{' '}
          <Link href={ROUTES.TERMS}>Terms of Service</Link> and{' '}
          <Link href={ROUTES.PRIVACY}>Privacy Policy</Link>.
        </div>
      </div>
    </>
  );
}
