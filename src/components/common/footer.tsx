'use client';

import { APP_ROUTES, ROUTES } from '@/constants/routes';
import Link from 'next/link';
import { Logo } from './logo';
export function Footer() {
  return (
    <footer>
      <div className="container footer-grid">
        <div>
          <Logo />
          <p>
            Better connections.
            <br />
            More meaningful follow-ups.
          </p>
          <span className="small">Made for the way you meet people.</span>
        </div>
        <div>
          <h3>Product</h3>
          <Link href={ROUTES.HOW_IT_WORKS}>How It Works</Link>
          <Link href={ROUTES.PRICING}>Pricing</Link>
          <a href={APP_ROUTES.INSTALL}>Install App</a>
          <a href={APP_ROUTES.LOGIN}>Sign In</a>
        </div>
        <div>
          <h3>Dovvy</h3>
          <Link href={ROUTES.ABOUT}>About</Link>
          <Link href={ROUTES.CONTACT}>Contact</Link>
          <Link href={ROUTES.YOUR_DATA}>Your Data</Link>
        </div>
        <div>
          <h3>The details</h3>
          <Link href={ROUTES.PRIVACY}>Privacy Policy</Link>
          <Link href={ROUTES.TERMS}>Terms of Service</Link>
          <Link href={ROUTES.DATA_DELETION}>Data Deletion</Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Dovvy. All rights reserved.</span>
        <span>
          Prices in Canadian dollars (CAD). Applicable taxes are extra.
        </span>
        <span className="footer-location">
          Designed for real connections <span>↗</span>
        </span>
      </div>
    </footer>
  );
}
