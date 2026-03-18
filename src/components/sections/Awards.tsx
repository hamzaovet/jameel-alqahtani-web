'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Award, Star, Medal, Crown, Shield } from 'lucide-react';

export default function Awards() {
  const t = useTranslations('Awards');

  const icons = [Award, Medal, Star, Shield, Crown, Award];

  return (
    <section id="awards" className="py-24 bg-zinc-950 relative overflow-hidden">
      {/* Aurora Effect */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 blur-[120px] rounded-full -mr-64 -mt-64" />
      
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            {t('title')}
          </motion.h2>
          <div className="w-24 h-1 bg-white mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(t.raw('list') as string[]).map((award, index) => {
            const Icon = icons[index % icons.length];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, borderColor: 'rgba(255,255,255,0.3)' }}
                className="glass p-8 rounded-3xl border border-white/5 transition-all duration-500 group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="bg-white/10 w-12 h-12 rounded-2xl flex items-center justify-center mb-6 border border-white/10 group-hover:bg-white group-hover:text-black transition-all">
                  <Icon className="w-6 h-6" />
                </div>
                <p className="text-lg font-medium text-gray-200 leading-relaxed group-hover:text-white transition-colors">
                  {award}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
