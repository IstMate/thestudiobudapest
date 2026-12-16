import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from '@/hooks/useInView';
import Calendar from '@/components/Calendar';
import { useTranslation } from 'react-i18next';

const Booking = () => {
  const { t } = useTranslation();
  const [ref, isInView] = useInView({ threshold: 0.2 });

  return (
    <section ref={ref} id="booking" className="py-20 px-4 bg-[#2c3a22]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#f5e8c7] mb-6">
            {t('Book Your Class')}
          </h2>
          <p className="text-xl text-[#f5e8c7]/80 max-w-2xl mx-auto">
            {t('Choose from our schedule. Real-time availability and easy booking.')}
          </p>
        </motion.div>

        {/* Calendar Component */}
        <Calendar />

      </div>
    </section>
  );
};

export default Booking;