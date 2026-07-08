
'use client';

import { motion } from 'framer-motion';
import { Star, User } from 'lucide-react';
import GlassCard from '@/components/ui/GlassCard';

const testimonials = [
  { name: 'أحمد من البصرة', text: 'نبراس غيّر حياتي! أصبحت أنتج محتوى بجودة احترافية دون عناء.', rating: 5 },
  { name: 'سارة من بغداد', text: 'أفضل منصة عراقية! الخدمات متنوعة والأسعار مناسبة جداً.', rating: 5 },
  { name: 'محمد من أربيل', text: 'البوتات الذكية وفرت عليّ وقتاً وجهداً كبيرين.', rating: 5 },
  { name: 'زينب من النجف', text: 'منصة متكاملة وفريدة، أنا فخورة بأنها عراقية.', rating: 5 },
];

export default function TestimonialsSection() {
  return (
    <section className="mb-16">
      <motion.h3
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-3xl font-cairo font-bold mb-8 text-center"
      >
        <span className="nebula-text">آراء</span> المستخدمين
      </motion.h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {testimonials.map((t, i) => (
          <GlassCard key={i} delay={i * 0.1} className="p-5">
            <div className="flex items-center gap-2 mb-2">
              <User className="w-6 h-6 text-baghdad" />
              <span className="font-cairo font-bold">{t.name}</span>
            </div>
            <div className="flex gap-0.5 mb-2">
              {Array.from({ length: t.rating }).map((_, j) => (
                <Star key={j} className="w-4 h-4 text-gold fill-gold" />
              ))}
            </div>
            <p className="text-sm text-lunar/70 font-tajawal">"{t.text}"</p>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
