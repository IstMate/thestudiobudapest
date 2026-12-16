import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useTranslation } from 'react-i18next';

// Bilingual copy kept inside the component so the banner matches the site language.
const COPY = {
  hu: {
    banner: 'Ez a weboldal a működéséhez szükséges sütiket használ, valamint — a hozzájárulásoddal — a látogatottság elemzéséhez.',
    more: 'További információ',
    reject: 'Csak a szükségesek',
    accept: 'Elfogadom',
    title: 'Sütik (Cookie) Szabályzat',
    intro: 'Weboldalunk sütiket használ az alapvető funkciók biztosításához, és — kizárólag a hozzájárulásoddal — a látogatói viselkedés elemzéséhez.',
    essentialTitle: 'Alapvető sütik',
    essential: 'Az oldal működéséhez feltétlenül szükségesek (pl. a nyelvi beállítás és a sütikről szóló döntésed megjegyzése). Ezek hozzájárulás nélkül is aktívak.',
    analyticsTitle: 'Analitikai sütik',
    analytics: 'Segítenek megérteni, hogyan használják a látogatók az oldalt. Ezek csak akkor aktiválódnak, ha az „Elfogadom” gombra kattintasz.',
    dataTitle: 'Foglalási adatok',
    data: 'Órafoglaláskor a megadott neved, e-mail-címed és telefonszámod biztonságos adatbázisban (Supabase) tároljuk, kizárólag a foglalás kezelése céljából. Adataid törlését vagy módosítását bármikor kérheted az alábbi e-mail-címen.',
    revoke: 'Döntésedet bármikor módosíthatod az oldal alján található „Sütibeállítások” linkkel.',
    contactLabel: 'Kapcsolat adatvédelmi kérdésekben:',
  },
  en: {
    banner: 'This website uses cookies needed to run the site and — with your consent — to analyse traffic.',
    more: 'Learn more',
    reject: 'Essential only',
    accept: 'Accept',
    title: 'Cookie Policy',
    intro: 'Our website uses cookies to provide core functionality and, only with your consent, to analyse visitor behaviour.',
    essentialTitle: 'Essential cookies',
    essential: 'Strictly necessary for the site to work (e.g. remembering your language and your cookie choice). These are always active.',
    analyticsTitle: 'Analytics cookies',
    analytics: 'Help us understand how visitors use the site. These are only activated if you click “Accept”.',
    dataTitle: 'Booking data',
    data: 'When you book a class, the name, email and phone number you provide are stored in a secure database (Supabase) solely to manage your booking. You can request deletion or correction of your data at any time using the email below.',
    revoke: 'You can change your choice at any time via the “Cookie settings” link at the bottom of the page.',
    contactLabel: 'Privacy contact:',
  },
};

const CONTACT_EMAIL = 'thestudiopilatesandyoga@outlook.com';

const CookieConsent = () => {
  const { i18n } = useTranslation();
  const lang = i18n.language === 'en' ? 'en' : 'hu';
  const c = COPY[lang];

  const [isVisible, setIsVisible] = useState(false);
  const [showPolicy, setShowPolicy] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem('cookiesAccepted')) {
      setIsVisible(true);
    }
    // Allow the footer's "Cookie settings" link to re-open the banner
    // at any time, without a page reload.
    const reopen = () => { setShowPolicy(false); setIsVisible(true); };
    window.addEventListener('open-cookie-settings', reopen);
    return () => window.removeEventListener('open-cookie-settings', reopen);
  }, []);

  const acceptAll = () => {
    localStorage.setItem('cookiesAccepted', 'true');
    setIsVisible(false);
    // If you add analytics later, initialise it here (only runs on accept).
    // e.g. window.gtag?.('consent', 'update', { analytics_storage: 'granted' });
  };

  const rejectAll = () => {
    localStorage.setItem('cookiesAccepted', 'rejected');
    setIsVisible(false);
  };

  return (
    <>
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="fixed bottom-0 left-0 right-0 z-[10000] bg-[#1c2215] border-t border-[#d4af37]/30 p-5 md:p-6"
          >
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5">
              <p className="text-[#f5e8c7]/80 text-sm md:text-base">
                {c.banner}
                <button
                  onClick={() => setShowPolicy(true)}
                  className="underline hover:text-[#d4af37] ml-1"
                >
                  {c.more}
                </button>
              </p>

              <div className="flex gap-3 flex-shrink-0">
                <button
                  onClick={rejectAll}
                  className="px-6 py-3 text-sm border border-[#f5e8c7]/40 text-[#f5e8c7] hover:bg-white/10 rounded-full transition"
                >
                  {c.reject}
                </button>
                <button
                  onClick={acceptAll}
                  className="bg-[#d4af37] hover:bg-[#e8c96b] text-[#1c2215] px-8 py-3 rounded-full font-medium transition"
                >
                  {c.accept}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cookie Policy Modal */}
      <AnimatePresence>
        {showPolicy && (
          <div className="fixed inset-0 bg-black/80 z-[11000] flex items-center justify-center p-4" onClick={() => setShowPolicy(false)}>
            <div className="bg-[#2c3a22] max-w-lg w-full rounded-3xl p-8 relative max-h-[85vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
              <button onClick={() => setShowPolicy(false)} className="absolute top-6 right-6 text-white hover:text-[#d4af37]">
                <X size={28} />
              </button>
              <h2 className="text-3xl font-bold text-[#f5e8c7] mb-6 pr-8">{c.title}</h2>
              <div className="text-[#f5e8c7]/80 space-y-4 text-[15px] leading-relaxed">
                <p>{c.intro}</p>

                <div>
                  <h3 className="text-[#d4af37] font-semibold">{c.essentialTitle}</h3>
                  <p>{c.essential}</p>
                </div>

                <div>
                  <h3 className="text-[#d4af37] font-semibold">{c.analyticsTitle}</h3>
                  <p>{c.analytics}</p>
                </div>

                <div>
                  <h3 className="text-[#d4af37] font-semibold">{c.dataTitle}</h3>
                  <p>{c.data}</p>
                </div>

                <p>{c.revoke}</p>

                <p className="pt-2 border-t border-[#f5e8c7]/10">
                  {c.contactLabel}{' '}
                  <a href={`mailto:${CONTACT_EMAIL}`} className="text-[#d4af37] underline break-all">
                    {CONTACT_EMAIL}
                  </a>
                </p>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default CookieConsent;