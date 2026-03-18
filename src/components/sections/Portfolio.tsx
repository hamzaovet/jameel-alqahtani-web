'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Tv, Film, Radio, Theater as TheaterIcon, X } from 'lucide-react';
import Image from 'next/image';

type Category = 'tv' | 'theater' | 'cinema' | 'radio';

export default function Portfolio() {
  const t = useTranslations('Portfolio');
  const [activeTab, setActiveTab] = useState<Category>('tv');
  const [selectedTrailer, setSelectedTrailer] = useState<string | null>(null);

  const categories: { id: Category; icon: any }[] = [
    { id: 'tv', icon: Tv },
    { id: 'theater', icon: TheaterIcon },
    { id: 'cinema', icon: Film },
    { id: 'radio', icon: Radio },
  ];

  // Improved mapping: Use available trailers across all categories
  const getTrailer = (id: Category, index: number) => {
    // Map trailers dynamically
    const trailers = [
      '/assets/trailer.mp4',
      '/assets/trailer_1.mp4',
      '/assets/trailer_2.mp4',
      '/assets/trailer_3.mp4',
      '/assets/trailer_4.mp4'
    ];
    
    // Assign a trailer based on index if it's TV or Cinema,
    // or provide some variety to Theater as well.
    if (id === 'cinema' || id === 'tv' || id === 'theater') {
      return trailers[index % trailers.length];
    }
    return null;
  };

  const getThumbnail = (index: number) => {
    const images = ['Jameel2.jpg', 'jameel3.jpg', 'jameel4.jpg', 'jameel5.png', 'jameel6.jpg', 'jameel7.png'];
    return `/assets/${images[index % images.length]}`;
  };

  return (
    <section id="works" className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold mb-4">{t('title')}</h2>
            <div className="w-20 h-1 bg-white" />
          </div>

          <div className="flex flex-wrap gap-4">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-full transition-all duration-300 border ${
                    activeTab === cat.id
                      ? 'bg-white text-black border-white'
                      : 'bg-transparent text-gray-500 border-white/10 hover:border-white/40'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-bold uppercase tracking-widest leading-none">
                    {t(`categories.${cat.id}`)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {(t.raw(`works.${activeTab}`) as string[]).map((work, index) => {
              const trailer = getTrailer(activeTab, index);
              return (
                <motion.div
                  key={`${activeTab}-${work}`}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="group relative aspect-video bg-zinc-900 rounded-2xl overflow-hidden glass hover:border-white/20 transition-all cursor-pointer"
                  onClick={() => trailer && setSelectedTrailer(trailer)}
                >
                  <Image
                    src={getThumbnail(index)}
                    alt={work}
                    fill
                    className="object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent p-6 flex flex-col justify-end">
                    <p className="text-lg font-bold text-white group-hover:translate-x-2 transition-transform">
                      {work}
                    </p>
                    {trailer && (
                      <div className="mt-4 flex items-center gap-2 text-gold opacity-0 group-hover:opacity-100 transition-all">
                        <Play className="w-4 h-4 fill-white text-white" />
                        <span className="text-[10px] items-center px-1.5 py-0.5 rounded border border-white/20 text-white uppercase tracking-widest flex leading-none font-bold">Watch Trailer</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedTrailer && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4 md:p-10"
          >
            <button
              onClick={() => setSelectedTrailer(null)}
              className="absolute top-10 right-10 text-white hover:rotate-90 transition-transform p-4 bg-white/5 rounded-full"
            >
              <X className="w-8 h-8" />
            </button>
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="w-full max-w-6xl aspect-video rounded-3xl overflow-hidden shadow-[0_0_100px_rgba(255,255,255,0.1)] border border-white/10"
            >
              <video
                src={selectedTrailer}
                controls
                autoPlay
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
