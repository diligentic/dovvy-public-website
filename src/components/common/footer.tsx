import { APP_ROUTES, ROUTES } from '@/constants/routes';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <p className="footer-headline">Good connections<br />deserve a follow-up.</p>
            <p className="footer-description">Make every introduction the start of something more.</p>
            <Link className="footer-contact" href={ROUTES.CONTACT}>
              Get in touch <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <nav className="footer-nav" aria-label="Footer navigation">
            <div className="footer-column">
              <h2>Explore</h2>
              <Link href={ROUTES.HOW_IT_WORKS}>How It Works</Link>
              <Link href={ROUTES.PRICING}>Pricing</Link>
              <a href={APP_ROUTES.INSTALL}>Install App</a>
              <a href={APP_ROUTES.LOGIN}>Sign In</a>
            </div>
            <div className="footer-column">
              <h2>Company</h2>
              <Link href={ROUTES.ABOUT}>About</Link>
              <Link href={ROUTES.CONTACT}>Contact</Link>
              <Link href={ROUTES.YOUR_DATA}>Your Data</Link>
            </div>
            <div className="footer-column">
              <h2>Resources</h2>
              <Link href={ROUTES.PRIVACY}>Privacy Policy</Link>
              <Link href={ROUTES.TERMS}>Terms of Service</Link>
              <Link href={ROUTES.DATA_DELETION}>Data Deletion</Link>
            </div>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Dovvy. All rights reserved.</span>
          <span>Prices in Canadian dollars (CAD). Applicable taxes are extra.</span>
          <span className="footer-signoff"><span aria-hidden="true">✳</span> Made for real connections</span>
        </div>
      </div>
    </footer>
  );
}
