import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useInView } from '@/hooks/useInView';
import { useTranslation } from 'react-i18next';

const PracticeCarousel = () => {
  const { t } = useTranslation();
  const [ref, isInView] = useInView({ threshold: 0.2 });
  const [currentIndex, setCurrentIndex] = useState(0);

  const practices = [
    {
      title: 'Hatha Yoga',
      image: "/images/hatha.jpeg",
      focus: "center 50%"
    },
    {
      title: 'Hatha - Vinyasa Yoga',
      image: "/images/vinyasa.jpeg",
      focus: "center 50%"
    },
    {
      title: 'Power Yoga & Treats',
      image: "/images/flow.jpeg",
      focus: "center 50%"
    },
    {
      title: 'Mat Pilates',
      image: "/images/pilates.jpeg",
      focus: "center 50%"
    },
    {
      title: 'Stretch & Pilates',
      image: "/images/stretch-pilates.jpeg",
      focus: "center 50%"
    },
    {
      title: 'Stretching',
      image: "/images/stretching.jpeg",
      focus: "center 50%"
    }
  ];

  const nextSlide = () => setCurrentIndex(prev => (prev + 1) % practices.length);
  const prevSlide = () => setCurrentIndex(prev => (prev - 1 + practices.length) % practices.length);

  return (
    <section ref={ref} className="py-20 px-4 bg-[#3f4f2a]">
      <div className="max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#f5e8c7] mb-4">
            {t('Our Practices')}
          </h2>
          <p className="text-xl text-[#f5e8c7]/80">
            {t('Explore different styles to find what resonates with you')}
          </p>
        </motion.div>

        <div className="relative max-w-md mx-auto">
          <div className="overflow-hidden rounded-3xl shadow-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
                className="relative aspect-[3/4]"
              >
                <img
                  src={practices[currentIndex].image}
                  alt={practices[currentIndex].title}
                  className="w-full h-full object-cover"
                  style={{ objectPosition: practices[currentIndex].focus }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent"></div>

                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-white">
                  <motion.h3
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-3xl md:text-4xl font-bold mb-2 text-[#f5e8c7]"
                  >
                    {practices[currentIndex].title}
                  </motion.h3>
                  {practices[currentIndex].description && (
                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="text-lg md:text-xl text-[#f5e8c7]/90 max-w-2xl"
                    >
                      {practices[currentIndex].description}
                    </motion.p>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <Button
            onClick={prevSlide}
            variant="outline"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/90 hover:bg-white shadow-lg z-10 text-[#1c2215] hover:text-[#c8aa67] transition-colors duration-300"
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>

          <Button
            onClick={nextSlide}
            variant="outline"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/90 hover:bg-white shadow-lg z-10 text-[#1c2215] hover:text-[#c8aa67] transition-colors duration-300"
          >
            <ChevronRight className="w-6 h-6" />
          </Button>

          <div className="flex justify-center gap-2 mt-6">
            {practices.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-[#c8aa67] w-8'
                    : 'bg-[#f5e8c7]/30 hover:bg-[#f5e8c7]/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PracticeCarousel;