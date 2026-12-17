import { Reveal } from '@/components/ui/reveal';
import { BrandImage } from './brand-image';
import { SignupLink } from './signup-link';
type FinalCTAProps = { heading?: string; text?: string; note?: string };

export function FinalCTA({ heading, text, note }: FinalCTAProps) {
  return (
    <section className="final-cta">
      <div className="cta-orbit orbit-one" />
      <div className="cta-orbit orbit-two" />
      <div className="container">
        <div>
          <span className="cta-brand">
            <BrandImage />
          </span>
          <Reveal>
            <h2>
              {heading ?? (
                <>
                  Good conversations deserve
                  <br />a great next chapter.
                </>
              )}
            </h2>
            <p>
              {text ?? 'Don’t let your next stack of business cards go cold.'}
            </p>
          </Reveal>
          <div className="button-row">
            <SignupLink className="button white" />
            <SignupLink tier="monthly" className="button ghost-light">
              Get 100 scans for C$14.99/month
            </SignupLink>
          </div>
          <span className="cta-note">
            {note ?? 'Start with 10 card scans. Move forward from there.'}
          </span>
        </div>
      </div>
    </section>
  );
}
