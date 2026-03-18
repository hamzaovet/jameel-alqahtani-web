'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';

export default function Vision() {
  const t = useTranslations('Vision');

  return (
    <section id="vision" className="py-32 bg-zinc-950/50 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-sm font-bold tracking-[0.3em] uppercase mb-12 text-white/40"
          >
            {t('title')}
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <span className="absolute -top-10 -left-10 text-9xl font-serif text-white/5 select-none">
              &quot;
            </span>
            <p className="text-3xl md:text-5xl font-bold leading-tight tracking-tight mb-12 bg-gradient-to-r from-white via-white to-gray-500 bg-clip-text text-transparent">
              {t('description')}
            </p>
            <span className="absolute -bottom-10 -right-10 text-9xl font-serif text-white/5 select-none rotate-180">
              &quot;
            </span>
          </motion.div>

          <div className="flex justify-center gap-12 mt-16 opacity-30">
            <div className="w-12 h-12 rounded-full border border-white flex items-center justify-center font-bold text-xs">P</div>
            <div className="w-12 h-12 rounded-full border border-white flex items-center justify-center font-bold text-xs">T</div>
            <div className="w-12 h-12 rounded-full border border-white flex items-center justify-center font-bold text-xs">C</div>
          </div>
        </div>
      </div>
    </section>
  );
}
