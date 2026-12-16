import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '@/hooks/useInView';
import { X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { INSTRUCTORS, resolveRole } from '@/lib/instructors';

const About = () => {
  const { t, i18n } = useTranslation();
  const en = i18n.language === 'en';
  const [ref, isInView] = useInView({ threshold: 0.2 });
  const [selectedInstructor, setSelectedInstructor] = useState(null);

  // Roster comes from the shared file — edit src/lib/instructors.js, not here.
  const instructors = INSTRUCTORS.map((inst) => ({
    ...inst,
    role: resolveRole(inst.role, en),
  }));

  return (
    <section ref={ref} className="py-20 px-4 bg-[#3f4f2a]">
      <div className="max-w-6xl mx-auto">

        {/* Studio Intro */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#f5e8c7] mb-4">
            {t('About The Studio')}
          </h2>
          <p className="text-xl text-[#f5e8c7]/80 max-w-3xl mx-auto leading-relaxed">
            {t('studio_intro')}
          </p>
        </motion.div>

        {/* Studio Image — add /studio_about.jpeg via the Hostinger file manager */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <img
            src="/gallery/studio_about.jpeg"
            alt={t('About The Studio')}
            className="w-full max-w-4xl mx-auto rounded-3xl shadow-2xl aspect-[16/9] object-cover"
          />
        </motion.div>

        {/* Founder's Personal Intro */}
        <div className="mb-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="order-2 md:order-1"
            >
              <img
                src="/lena_about.jpeg"
                alt="Léna"
                className="rounded-3xl shadow-2xl w-full"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-[#f5e8c7] order-1 md:order-2"
            >
              <h3 className="text-4xl font-bold mb-6">{t('Meet Léna')}</h3>
              <p className="text-lg leading-relaxed text-[#f5e8c7]/80">
                {t('lena_bio1')}
              </p>
              <p className="text-lg leading-relaxed text-[#f5e8c7]/80 mt-4">
                {t('lena_bio2')}
              </p>
              <p className="text-lg leading-relaxed text-[#f5e8c7]/80 mt-4">
                {t('lena_bio3')}
              </p>
            </motion.div>
          </div>
        </div>

        {/* Instructors Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#f5e8c7] mb-4">
            {t('Our Instructors')}
          </h2>
          <p className="text-xl text-[#f5e8c7]/70">
            {t('instructors_subtitle')}
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4">
          {instructors.map((instructor, index) => (
            <motion.button
              key={index}
              type="button"
              onClick={() => setSelectedInstructor(instructor)}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="w-[calc(50%-0.5rem)] sm:w-44 lg:w-48 bg-[#2c3a22] rounded-3xl p-5 flex flex-col items-center text-center border border-transparent hover:border-[#d4af37]/60 hover:-translate-y-1 transition-all cursor-pointer"
            >
              <img
                src={instructor.image}
                alt={instructor.name}
                className="w-24 h-24 rounded-full object-cover mb-4"
                style={{ objectPosition: instructor.imgFocus || 'center' }}
              />

              <h3 className="text-lg font-bold text-[#f5e8c7]">
                {instructor.name}
                {instructor.lang === 'hu' && (
                  <span className="ml-1.5 text-sm align-middle" title={t('Held in Hungarian')}>🇭🇺</span>
                )}
                {instructor.lang === 'en' && (
                  <span className="ml-1.5 text-sm align-middle" title={t('Held in English')}>🇬🇧</span>
                )}
              </h3>
              <p className="text-[#c8aa67] text-sm mt-1">{instructor.role}</p>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Instructor Detail Modal */}
      {selectedInstructor && (
        <div
          className="fixed inset-0 bg-black/80 z-[10000] flex items-center justify-center p-4"
          onClick={() => setSelectedInstructor(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
            className="bg-[#2c3a22] rounded-3xl max-w-md w-full p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedInstructor(null)}
              className="absolute top-6 right-6 text-[#f5e8c7] hover:text-white"
              aria-label="Close"
            >
              <X size={28} />
            </button>

            <img
              src={selectedInstructor.image}
              alt={selectedInstructor.name}
              className="w-28 h-28 rounded-full object-cover mx-auto mb-5"
              style={{ objectPosition: selectedInstructor.imgFocus || 'center' }}
            />

            <h3 className="text-3xl font-bold text-[#f5e8c7] text-center">
              {selectedInstructor.name}
              {selectedInstructor.lang === 'hu' && (
                <span className="ml-2 text-lg align-middle" title={t('Held in Hungarian')}>🇭🇺</span>
              )}
              {selectedInstructor.lang === 'en' && (
                <span className="ml-2 text-lg align-middle" title={t('Held in English')}>🇬🇧</span>
              )}
            </h3>
            <p className="text-[#c8aa67] text-center mt-1 mb-6">{selectedInstructor.role}</p>

            {selectedInstructor.classes.length > 0 ? (
              <ul className="space-y-3">
                {selectedInstructor.classes.map((cls, i) => (
                  <li key={i} className="border-t border-[#f5e8c7]/10 pt-3">
                    <div className="text-[#f5e8c7] font-medium">{t(cls.day)}</div>
                    <div className="text-[#f5e8c7]/70 text-sm">{cls.type} · {cls.time}</div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-center text-[#f5e8c7]/60 border-t border-[#f5e8c7]/10 pt-4">
                {en ? 'New classes coming soon' : 'Új időpontok hamarosan'}
              </p>
            )}
          </motion.div>
        </div>
      )}
    </section>
  );
};

export default About;