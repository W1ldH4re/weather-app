'use client';

import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

interface CardProps extends HTMLMotionProps<'div'> {
  className?: string;
  children: React.ReactNode;
  delay?: number;
}

export function Card({
  className,
  children,
  delay = 0,
  ...props
}: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: 'easeOut' }}
      className={cn(
        'rounded-2xl bg-white/10 dark:bg-white/10 backdrop-blur-md border border-white/20 p-6 shadow-lg',
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}