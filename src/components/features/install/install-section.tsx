import { APP_ROUTES } from '@/constants/routes';
import { ScanLine, Check, Download, Monitor, Contact } from 'lucide-react';
import { BrandImage } from '@/components/common/brand-image';
import { Reveal } from '@/components/ui/reveal';
import { Eyebrow } from '@/components/ui/eyebrow';
import { InstallGuide } from './install-guide';
export function InstallSection() {
  return (
    <section className="install-section section">
      <div className="container install-grid">
        <div className="install-art">
          <div className="device-halo" />
          <div className="phone">
            <div className="phone-speaker" />
            <div className="phone-brand">
              <BrandImage />
            </div>
            <h3>
              A new connection.
              <br />A fresh opportunity.
            </h3>
            <div className="phone-scan">
              <ScanLine size={42} />
              <span>Ready for your next card</span>
            </div>
            <div className="phone-contact">
              <span className="avatar">SC</span>
              <div>
                <strong>Sample Contact</strong>
                <small>Example Company</small>
              </div>
              <Check size={14} />
            </div>
            <div className="phone-bar" />
          </div>
          <div className="install-badge">
            <Download size={21} />
            <div>
              One tap. You’re here.<small>Your browser. Your device.</small>
            </div>
          </div>
        </div>
        <div>
          <Reveal>
            <Eyebrow>GO WHERE CONNECTIONS HAPPEN</Eyebrow>
            <h2>
              Your next connection
              <br />
              isn’t at your desk.
            </h2>
            <p className="section-copy">
              Keep Dovvy one tap away. Install it from your browser for an
              app-like window and a home-screen or desktop icon.
            </p>
          </Reveal>
          <div className="device-options">
            <span>
              <Monitor size={18} />
              Desktop
            </span>
            <span>
              <Contact size={18} />
              Mobile & tablet
            </span>
          </div>
          <a className="button primary" href={APP_ROUTES.INSTALL}>
            Open App to Install
            <Download size={16} />
          </a>
          <InstallGuide />
          <p className="install-fine">
            Internet connection required. Dovvy is not currently distributed
            through the Apple App Store or Google Play Store.
          </p>
        </div>
      </div>
    </section>
  );
}
