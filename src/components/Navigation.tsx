'use client';

import { useTranslations } from 'next-intl';
import { Link, usePathname, useRouter, routing } from '@/i18n/routing';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Navigation({ locale }: { locale: string }) {
  const t = useTranslations('Nav');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: t('home'), href: '/' },
    { name: t('about'), href: '#about' },
    { name: t('works'), href: '#works' },
    { name: t('awards'), href: '#awards' },
    { name: t('vision'), href: '#vision' },
  ];

  const otherLocale = locale === 'ar' ? 'en' : 'ar';

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b',
        isScrolled
          ? 'bg-black/80 backdrop-blur-xl border-white/10 py-4 shadow-2xl'
          : 'bg-transparent border-transparent py-6'
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link 
          href="/" 
          className="text-2xl font-bold tracking-tighter hover:text-white/80 transition-colors bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent"
        >
          {locale === 'ar' ? 'جميل القحطاني' : 'J. ALQAHTANI'}
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          <ul className="flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className="text-sm font-medium text-gray-400 hover:text-white transition-colors relative group"
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all group-hover:w-full" />
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href={pathname}
            locale={otherLocale}
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 hover:bg-white hover:text-black transition-all duration-300 group"
          >
            <Globe className="w-4 h-4 group-hover:rotate-12 transition-transform" />
            <span className="text-xs font-bold uppercase tracking-widest leading-none">
              {otherLocale === 'ar' ? 'العربية' : 'English'}
            </span>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-black/95 backdrop-blur-2xl border-b border-white/10 p-6 md:hidden"
          >
            <ul className="flex flex-col gap-6">
              {navItems.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-lg font-medium text-gray-200 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={pathname}
                  locale={otherLocale}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2 text-gold font-bold uppercase transition-colors"
                >
                  <Globe className="w-5 h-5" />
                  {otherLocale === 'ar' ? 'العربية' : 'English'}
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
