
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowLeft, Sparkles, Check } from 'lucide-react';
import Link from 'next/link';
import GlassCard from '@/components/ui/GlassCard';
import NebulaBackground from '@/components/3d/NebulaBackground';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setSuccess(true);
    } catch (err) {
      setError('حدث خطأ، حاول مرة أخرى');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen relative overflow-hidden flex items-center justify-center">
      <NebulaBackground />
      <div className="relative z-10 w-full max-w-md px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <GlassCard className="p-8 shadow-2xl shadow-nebula/20">
            <div className="text-center mb-8">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Sparkles className="w-8 h-8 text-baghdad animate-pulse-slow" />
                <h1 className="text-2xl font-cairo font-bold nebula-text">سَما الكبرى</h1>
              </div>
              <p className="text-sm text-lunar/50 font-tajawal">أدخل بريدك الإلكتروني لإعادة تعيين كلمة المرور</p>
            </div>

            {error && (
              <div className="glass border border-ruby/30 text-ruby px-4 py-2 rounded-xl text-sm mb-4 text-center">
                {error}
              </div>
            )}

            {success && (
              <div className="glass border border-emerald/30 text-emerald px-4 py-2 rounded-xl text-sm mb-4 text-center flex items-center justify-center gap-2">
                <Check className="w-4 h-4" /> تم إرسال رابط إعادة التعيين إلى بريدك الإلكتروني
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-tajawal text-lunar/70 mb-1.5">البريد الإلكتروني</label>
                <div className="glass rounded-xl px-4 py-3 flex items-center gap-3 focus-within:ring-2 focus-within:ring-nebula transition">
                  <Mail className="w-4 h-4 text-lunar/40" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="example@sama.iq"
                    className="bg-transparent border-0 outline-none flex-1 text-sm font-tajawal"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading || success}
                className="glass-glow w-full py-3.5 rounded-xl font-bold text-base font-cairo hover:scale-[1.02] transition disabled:opacity-50"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    جاري الإرسال...
                  </span>
                ) : (
                  'إرسال رابط إعادة التعيين'
                )}
              </button>
            </form>

            <div className="mt-6 text-center">
              <Link href="/login" className="text-sm text-baghdad hover:text-baghdad/80 transition font-tajawal flex items-center justify-center gap-1">
                <ArrowLeft className="w-4 h-4" /> العودة إلى تسجيل الدخول
              </Link>
            </div>

            <div className="mt-4 text-center">
              <Link href="/" className="text-xs text-lunar/30 hover:text-lunar/50 transition flex items-center justify-center gap-1">
                <ArrowLeft className="w-3 h-3" /> العودة إلى الرئيسية
              </Link>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </main>
  );
}
