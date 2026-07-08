
'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingBag, Gamepad2, TrendingUp, GraduationCap,
  Sparkles, MessageCircle, ArrowLeft, Zap, Shield,
  Star, Users, Award, Clock, Wallet, Gift, Crown,
  Bot, Brain, Database, Cloud, Lock, CheckCircle,
  ChevronDown, Menu, X, Phone, Mail, Globe, History, Pin
} from 'lucide-react';
import NebulaBackground from '@/components/3d/NebulaBackground';
import GlassCard from '@/components/ui/GlassCard';
import ProjectsGrid from '@/components/sections/ProjectsGrid';
import NabrasChat from '@/components/sections/NabrasChat';
import StatsCounter from '@/components/sections/StatsCounter';
import FeaturesSection from '@/components/sections/FeaturesSection';
import PricingSection from '@/components/sections/PricingSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import FooterSection from '@/components/sections/FooterSection';

const projects = [
  { id: 1, name: 'المنتوجات المحلية', icon: ShoppingBag, color: 'text-ashur', desc: 'سوق عراقي متكامل', badge: '🔥 رائج' },
  { id: 2, name: 'الألعاب الإلكترونية', icon: Gamepad2, color: 'text-nebula', desc: 'شحن فوري ومؤتمت', badge: '⚡ سريع' },
  { id: 3, name: 'خدمات SMM', icon: TrendingUp, color: 'text-baghdad', desc: '395 خدمة زيادة متابعين', badge: '📈 الأفضل' },
  { id: 4, name: 'أكاديمية سَما', icon: GraduationCap, color: 'text-ashur', desc: 'تعليم المهارات الرقمية', badge: '📚 جديد' },
  { id: 5, name: 'نبراس الذكي', icon: Sparkles, color: 'text-baghdad', desc: '41+ ذكاء في واجهة واحدة', badge: '💎 مميز' },
  { id: 6, name: 'تيلي سَما', icon: MessageCircle, color: 'text-nebula', desc: 'منظومة 350 بوت تليجرام', badge: '🤖 ذكي' }
];

const stats = [
  { label: 'ذكاءات', value: 41, icon: Brain, suffix: '+' },
  { label: 'بوتات', value: 700, icon: Bot, suffix: '' },
  { label: 'خدمات', value: 635, icon: Star, suffix: '' },
  { label: 'مستخدمين', value: 12450, icon: Users, suffix: '+' }
];

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="min-h-screen relative overflow-x-hidden">
      <NebulaBackground />
      
      <div className="relative z-10 container mx-auto px-4 py-6">
        <nav className={`glass rounded-2xl px-6 py-4 mb-10 flex items-center justify-between transition-all duration-300 ${scrolled ? 'shadow-2xl shadow-nebula/20' : ''}`}>
          <div className="flex items-center gap-3">
            <Sparkles className="w-8 h-8 text-baghdad animate-pulse-slow" />
            <h1 className="text-2xl font-cairo font-bold nebula-text">سَما الكبرى</h1>
            <span className="hidden sm:inline text-xs bg-nebula/30 text-lunar/70 px-3 py-1 rounded-full">v5.0</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm">
            <a href="#features" className="text-lunar/70 hover:text-lunar transition">المميزات</a>
            <a href="#pricing" className="text-lunar/70 hover:text-lunar transition">الخطط</a>
            <a href="#projects" className="text-lunar/70 hover:text-lunar transition">المشاريع</a>
            <a href="#nabras" className="text-lunar/70 hover:text-lunar transition">نبراس</a>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:flex items-center gap-2 text-sm text-lunar/60">
              <Shield className="w-4 h-4 text-emerald-400 animate-pulse" />
              <span>حماية فولاذية</span>
            </span>
            <a href="/login">
              <button className="glass px-4 py-2 rounded-xl text-sm hover:bg-white/10 transition">
                تسجيل الدخول
              </button>
            </a>
            <a href="/register">
              <button className="glass-glow px-4 py-2 rounded-xl text-sm font-bold hidden sm:block">
                اشترك الآن
              </button>
            </a>
            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass rounded-2xl p-6 mb-10 md:hidden flex flex-col gap-4"
            >
              <a href="#features" className="text-lunar/70 hover:text-lunar transition">المميزات</a>
              <a href="#pricing" className="text-lunar/70 hover:text-lunar transition">الخطط</a>
              <a href="#projects" className="text-lunar/70 hover:text-lunar transition">المشاريع</a>
              <a href="#nabras" className="text-lunar/70 hover:text-lunar transition">نبراس</a>
              <a href="/register">
                <button className="glass-glow px-6 py-3 rounded-xl font-bold mt-2">اشترك الآن</button>
              </a>
            </motion.div>
          )}
        </AnimatePresence>

        <section className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex justify-center gap-2 mb-4 flex-wrap">
              <span className="glass text-xs px-4 py-1 rounded-full text-emerald-400 border border-emerald-400/30">
                🟢 نظام يعمل 24/7
              </span>
              <span className="glass text-xs px-4 py-1 rounded-full text-baghdad border border-baghdad/30">
                🇮🇶 أول منصة عراقية شاملة
              </span>
              <span className="glass text-xs px-4 py-1 rounded-full text-nebula border border-nebula/30">
                🧠 41+ ذكاء
              </span>
            </div>
            <h1 className="text-4xl md:text-7xl font-cairo font-bold mb-6 leading-tight">
              منصة <span className="nebula-text">العراق</span> الرقمية
            </h1>
            <p className="text-lg md:text-xl text-lunar/70 max-w-2xl mx-auto font-tajawal">
              أول منصة عراقية تجمع <span className="text-baghdad font-bold">41+ ذكاءً</span>،{' '}
              <span className="text-baghdad font-bold">700 بوت</span>،{' '}
              <span className="text-baghdad font-bold">635 خدمة</span> في مكان واحد
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <button className="glass-glow px-8 py-3 rounded-2xl font-bold text-lg flex items-center gap-2 hover:scale-105 transition">
                <Sparkles className="w-5 h-5" /> جرب نبراس الآن
              </button>
              <a href="/register">
                <button className="glass px-8 py-3 rounded-2xl font-bold text-lg flex items-center gap-2 hover:bg-white/5 transition">
                  انضم الآن <ArrowLeft className="w-5 h-5" />
                </button>
              </a>
            </div>
          </motion.div>
        </section>

        <StatsCounter stats={stats} />
        <ProjectsGrid projects={projects} />
        <FeaturesSection />
        <PricingSection />
        <TestimonialsSection />
        <NabrasChat />
        <FooterSection />
      </div>
    </main>
  );
}
