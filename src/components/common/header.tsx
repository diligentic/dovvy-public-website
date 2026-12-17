'use client';

import { APP_ROUTES } from '@/constants/routes';
import Link from 'next/link';
import { useMobileNavigation } from '@/hooks/use-mobile-navigation';
import { Menu, X, ChevronRight, ArrowRight } from 'lucide-react';
import { Logo } from './logo';
import { SignupLink } from './signup-link';
import { NAVIGATION } from '@/constants/navigation';
export function Header() {
  const { open, setOpen, path, menuRef, toggleRef } = useMobileNavigation();
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Logo />
        <nav className="desktop-nav" aria-label="Main navigation">
          {NAVIGATION.map(([title, href]) => (
            <Link
              key={href}
              href={href}
              aria-current={path === href ? 'page' : undefined}
            >
              {title}
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <a className="sign-in" href={APP_ROUTES.LOGIN}>
            Sign In
          </a>
          <SignupLink />
          <button
            ref={toggleRef}
            className="menu-toggle"
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <div ref={menuRef} id="mobile-nav" className="mobile-nav">
          <nav aria-label="Mobile navigation">
            {NAVIGATION.map(([title, href]) => (
              <Link
                key={href}
                href={href}
                aria-current={path === href ? 'page' : undefined}
                onClick={() => setOpen(false)}
              >
                {title}
                <ChevronRight size={16} />
              </Link>
            ))}
            <a href={APP_ROUTES.LOGIN}>
              Sign In
              <ArrowRight size={16} />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
