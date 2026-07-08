
'use client';

import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  hover?: boolean;
}

export default function GlassCard({ children, className, delay = 0, hover = true }: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      className={cn(
        'glass-card relative overflow-hidden',
        hover && 'group hover:shadow-2xl hover:shadow-nebula/20 hover:scale-[1.02]',
        'transition-all duration-500',
        className
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-nebula/5 via-transparent to-baghdad/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute -inset-1 bg-gradient-to-r from-nebula/10 via-baghdad/10 to-ashur/10 opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-700" />
      {children}
    </motion.div>
  );
}
