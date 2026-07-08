
'use client';

import { motion } from 'framer-motion';
import { Shield, Zap, Brain, Bot, Database, Cloud, Lock, Award, History, Pin } from 'lucide-react';
import GlassCard from '@/components/ui/GlassCard';

const features = [
  { icon: Brain, title: '41+ ذكاء', desc: 'نبراس يجمع أقوى نماذج الذكاء في واجهة واحدة' },
  { icon: Bot, title: '700 بوت', desc: '350 بوت أتمتة + 350 بوت تليجرام يعملون 24/7' },
  { icon: Shield, title: '10 طبقات أمان', desc: 'حماية فولاذية ضد الاختراقات' },
  { icon: Zap, title: 'سرعة فائقة', desc: 'تقنيات Edge Caching و Lazy Loading' },
  { icon: Database, title: 'ذاكرة فولاذية', desc: 'Vector Database + Redis للتذكر الدائم' },
  { icon: Cloud, title: 'نسخ احتياطي سحابي', desc: 'حفظ تلقائي كل ساعة على السحابة' },
  { icon: Lock, title: 'WAF مدمج', desc: 'جدار ناري يمنع الهجمات قبل وصولها' },
  { icon: Award, title: 'مجاني 100%', desc: 'تكلفة تشغيل $0 وأرباح 100% صافية' },
  { icon: History, title: 'ذاكرة لا تنسى', desc: 'يتذكر كل محادثة، حتى الطويلة جداً' },
  { icon: Pin, title: 'باقات ذكية', desc: 'خفيف ×5، متوسط ×3، ثقيل ×2 بنفس السعر' },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="mb-16">
      <motion.h3
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-3xl font-cairo font-bold mb-8 text-center"
      >
        <span className="nebula-text">مميزات</span> سَما الكبرى
      </motion.h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {features.map((feature, i) => (
          <GlassCard key={i} delay={i * 0.1} className="p-5 text-center">
            <feature.icon className="w-10 h-10 mx-auto text-baghdad mb-3" />
            <h4 className="font-cairo font-bold mb-1">{feature.title}</h4>
            <p className="text-sm text-lunar/60 font-tajawal">{feature.desc}</p>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
