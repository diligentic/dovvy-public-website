import {
  ArrowRight,
  ScanLine,
  Mail,
  Check,
  PencilLine,
  MessageCircle,
} from 'lucide-react';
import { SignupLink } from '@/components/common';
import { Reveal } from '@/components/ui';
import { ProductVisual } from '@/components/features/demo';
export function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-grid-bg" />
      <div className="container hero-inner">
        <Reveal className="hero-copy">
          <span className="hero-badge">
            <span className="status-dot" /> LESS ADMIN. MORE HUMAN CONNECTION.
            <ArrowRight size={13} />
          </span>
          <h1>
            Make every
            <br />
            <span>
              follow-up count.
              <svg
                viewBox="0 0 440 20"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M4 13 Q210 -3 434 10" />
              </svg>
            </span>
          </h1>
          <p>
            Dovvy is a business card scanner that turns cards into contact
            records and follow-up drafts. AI helps write the first draft of each
            follow-up; you review everything and send from your own email.
          </p>
          <div className="button-row">
            <SignupLink>Start Free</SignupLink>
            <a href="#demo" className="button secondary">
              <span className="play-icon">▶</span>See How It Works
            </a>
          </div>
          <div className="hero-commercial">
            <span>
              <Check size={14} />
              Start with 10 lifetime scans
            </span>
            <span>100 scans per month for C$14.99 + applicable taxes</span>
          </div>
        </Reveal>
        <Reveal className="hero-visual" delay={0.15}>
          <ProductVisual />
        </Reveal>
      </div>
      <div className="container hero-bottom">
        <span>FROM FIRST HELLO TO WHAT’S NEXT</span>
        <div>
          <span>
            <ScanLine />
            Scan
          </span>
          <i />
          <span>
            <PencilLine />
            Review
          </span>
          <i />
          <span>
            <MessageCircle />
            Add context
          </span>
          <i />
          <span>
            <Mail />
            Follow up
          </span>
        </div>
        <span>One thoughtful workflow.</span>
      </div>
    </section>
  );
}
