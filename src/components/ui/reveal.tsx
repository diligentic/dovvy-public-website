'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
type RevealProps = Omit<
  ComponentPropsWithoutRef<typeof motion.div>,
  'children'
> & {
  children: ReactNode;
  delay?: number;
};
export function Reveal({
  children,
  className = '',
  delay = 0,
  ...rest
}: RevealProps) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0.7, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{
        once: true,
        amount: 0.05,
      }}
      transition={{
        duration: reduced ? 0 : 0.65,
        ease: 'easeOut',
        delay,
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
