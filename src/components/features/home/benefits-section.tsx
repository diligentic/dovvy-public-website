import {
  Mail,
  Layers,
  ShieldCheck,
  FileSpreadsheet,
  Sparkles,
} from 'lucide-react';
import { Eyebrow, Reveal } from '@/components/ui';
export function BenefitsSection() {
  return (
    <section className="section benefits-section">
      <div className="container benefits-grid">
        <div className="benefits-intro">
          <div>
            <Reveal>
              <Eyebrow>BUILT FOR THE FOLLOW-THROUGH</Eyebrow>
              <h2>
                More than a scanner.
                <br />
                Your next step,
                <br />
                <span className="purple">already started.</span>
              </h2>
              <p className="section-copy">
                Organize your contacts, keep useful context, and prepare your
                next message in one place.
              </p>
            </Reveal>
            <div className="benefit-note">
              <span>
                <ShieldCheck size={20} aria-hidden="true" />
              </span>
              <p>
                <strong>Made for meaningful follow-ups</strong>Review every
                detail and send when you’re ready.
              </p>
            </div>
          </div>
          <div className="benefit-example">
            <h3>Pick up where you left off</h3>
            <p>
              Save a note about the checklist you promised to share at a
              conference, then use it to start your follow-up.
            </p>
            <blockquote>
              Great meeting you at the conference. Here’s the onboarding
              checklist we talked about.
            </blockquote>
          </div>
        </div>
        <div className="benefit-list">
          {[
            [
              Mail,
              'Follow-up, not just scanning.',
              'Move beyond a saved name to a personalized draft that is ready for your review.',
            ],
            [
              Layers,
              'Give that stack a fresh start.',
              'With Pro, process up to 10 images in a batch, then review each card.',
            ],
            [
              Sparkles,
              'Know who you’re talking to.',
              'With Pro, AI contact enrichment adds person and company details to a contact, so your follow-up has real context. Check them before you rely on them.',
            ],
            [
              ShieldCheck,
              'Your details. Your decisions.',
              'Review and correct extracted information before it becomes your contact record.',
            ],
            [
              FileSpreadsheet,
              'Fits the tools you already use.',
              'Open drafts in Gmail, sync to Google Sheets, or take your contacts with you in CSV or Excel.',
            ],
          ].map(([Icon, title, text]) => {
            const ItemIcon = Icon as typeof Mail;
            return (
              <div key={String(title)} className="benefit-item">
                <ItemIcon size={22} />
                <div>
                  <h3>{String(title)}</h3>
                  <p>{String(text)}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
