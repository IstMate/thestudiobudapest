import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import PracticeCarousel from '@/components/PracticeCarousel';
import Gallery from '@/components/Gallery';
import Booking from '@/components/Booking';
import Prices from '@/components/Prices';
import Location from '@/components/Location';
import Footer from '@/components/Footer';
import CookieConsent from '@/components/CookieConsent';
import PauseBanner from '@/components/PauseBanner';
import Admin from '@/components/Admin';

function App() {
  const sections = [
    { id: 'home', title: 'Home' },
    { id: 'about', title: 'About' },
    { id: 'practices', title: 'Practices' },
    { id: 'prices', title: 'Prices' },
    { id: 'booking', title: 'Book Class' },
    { id: 'location', title: 'Location' },
  ];

  return (
    <>
      <Helmet>
        <title>The Studio Budapest - Pilates & Yoga</title>
        <meta name="description" content="Pilates és Yoga órák Budapest VI. kerületében. Professzionális oktatók, nyugodt környezet, valódi átalakulás." />

        {/* Open Graph / Social Media */}
        <meta property="og:title" content="The Studio Budapest - Pilates & Yoga" />
        <meta property="og:description" content="Kis létszámú Pilates & Yoga órák Budapesten. Benczúr utca 14., VI. kerület." />
        <meta property="og:image" content="https://thestudiobudapest.com/og-image.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:url" content="https://thestudiobudapest.com" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="hu_HU" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="The Studio Budapest - Pilates & Yoga" />
        <meta name="twitter:description" content="Pilates és Yoga órák Budapesten" />

        {/* Schema.org structured data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ExerciseGym",
            "name": "The Studio Pilates & Yoga",
            "description": "Kis létszámú Pilates és Yoga órák Budapest VI. kerületében.",
            "url": "https://thestudiobudapest.com",
            "telephone": "+36 70 675 7370",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Benczúr utca 14",
              "addressLocality": "Budapest",
              "addressRegion": "VI. kerület",
              "postalCode": "1068",
              "addressCountry": "HU"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": 47.51007,
              "longitude": 19.07264
            },
            "image": "https://thestudiobudapest.com/og-image.jpg"
          })}
        </script>
      </Helmet>

      <Routes>
        <Route path="/" element={
          <div className="min-h-screen bg-[#1c2215]">
            <Header sections={sections} />
            <PauseBanner />
            <main>
              <div id="home"><Hero /></div>
              <div id="about"><About /></div>
              <div id="practices"><PracticeCarousel /></div>
              <div id="gallery"><Gallery /></div>
              <div id="prices"><Prices /></div>
              <div id="booking"><Booking /></div>
              <div id="location"><Location /></div>
            </main>
            <Footer />
            <CookieConsent />
          </div>
        } />

        <Route path="/admin" element={<Admin />} />
      </Routes>
    </>
  );
}

export default App;