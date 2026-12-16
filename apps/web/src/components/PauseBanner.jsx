import React from 'react';
import { useTranslation } from 'react-i18next';

// ============================================================
//  Site pause / announcement banner.
//
//  TO SHOW the banner:  set SHOW_BANNER = true
//  TO HIDE it (reopen): set SHOW_BANNER = false
//
//  Edit the message text below if the wording/date changes.
// ============================================================
const SHOW_BANNER = true;

const MESSAGE = {
  hu: 'Óráink átmenetileg szünetelnek átköltözés miatt. Hamarosan visszatérünk! 🌿',
  en: 'Our classes are temporarily paused due to our move. We\'ll be back soon! 🌿',
};

const PauseBanner = () => {
  const { i18n } = useTranslation();
  if (!SHOW_BANNER) return null;

  const text = i18n.language === 'en' ? MESSAGE.en : MESSAGE.hu;

  return (
    <div className="fixed top-20 left-0 right-0 z-[90] bg-[#d4af37] text-[#1c2215] px-4 py-3 text-center text-sm md:text-base font-semibold shadow-md">
      {text}
    </div>
  );
};

export default PauseBanner;