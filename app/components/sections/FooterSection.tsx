
'use client';

import { Sparkles, Heart } from 'lucide-react';

export default function FooterSection() {
  return (
    <footer className="glass rounded-2xl px-6 py-8 mt-12 text-center">
      <div className="flex flex-wrap justify-center gap-8 text-sm text-lunar/50">
        <span className="flex items-center gap-1">🇮🇶 صنع في العراق</span>
        <span>© 2026 سَما الكبرى</span>
        <span className="flex items-center gap-1">✨ جميع الحقوق محفوظة</span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
          النظام يعمل 24/7
        </span>
        <span className="flex items-center gap-1">
          <Heart className="w-4 h-4 text-ruby" /> بأيدي عراقية
        </span>
        <span className="flex items-center gap-1 text-nebula">
          🧠 41+ ذكاء
        </span>
      </div>
    </footer>
  );
}
