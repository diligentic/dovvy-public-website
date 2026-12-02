import {
  Mail,
  Layers,
  ShieldCheck,
  FileSpreadsheet,
  Contact,
} from 'lucide-react';
import { Eyebrow, Reveal } from '@/components/ui';
export function BenefitsSection() {
  return (
    <section className="section benefits-section">
      <div className="container benefits-grid">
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
            Getting the details is only the beginning. Dovvy helps you do
            something meaningful with them.
          </p>
          <div className="benefit-visual">
            <span className="benefit-mini-card">
              <Contact size={29} />
              <span>A new contact</span>
            </span>
            <span className="connecting-line" />
            <span className="benefit-mini-card highlight">
              <Mail size={29} />
              <span>A real next step</span>
            </span>
          </div>
        </Reveal>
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
              'Process up to 10 cards in a batch, then review each connection.',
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
              <Reveal key={String(title)} className="benefit-item">
                <ItemIcon size={22} />
                <div>
                  <h3>{String(title)}</h3>
                  <p>{String(text)}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
