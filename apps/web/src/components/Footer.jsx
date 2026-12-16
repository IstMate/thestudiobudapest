import React from 'react';
import { useTranslation } from 'react-i18next';
import { Instagram } from 'lucide-react';

const Footer = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1c2215] text-[#f5e8c7] py-12 border-t border-[#d4af37]/10">
      <div className="max-w-7xl mx-auto px-4 text-center">

        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img
            src="/logo.png"
            alt="The Studio"
            className="h-16 w-auto opacity-90"
          />
        </div>

        {/* Copyright */}
        <p className="text-[#f5e8c7]/60 text-sm mb-4">
          © {currentYear} {t('The Studio Pilates & Yoga. Minden jog fenntartva.')}
        </p>

        {/* Social Icons */}
        <div className="flex justify-center mb-6">
          <a
            href="https://www.instagram.com/thestudio.budapest/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#f5e8c7] hover:text-[#d4af37] transition-colors"
            aria-label="Instagram"
          >
            <Instagram size={22} />
          </a>
        </div>

        {/* Cookie Settings — re-opens the consent banner without a page reload */}
        <button
          onClick={() => window.dispatchEvent(new Event('open-cookie-settings'))}
          className="text-[#f5e8c7]/50 hover:text-[#d4af37] text-xs underline"
        >
          {t('Sütibeállítások')}
        </button>
      </div>
    </footer>
  );
};

export default Footer;