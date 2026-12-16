import {
  ArrowRight,
  ScanLine,
  MessageSquareText,
  Mail,
  Sparkles,
} from 'lucide-react';

const steps = [
  {
    icon: ScanLine,
    title: 'Scan a business card',
    detail: 'Turn a new connection into a contact.',
  },
  {
    icon: MessageSquareText,
    title: 'Add a little context',
    detail: 'Remember what you talked about.',
  },
  {
    icon: Sparkles,
    title: 'Enrich with AI',
    detail: 'With Pro, AI finds person and company details for you.',
  },
  {
    icon: Mail,
    title: 'Follow up thoughtfully',
    detail: 'Review your draft and send it from your email.',
  },
];

export function ProductVisual() {
  return (
    <div className="hero-preview" aria-label="How Dovvy works">
      <div className="hero-preview-heading">
        <span className="hero-preview-eyebrow">A SIMPLER WAY TO FOLLOW UP</span>
        <h2>From hello to follow-up.</h2>
        <p>Keep the connection going in four simple steps.</p>
      </div>
      <div className="hero-preview-steps">
        {steps.map(({ icon: Icon, title, detail }, index) => (
          <div className="hero-preview-step" key={title}>
            <span className="hero-preview-icon">
              <Icon size={20} aria-hidden="true" />
            </span>
            <div>
              <span className="hero-preview-number">
                STEP {String(index + 1).padStart(2, '0')}
              </span>
              <h3>{title}</h3>
              <p>{detail}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="hero-preview-footer">
        <span>You're always in control.</span>
        <a href="#demo">
          Try the demo <ArrowRight size={15} />
        </a>
      </div>
    </div>
  );
}
