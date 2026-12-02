import { Mail } from 'lucide-react';
import { Eyebrow, Reveal } from '@/components/ui';
export function ProblemSection() {
  return (
    <section className="section problem-section">
      <div className="container problem-grid">
        <Reveal>
          <Eyebrow>SOUND FAMILIAR?</Eyebrow>
          <h2>
            Great conversation.
            <br />
            Business card.
            <br />
            <span className="muted-heading">Then… life happens.</span>
          </h2>
        </Reveal>
        <Reveal>
          <p className="section-copy">
            You meant to follow up. But the card stayed in your pocket, the
            details got fuzzy, and “tomorrow” became next month.
          </p>
          <div className="problem-timeline">
            <span>The introduction</span>
            <i />
            <span>The pile on your desk</span>
            <i />
            <span className="faded">The missed follow-up</span>
          </div>
          <p className="problem-resolution">
            <span className="mini-logo">
              <Mail size={15} />
            </span>
            Let’s give your next connection a better next step.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
