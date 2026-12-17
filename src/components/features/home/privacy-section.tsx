import { ROUTES } from '@/constants/routes';
import Link from 'next/link';
import { ArrowRight, Check, ShieldCheck } from 'lucide-react';
import { Eyebrow, Reveal } from '@/components/ui';
export function PrivacySection() {
  return (
    <section className="section privacy-section">
      <div className="container privacy-grid">
        <div className="privacy-art">
          <span className="privacy-card-icon">
            <ShieldCheck size={28} />
          </span>
          <span className="privacy-card-label">
            YOUR CONNECTIONS, YOUR CHOICE
          </span>
          <h3>A more thoughtful way to follow up.</h3>
          <p>
            From reviewing contact details to sending your message, you’re in
            charge of every step.
          </p>
        </div>
        <div className="privacy-content">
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
          </Reveal>
          <ul className="check-list">
            <li>
              <Check />
              Card photos aren’t retained after scanning.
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
          <div className="privacy-links">
            <Link href={ROUTES.YOUR_DATA} className="text-link">
              Our approach to privacy
              <ArrowRight size={16} />
            </Link>
            <Link href={ROUTES.PRIVACY} className="inline-policy">
              Read the Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
