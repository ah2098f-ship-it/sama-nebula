
import type { Metadata } from 'next';
import { Cairo, Tajawal, El_Messiri, Readex_Pro } from 'next/font/google';
import { ThemeProvider } from 'next-themes';
import { Toaster } from 'sonner';
import './globals.css';

const cairo = Cairo({ subsets: ['arabic'], variable: '--font-cairo', display: 'swap' });
const tajawal = Tajawal({ weight: ['400', '700'], subsets: ['arabic'], variable: '--font-tajawal', display: 'swap' });
const messiri = El_Messiri({ subsets: ['arabic'], variable: '--font-messiri', display: 'swap' });
const readex = Readex_Pro({ subsets: ['arabic'], variable: '--font-readex', display: 'swap' });

export const metadata: Metadata = {
  title: 'سَما الكبرى - أكبر منصة عراقية شاملة',
  description: '41+ ذكاء، 700 بوت، 68 صفحة، 635 خدمة - أول منصة عراقية متكاملة',
  keywords: 'سما, نبراس, ذكاء عراقي, منصة رقمية, SMM, ألعاب, أكاديمية, عراق',
  authors: [{ name: 'سَما الكبرى' }],
  openGraph: {
    title: 'سَما الكبرى - المنصة الرقمية العراقية',
    description: 'أول منصة عراقية تجمع 41+ ذكاء، 700 بوت، وأكثر من 600 خدمة',
    type: 'website',
    locale: 'ar_IQ',
    siteName: 'سَما الكبرى'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className={`${cairo.variable} ${tajawal.variable} ${messiri.variable} ${readex.variable}`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          {children}
          <Toaster position="top-center" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
