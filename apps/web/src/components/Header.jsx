import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Globe, Instagram } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Header = ({ sections }) => {
  const { i18n, t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  const toggleLanguage = () => {
    const newLang = i18n.language === 'hu' ? 'en' : 'hu';
    i18n.changeLanguage(newLang);
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
        isScrolled ? 'bg-[#3f4f2a]/95 shadow-md backdrop-blur-sm' : 'bg-transparent'
      }`}>
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Logo */}
            <div 
              className="flex items-center cursor-pointer"
              onClick={() => scrollToSection('home')}
            >
              <img 
                src="/logo.png" 
                alt="The Studio" 
                className="h-20 w-auto" 
              />
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6">
              {sections.slice(1).map((section) => (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className="text-base font-medium transition-colors duration-300 text-[#f5e8c7] hover:text-white"
                >
                  {t(section.title)}
                </button>
              ))}

              {/* Gallery Link */}
              <button
                onClick={() => scrollToSection('gallery')}
                className="text-base font-medium transition-colors duration-300 text-[#f5e8c7] hover:text-white"
              >
                {t('Gallery')}
              </button>

              {/* Instagram Icon */}
              <a 
                href="https://www.instagram.com/thestudio.budapest/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[#f5e8c7] hover:text-white transition-colors p-2"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>

              {/* Language Switcher */}
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-2 text-[#f5e8c7] hover:text-white transition-colors ml-2 px-4 py-2 rounded-full hover:bg-white/10 border border-white/20"
              >
                <Globe className="w-5 h-5" />
                <span className="text-sm font-medium uppercase tracking-widest">
                  {i18n.language === 'hu' ? 'EN' : 'HU'}
                </span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-3 text-[#f5e8c7] hover:text-white"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] bg-black/90 md:hidden"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.4 }}
              className="absolute right-0 top-0 bottom-0 w-4/5 max-w-xs bg-[#3f4f2a] p-8 flex flex-col"
              onClick={e => e.stopPropagation()}
            >
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-6 right-6 text-[#f5e8c7] hover:text-white"
              >
                <X size={32} />
              </button>

              <div className="mt-16 flex flex-col space-y-8 text-2xl font-medium">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className="text-left text-[#f5e8c7] hover:text-white transition-colors"
                  >
                    {t(section.title)}
                  </button>
                ))}

                {/* Gallery in Mobile Menu */}
                <button
                  onClick={() => scrollToSection('gallery')}
                  className="text-left text-[#f5e8c7] hover:text-white transition-colors"
                >
                  {t('Gallery')}
                </button>

                {/* Instagram in Mobile Menu */}
                <a 
                  href="https://www.instagram.com/thestudio.budapest/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[#f5e8c7] hover:text-white transition-colors mt-2"
                >
                  <Instagram size={24} />
                  Instagram
                </a>
              </div>

              <button
                onClick={toggleLanguage}
                className="mt-auto flex items-center gap-3 text-xl text-[#f5e8c7] hover:text-white pt-8 border-t border-white/10"
              >
                <Globe size={24} />
                {i18n.language === 'hu' ? 'English' : 'Magyar'}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;