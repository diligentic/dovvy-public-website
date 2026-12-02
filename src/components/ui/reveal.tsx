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
      initial={{
        opacity: 1,
        y: 0,
      }}
      whileInView={
        reduced
          ? {}
          : {
              y: [16, 0],
              opacity: [0.5, 1],
            }
      }
      viewport={{
        once: true,
        amount: 0.1,
      }}
      transition={{
        duration: 0.65,
        delay,
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
