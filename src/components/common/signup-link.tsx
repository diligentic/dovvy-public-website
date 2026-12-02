'use client';

import { useSignupHref } from '@/hooks/use-signup-href';
import { ArrowRight } from 'lucide-react';
import type { ComponentPropsWithoutRef } from 'react';
type SignupLinkProps = Omit<ComponentPropsWithoutRef<'a'>, 'href'> & {
  tier?: 'free' | 'monthly';
};
export function SignupLink({
  children = 'Start Free',
  tier = 'free',
  className = 'button primary',
  ...rest
}: SignupLinkProps) {
  const href = useSignupHref(tier);
  return (
    <a href={href} className={className} {...rest}>
      {children}
      <ArrowRight size={16} />
    </a>
  );
}
