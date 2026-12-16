import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from '@/hooks/useInView';
import { useTranslation } from 'react-i18next';

// Per-class prices (Ft). Edit here whenever they change.
const priceList = [
  { name: 'Mat Pilates', price: 6000 },
  { name: 'Power Yoga & Treats', price: 5000 },
  { name: 'Stretch & Pilates', price: 5000 },
  { name: 'Hatha Yoga', price: 5000 },
  { name: 'Hatha - Vinyasa Yoga', price: 5000 },
  { name: 'Face & Flow', price: 4500 },
  { name: 'Stretching', price: 5000 },
];

const formatFt = (n) => new Intl.NumberFormat('hu-HU').format(n) + ' Ft';

const Prices = () => {
  const { i18n } = useTranslation();
  const [ref, isInView] = useInView({ threshold: 0.2 });
  const en = i18n.language === 'en';

  const scrollToBooking = () => {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section ref={ref} className="py-20 px-4 bg-[#2c3a22]">
      <div className="max-w-3xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#f5e8c7] mb-4">
            {en ? 'Our Prices' : 'Áraink'}
          </h2>
          <p className="text-lg text-[#f5e8c7]/80">
            {en
              ? 'Prices are per class.'
              : 'Az árak egy alkalomra vonatkoznak.'}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="bg-[#3f4f2a] rounded-3xl p-6 md:p-10 border border-[#d4af37]/10"
        >
          <ul className="divide-y divide-[#f5e8c7]/10">
            {priceList.map((item, i) => (
              <li key={i} className="flex items-center justify-between gap-4 py-4">
                <span className="text-[#f5e8c7] text-lg">{item.name}</span>
                <span className="text-[#d4af37] font-semibold text-lg whitespace-nowrap">
                  {formatFt(item.price)}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Payment */}
        <div className="mt-6 bg-[#3f4f2a]/60 border border-[#d4af37]/20 rounded-2xl p-6 text-[#f5e8c7]/80 text-sm leading-relaxed">
          <span className="text-[#d4af37] font-semibold block mb-1">
            {en ? 'Payment' : 'Fizetés'}
          </span>
          {en
            ? 'You can pay on-site, directly to the instructor, in cash or by bank transfer.'
            : 'A helyszínen, az oktatónál lehet fizetni készpénzzel vagy banki utalással.'}
        </div>

        {/* Cancellation policy */}
        <div className="mt-6 bg-[#3f4f2a]/60 border border-[#d4af37]/20 rounded-2xl p-6 text-[#f5e8c7]/80 text-sm leading-relaxed">
          <span className="text-[#d4af37] font-semibold block mb-1">
            {en ? 'Cancellation policy' : 'Lemondási feltételek'}
          </span>
          {en
            ? 'Cancellations made within 24 hours are charged the full class fee. Cancellations made more than 24 hours in advance are free of charge.'
            : 'A 24 órán belüli lemondás esetén az óra teljes díját felszámítjuk. A 24 óránál korábban leadott lemondás díjmentes.'}
        </div>

        <div className="text-center mt-8">
          <button
            onClick={scrollToBooking}
            className="bg-[#d4af37] hover:bg-[#e8c96b] text-[#1c2215] px-10 py-4 rounded-full font-semibold text-lg transition-colors"
          >
            {en ? 'Book a class' : 'Foglalj órát'}
          </button>
        </div>
      </div>
    </section>
  );
};

export default Prices;