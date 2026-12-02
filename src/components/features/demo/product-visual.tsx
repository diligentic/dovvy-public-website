import {
  ScanLine,
  Contact,
  ShieldCheck,
  Check,
  Mail,
  ArrowRight,
} from 'lucide-react';
import { BrandImage } from '@/components/common/brand-image';
import { MessageIcon } from './message-icon';
export function ProductVisual() {
  return (
    <div
      className="hero-workflow"
      aria-label="Illustrative card-to-follow-up workflow"
    >
      <div className="workflow-preview-header">
        <span className="preview-brand">
          <BrandImage />
        </span>
        <span className="preview-label">PRODUCT WALKTHROUGH</span>
      </div>
      <div className="workflow-preview-intro">
        <span className="preview-overline">FROM INTRODUCTION TO FOLLOW-UP</span>
        <h3>Make the next move.</h3>
        <p>One card. A little context. A thoughtful draft.</p>
      </div>
      <div className="preview-stages">
        <div className="preview-stage">
          <span className="preview-step-number">01</span>
          <div className="preview-stage-body">
            <div className="preview-stage-title">
              <ScanLine size={17} />
              <h4>Capture the connection</h4>
              <span className="preview-stage-status">Scan</span>
            </div>
            <div className="preview-card">
              <span className="preview-contact-icon">
                <Contact size={25} />
              </span>
              <div>
                <strong>Sample contact</strong>
                <span>Business-card details</span>
              </div>
              <span className="preview-scan-corner" />
            </div>
          </div>
        </div>
        <div className="preview-stage">
          <span className="preview-step-number">02</span>
          <div className="preview-stage-body">
            <div className="preview-stage-title">
              <ShieldCheck size={17} />
              <h4>Review & add context</h4>
              <span className="preview-stage-status">Review</span>
            </div>
            <div className="preview-review">
              <span>
                <Check size={13} />
                Check contact details
              </span>
              <span>
                <MessageIcon />
                Remember the conversation
              </span>
            </div>
          </div>
        </div>
        <div className="preview-stage">
          <span className="preview-step-number">03</span>
          <div className="preview-stage-body">
            <div className="preview-stage-title">
              <Mail size={17} />
              <h4>Start the conversation</h4>
              <span className="preview-stage-status">Draft</span>
            </div>
            <div className="preview-draft">
              <div>
                <Mail size={14} />
                <span>FOLLOW-UP DRAFT</span>
                <span className="preview-sample-tag">Example</span>
              </div>
              <p>
                It was great meeting you. I’d love to pick up our conversation
                and explore the next step together.
              </p>
              <span className="preview-human-control">
                <ShieldCheck size={13} />
                You review. You decide. You send.
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="workflow-preview-footer">
        <span>Illustrative workflow · sample data</span>
        <a href="#demo">
          Try the demo
          <ArrowRight size={14} />
        </a>
      </div>
    </div>
  );
}
