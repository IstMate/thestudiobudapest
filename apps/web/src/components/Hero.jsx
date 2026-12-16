import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';

const Hero = () => {
  const { t } = useTranslation();

  const handleBookClass = () => {
    const element = document.getElementById('booking');
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">

      {/* VIDEO BACKGROUND */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/hero_poster.jpg"
          className="w-full h-full object-cover"
        >
          <source src="/hero_video1.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#1c2215]/90"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-6xl md:text-7xl font-bold text-[#f5e8c7] mb-6 tracking-tighter"
        >
          THE STUDIO
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-2xl md:text-3xl text-[#f5e8c7]/90 mb-3 font-light tracking-wide"
        >
          PILATES & YOGA
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-xl md:text-2xl text-[#f5e8c7]/80 max-w-2xl mx-auto mb-10"
        >
          {t('Transform your mind, body, and spirit in a space designed for deep presence and mindful movement.')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <Button
            onClick={handleBookClass}
            size="lg"
            className="bg-[#c8aa67] hover:bg-[#e8c96b] text-[#1c2215] px-12 py-7 text-lg rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 font-semibold"
          >
            {t('Book Your First Class')}
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;