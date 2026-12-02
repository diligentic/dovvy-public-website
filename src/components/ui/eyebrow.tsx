import type { ComponentPropsWithoutRef } from 'react';
export function Eyebrow({
  children,
  className = 'eyebrow',
  ...rest
}: ComponentPropsWithoutRef<'p'>) {
  return (
    <p className={className} {...rest}>
      <span />
      {children}
    </p>
  );
}
