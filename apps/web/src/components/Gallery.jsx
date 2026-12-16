import React, { useState, useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Gallery = () => {
  const { t } = useTranslation();
  const [selectedIndex, setSelectedIndex] = useState(null);
  const touchStartX = useRef(null);

  // ← Just filenames here (recommended)
  const images = [
    'yoga1.jpeg',
    'yoga2.jpeg',
    'yoga3.jpeg',
    'yoga4.jpeg',
    'yoga5.jpeg',
    'yoga6.jpeg',
    'yoga7.jpeg',
    'yoga8.jpeg',
    // Add more filenames when you upload new photos
  ];

  const isOpen = selectedIndex !== null;

  const close = () => setSelectedIndex(null);
  const showPrev = (e) => {
    e?.stopPropagation();
    setSelectedIndex((i) => (i - 1 + images.length) % images.length);
  };
  const showNext = (e) => {
    e?.stopPropagation();
    setSelectedIndex((i) => (i + 1) % images.length);
  };

  // Keyboard: Esc to close, arrows to navigate
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  // Swipe on touch devices
  const onTouchStart = (e) => { touchStartX.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (dx > 50) showPrev();
    else if (dx < -50) showNext();
    touchStartX.current = null;
  };

  return (
    <section className="py-20 px-4 bg-[#3f4f2a]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-[#f5e8c7] mb-4">
            {t('Gallery.title')}
          </h2>
          <p className="text-xl text-[#f5e8c7]/80">
            {t('Gallery.subtitle')}
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((img, index) => (
            <div
              key={index}
              onClick={() => setSelectedIndex(index)}
              className="aspect-[4/3] overflow-hidden rounded-2xl cursor-pointer group"
            >
              <img
                src={`/gallery/${img}`}
                alt={`Gallery ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/90 z-[9999] flex items-center justify-center p-4"
          onClick={close}
        >
          {/* Close */}
          <button
            onClick={close}
            className="absolute top-6 right-6 text-white hover:text-[#d4af37] transition-colors z-10"
            aria-label="Close"
          >
            <X size={36} />
          </button>

          {/* Previous */}
          <button
            onClick={showPrev}
            className="absolute left-3 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/90 hover:bg-white text-[#1c2215] flex items-center justify-center shadow-lg z-10"
            aria-label="Previous"
          >
            <ChevronLeft size={28} />
          </button>

          {/* Next */}
          <button
            onClick={showNext}
            className="absolute right-3 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/90 hover:bg-white text-[#1c2215] flex items-center justify-center shadow-lg z-10"
            aria-label="Next"
          >
            <ChevronRight size={28} />
          </button>

          <div
            className="relative max-w-5xl w-full"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <img
              src={`/gallery/${images[selectedIndex]}`}
              alt={`Gallery ${selectedIndex + 1}`}
              className="w-full max-h-[85vh] object-contain rounded-2xl select-none"
            />
            {/* Counter */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 text-white text-sm px-3 py-1 rounded-full">
              {selectedIndex + 1} / {images.length}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;