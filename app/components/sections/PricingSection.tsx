
'use client';

import { motion } from 'framer-motion';
import { Check, Crown, Star, Sparkles, Zap, Shield } from 'lucide-react';
import GlassCard from '@/components/ui/GlassCard';

const plans = [
  { name: 'بلبل', price: 0, icon: Star, features: ['3 كتابة/يوم', '3 تصميم/يوم', '1 برمجة/يوم', '4 موسيقى/شهر', 'باقة ذكية ×2'], color: 'text-lunar/50' },
  { name: 'نسر', price: 2500, icon: Shield, features: ['10 كتابة/يوم', '10 تصميم/يوم', '3 برمجة/يوم', '5 موسيقى/شهر', 'باقة ذكية ×3'], color: 'text-ashur' },
  { name: 'فهد', price: 5000, icon: Zap, features: ['30 كتابة/يوم', '30 تصميم/يوم', '10 برمجة/يوم', '20 موسيقى/شهر', 'باقة ذكية ×4'], color: 'text-baghdad' },
  { name: 'صقر', price: 10000, icon: Sparkles, features: ['100 كتابة/يوم', '100 تصميم/يوم', '30 برمجة/يوم', '50 موسيقى/شهر', 'باقة ذكية ×5'], color: 'text-nebula' },
  { name: 'أسد', price: 20000, icon: Crown, features: ['غير محدود', 'غير محدود', 'غير محدود', 'غير محدود', 'API خاص', 'باقة ذكية ×10'], color: 'text-gold' },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="mb-16">
      <motion.h3
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-3xl font-cairo font-bold mb-8 text-center"
      >
        <span className="nebula-text">خطط</span> الاشتراك
      </motion.h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {plans.map((plan, i) => (
          <GlassCard key={i} delay={i * 0.1} className="p-5 text-center">
            <plan.icon className={`w-8 h-8 mx-auto mb-2 ${plan.color}`} />
            <h4 className="font-cairo font-bold text-lg">{plan.name}</h4>
            <div className="text-2xl font-bold text-baghdad mb-3">
              {plan.price === 0 ? 'مجاني' : plan.price.toLocaleString() + ' د.ع'}
            </div>
            <ul className="text-sm text-lunar/60 font-tajawal space-y-1">
              {plan.features.map((f, j) => (
                <li key={j} className="flex items-center justify-center gap-1">
                  <Check className="w-3 h-3 text-emerald-400" /> {f}
                </li>
              ))}
            </ul>
            <a href="/register">
              <button className={`glass-glow w-full mt-4 py-2 rounded-xl text-sm font-bold ${plan.price === 0 ? 'bg-white/5' : ''}`}>
                {plan.price === 0 ? 'ابدأ مجاناً' : 'اشترك'}
              </button>
            </a>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
