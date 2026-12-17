import { Check } from 'lucide-react';
import { SignupLink } from '@/components/common';
import { ProductVisual } from '@/components/features/demo';
import { Reveal } from '@/components/ui/reveal';

export function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-particles" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <Reveal>
            <span className="hero-badge">
              <span className="status-dot" /> LESS ADMIN. MORE HUMAN CONNECTION.
            </span>
            <h1>
              Make every
              <br />
              <span>follow-up count.</span>
            </h1>
            <p>
              Dovvy is a business card scanner that turns cards into contact
              records and follow-up drafts. With Pro, AI contact enrichment adds
              person and company details, and AI helps write the first draft of
              each follow-up. You review everything and send from your own
              email.
            </p>
          </Reveal>
          <div className="button-row">
            <SignupLink>Start Free</SignupLink>
            <a href="#demo" className="button secondary">
              See How It Works
            </a>
          </div>
          <div className="hero-commercial">
            <span>
              <Check size={14} /> Start with 10 lifetime scans
            </span>
            <span>100 scans per month for C$14.99 + applicable taxes</span>
          </div>
        </div>
        <div className="hero-visual">
          <ProductVisual />
        </div>
      </div>
    </section>
  );
}
