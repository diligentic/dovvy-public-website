import { Eyebrow, Reveal } from '@/components/ui';
import { InteractiveDemo } from '@/components/features/demo';
export function DemoSection() {
  return (
    <section className="section demo-section" id="demo">
      <div className="container">
        <Reveal className="section-heading demo-heading">
          <div>
            <Eyebrow>LESS EXPLAINING. MORE SHOWING.</Eyebrow>
            <h2>
              One card.
              <br />A world of possibility.
            </h2>
          </div>
          <p>
            See how a sample business card becomes
            <br />a contact, a little context, and a thoughtful draft.
          </p>
        </Reveal>
        <Reveal>
          <InteractiveDemo />
        </Reveal>
      </div>
    </section>
  );
}
