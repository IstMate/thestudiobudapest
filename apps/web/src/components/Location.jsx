import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from '@/hooks/useInView';
import { MapPin, Phone, Mail } from 'lucide-react';
import Map from '@/components/Map';
import { useTranslation } from 'react-i18next';

const Location = () => {
  const { t } = useTranslation();
  const [ref, isInView] = useInView({ threshold: 0.2 });

  const contactInfo = [
    { icon: MapPin, title: t('Address'), content: '1068 Budapest, VI. kerület, Benczúr utca 14.' },
    { icon: Phone, title: t('Phone'), content: '+36 70 675 7370' },
    { icon: Mail, title: t('Email'), content: 'thestudiopilatesandyoga@outlook.com' }
  ];

  return (
    <section ref={ref} className="py-16 px-4 bg-[#3f4f2a]">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#f5e8c7] mb-4">
            {t('Visit The Studio')}
          </h2>
          <p className="text-lg md:text-xl text-[#f5e8c7]/80 max-w-md mx-auto">
            {t("We'd love to welcome you to our peaceful sanctuary")}
          </p>
        </motion.div>

        <div className="flex flex-col md:grid md:grid-cols-2 gap-6 max-w-md mx-auto md:max-w-none">
          
          {/* Contact Cards - Now narrower on mobile */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4"
          >
            {contactInfo.map((info, index) => (
              <div 
                key={index} 
                className="flex gap-4 bg-[#2c3a22] p-5 rounded-3xl border border-[#d4af37]/10"
              >
                <div className="w-10 h-10 bg-[#d4af37]/10 rounded-2xl flex items-center justify-center flex-shrink-0 mt-0.5">
                  <info.icon className="w-5 h-5 text-[#c8aa67]" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-[#f5e8c7] text-base">{info.title}</h3>
                  <p className="text-[#f5e8c7]/80 text-[15px] leading-snug break-words mt-1">
                    {info.content}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Map - Also constrained on mobile */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="h-[280px] md:h-[400px] rounded-3xl overflow-hidden shadow-2xl border border-[#d4af37]/10 w-full max-w-md mx-auto md:max-w-none"
          >
            <Map />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Location;