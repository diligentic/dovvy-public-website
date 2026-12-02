import { ROUTES } from '@/constants/routes';
import Link from 'next/link';
import { SignupLink } from '@/components/common';
import { InteractiveDemo } from '@/components/features/demo';
import { JOURNEY } from '@/constants/content';
export function HowItWorksContent() {
  return (
    <>
      <div className="notice">
        <strong>
          Dovvy creates drafts. It never sends email automatically.
        </strong>{' '}
        You decide whether a message is appropriate, review it, and send it
        yourself.
      </div>
      <InteractiveDemo />
      <ol className="journey-list">
        {JOURNEY.map(([title, text], i) => (
          <li key={title}>
            <span>{String(i + 1).padStart(2, '0')}</span>
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="button-row">
        <SignupLink />
        <Link href={ROUTES.PRICING} className="button secondary">
          Explore Pricing
        </Link>
      </div>
    </>
  );
}
