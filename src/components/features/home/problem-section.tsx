import { Mail } from 'lucide-react';
import { Eyebrow, Reveal } from '@/components/ui';
export function ProblemSection() {
  return (
    <section
      className="section problem-section"
      aria-labelledby="problem-title"
    >
      <div className="container problem-grid">
        <Reveal>
          <Eyebrow>SOUND FAMILIAR?</Eyebrow>
          <h2 id="problem-title">
            Great conversation.
            <br />
            Business card.
            <br />
            <span className="muted-heading">Then… life happens.</span>
          </h2>
        </Reveal>
        <Reveal className="problem-story">
          <p className="section-copy">
            You meant to follow up. But the card stayed in your pocket, the
            details got fuzzy, and “tomorrow” became next month.
          </p>
          <ol className="problem-timeline" role="list">
            <li>The introduction</li>
            <li>The pile on your desk</li>
            <li>The missed follow-up</li>
          </ol>
          <p className="problem-resolution">
            <span className="mini-logo">
              <Mail size={15} aria-hidden="true" />
            </span>
            Let’s give your next connection a better next step.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
