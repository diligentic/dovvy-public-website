import { ROUTES } from '@/constants/routes';
import Link from 'next/link';
import { ArrowRight, Check, ShieldCheck, Contact } from 'lucide-react';
import { Eyebrow, Reveal } from '@/components/ui';
export function PrivacySection() {
  return (
    <section className="section privacy-section">
      <div className="container privacy-grid">
        <Reveal className="privacy-art">
          <div className="shield-ring">
            <ShieldCheck size={78} strokeWidth={1.2} />
          </div>
          <span className="privacy-art-label">
            <Check size={14} />
            You’re always in the loop.
          </span>
          <span className="privacy-small-card">
            <Contact size={19} />
            Your contacts.
            <br />
            Your control.
          </span>
        </Reveal>
        <Reveal>
          <Eyebrow>INTELLIGENCE WITH INTENTION</Eyebrow>
          <h2>
            A helping hand.
            <br />
            You’re still in control.
          </h2>
          <p className="section-copy">
            AI helps draft the message. It never sends anything, and the
            important decisions stay yours.
          </p>
          <ul className="check-list">
            <li>
              <Check />
              Card photos aren’t retained after browser review.
            </li>
            <li>
              <Check />
              You review contact details before saving.
            </li>
            <li>
              <Check />
              Sync contacts to your own Google Sheet.
            </li>
            <li>
              <Check />
              Drafts open in your email. You decide when to send.
            </li>
          </ul>
          <Link href={ROUTES.YOUR_DATA} className="text-link">
            Our approach to privacy
            <ArrowRight size={16} />
          </Link>
          <Link href={ROUTES.PRIVACY} className="inline-policy">
            Read the Privacy Policy
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
