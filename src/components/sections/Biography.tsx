'use client';

import { useTranslations } from 'next-intl';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

export default function Biography() {
  const t = useTranslations('About');
  const sectionRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [100, 0, 0, -100]);

  return (
    <section 
      id="about" 
      ref={sectionRef}
      className="relative min-h-screen py-24 flex items-center overflow-hidden"
    >
      {/* Background Decorative - Jameel Image */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-[80%] opacity-20 filter grayscale hover:grayscale-0 transition-all duration-1000 hidden lg:block">
        <Image 
          src="/assets/Jameel1.jpg" 
          alt="Jameel Alqahtani" 
          fill 
          className="object-contain object-right"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div style={{ opacity, y }} className="max-w-3xl">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            className="h-1 bg-white mb-8"
          />
          <h2 className="text-4xl md:text-6xl font-bold mb-12 tracking-tight">
            {t('title')}
          </h2>

          <div className="grid gap-8">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="glass p-10 rounded-3xl relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <p className="text-lg md:text-xl text-gray-300 leading-relaxed font-light">
                {t('content')}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.div 
                whileHover={{ y: -5 }}
                className="glass p-8 rounded-2xl border-white/5"
              >
                <div className="text-4xl font-bold mb-2">1958</div>
                <div className="text-gray-500 uppercase tracking-widest text-xs">Origin</div>
              </motion.div>
              <motion.div 
                whileHover={{ y: -5 }}
                className="glass p-8 rounded-2xl border-white/5"
              >
                <div className="text-4xl font-bold mb-2">2022</div>
                <div className="text-gray-500 uppercase tracking-widest text-xs">AWU Membership</div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
