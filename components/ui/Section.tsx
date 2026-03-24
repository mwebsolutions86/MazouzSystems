'use client';

import { motion } from 'motion/react';
import { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

export function Section({ children, className, id }: { children: ReactNode, className?: string, id?: string }) {
  return (
    <motion.section 
      id={id}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={twMerge("w-full relative", className)}
    >
      {children}
    </motion.section>
  );
}
