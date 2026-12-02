import { Reveal } from '@/components/ui/reveal';
import { BrandImage } from './brand-image';
import { SignupLink } from './signup-link';
export function FinalCTA() {
  return (
    <section className="final-cta">
      <div className="cta-orbit orbit-one" />
      <div className="cta-orbit orbit-two" />
      <div className="container">
        <Reveal>
          <span className="cta-brand">
            <BrandImage />
          </span>
          <h2>
            Good conversations deserve
            <br />a great next chapter.
          </h2>
          <p>Don’t let your next stack of business cards go cold.</p>
          <div className="button-row">
            <SignupLink className="button white" />
            <SignupLink tier="monthly" className="button ghost-light">
              Get 100 scans for C$14.99/month
            </SignupLink>
          </div>
          <span className="cta-note">
            Start with 10 card scans. Move forward from there.
          </span>
        </Reveal>
      </div>
    </section>
  );
}
