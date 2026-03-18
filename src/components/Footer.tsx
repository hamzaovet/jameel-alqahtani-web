'use client';

import { useTranslations } from 'next-intl';
import { Youtube, Instagram, Twitter, Mail } from 'lucide-react';
import { Link } from '@/i18n/routing';
import { motion } from 'framer-motion';

export default function Footer() {
  const t = useTranslations('Footer');

  const socials = [
    { icon: Youtube, href: 'https://www.youtube.com/@jamil.alqahtani-8' },
    { icon: Instagram, href: 'https://www.instagram.com/emad.elamir' },
    { icon: Instagram, href: 'https://www.instagram.com/jamilalqahtani2014' },
  ];

  return (
    <footer className="bg-black border-t border-white/5 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-2">
            <Link href="/" className="text-3xl font-bold tracking-tighter mb-6 block">
              JAMEEL ALQAHTANI
            </Link>
            <p className="text-gray-500 max-w-md leading-relaxed">
               &quot;The theater is an addiction that flows in the veins of those who seek the truth of human emotion.&quot;
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.2em] mb-6">{t('follow')}</h4>
            <div className="flex gap-4">
              {socials.map((social, i) => {
                const Icon = social.icon;
                return (
                  <a
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.2em] mb-6">Contact</h4>
            <a href="mailto:contact@jameelalqahtani.com" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2">
              <Mail className="w-4 h-4" />
              Email Me
            </a>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/5 opacity-50 text-[10px] uppercase tracking-[0.2em] mb-10">
          <p>© 2026 Dr. Jameel Alqahtani. {t('rights')}</p>
          <div className="flex gap-8 mt-4 md:mt-0">
             <span>Cinematic Experience By Integraty</span>
          </div>
        </div>

        {/* Developer Signature */}
        <div className="flex justify-center mt-4">
          <motion.div
            whileHover={{ 
              scale: 1.05, 
              color: "#fff",
              textShadow: "0 0 20px rgba(255,255,255,0.8)",
              backgroundImage: "linear-gradient(to right, #ffffff, #d4af37, #ffffff)",
              backgroundClip: "text",
            }}
            transition={{ duration: 0.4 }}
            className="glass px-8 py-3 rounded-full border border-white/10 text-xs font-bold tracking-[0.3em] cursor-pointer group"
          >
            Developed by <span className="group-hover:text-gold transition-colors">Hamza Abbas | 01551190990</span>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
