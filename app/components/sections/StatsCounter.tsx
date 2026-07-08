
'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import GlassCard from '@/components/ui/GlassCard';

interface Stat {
  label: string;
  value: number;
  icon: LucideIcon;
  suffix?: string;
}

interface StatsCounterProps {
  stats: Stat[];
}

export default function StatsCounter({ stats }: StatsCounterProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3 }}
      className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14"
    >
      {stats.map((stat, i) => {
        const [count, setCount] = useState(0);
        const Icon = stat.icon;

        useEffect(() => {
          let start = 0;
          const duration = 2000;
          const step = Math.max(1, Math.floor(stat.value / 60));
          const timer = setInterval(() => {
            start += step;
            if (start >= stat.value) {
              setCount(stat.value);
              clearInterval(timer);
            } else {
              setCount(start);
            }
          }, 30);
          return () => clearInterval(timer);
        }, [stat.value]);

        return (
          <GlassCard key={i} className="text-center py-5">
            <Icon className="w-7 h-7 mx-auto text-baghdad mb-1.5" />
            <div className="text-2xl font-bold font-cairo">
              {count.toLocaleString()}{stat.suffix || ''}
            </div>
            <div className="text-sm text-lunar/60 font-tajawal">{stat.label}</div>
          </GlassCard>
        );
      })}
    </motion.div>
  );
}
