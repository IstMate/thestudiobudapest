import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  hu: {
    translation: {
      // Navigation
      "Home": "Főoldal",
      "About": "Rólunk",
      "Practices": "Órák",
      "Book Class": "Foglalás",
      "Prices": "Árak",
      "Location": "Elérhetőség",

      // Hero
      "THE STUDIO": "THE STUDIO",
      "PILATES & YOGA": "PILATES & YOGA",
      "Transform your mind, body, and spirit in a space designed for deep presence and mindful movement.": "Alakítsd át tested, elméd és lelked egy térben, ami a mély jelenlétre és tudatos mozgásra lett tervezve.",
      "Book Your First Class": "Foglald le az első órádat",

      // About
      "About The Studio": "A Stúdióról",
      "Our Instructors": "Oktatóink",
      "Meet Léna": "Ismerd meg Lénát",
      "lena_bio1": "Sziasztok, engem Lénának hívnak, a The Studio megálmodója, amelyet a mozgás szeretete és annak valódi jelentősége hívott életre.",
      "lena_bio2": "A mozgás számomra nem csupán egy szokás, hanem egy életforma — egy eszköz, ami segít közelebb kerülni önmagunk legjobb verziójához, testileg és mentálisan egyaránt. Ezért hoztam létre a Stúdiót: hogy egy olyan teret adjon, ahol mindenki a saját tempójában kapcsolódhat ki, töltekezhet és fejlődhet, egy támogató és összetartó közösség részeként.",
      "lena_bio3": "A The Studio szemléletében találkozik a modern világ és az autentikus értékrend: fontos számomra, hogy a fejlődés, az esztétika és a mai dinamika úgy legyen jelen, hogy közben megmaradjon a természetesség, az időtállóság és az emberi kapcsolódás is.",
      "studio_intro": "Egy hely, ahol lelassíthatsz, feltöltődhetsz, és újra kapcsolódhatsz önmagadhoz. Stúdiónk befogadó teret kínál a tudatos mozgás, az erő és az egyensúly gyakorlásához.",
      "instructors_subtitle": "Ismerd meg instruktorainkat!",

      // Instructor roles (current teachers)
      "Hatha Yoga & Stretching": "Hatha Yoga & Stretching",
      "Founder & Hatha Yoga": "Alapító & Hatha Yoga",
      "Hatha–Vinyasa": "Hatha–Vinyasa",
      "Flow Yoga": "Flow Yoga",
      "Held in English": "Angol nyelvű óra",
      "Held in Hungarian": "Magyar nyelvű óra",

      // Weekdays (used on instructor / teacher cards)
      "Monday": "Hétfő",
      "Tuesday": "Kedd",
      "Wednesday": "Szerda",
      "Thursday": "Csütörtök",
      "Friday": "Péntek",
      "Saturday": "Szombat",
      "Sunday": "Vasárnap",

      // Legacy instructor role keys (kept for safety)
      "Founder & Lead Instructor": "Alapító & Vezető Oktató",
      "Vinyasa Flow, Yin Yoga, Meditation": "Vinyasa Flow, Yin Yoga, Meditáció",
      "Pilates & Strength Coach": "Pilates & Erőnléti Edző",
      "Yin & Restorative Yoga": "Yin & Regeneráló Yoga",

      // Practices
      "Our Practices": "Óratípusok",
      "Explore different styles to find what resonates with you": "Fedezd fel a különböző stílusokat és találd meg, ami rezonál veled",

      // Gallery
      "Gallery.title": "Galéria",
      "Gallery.subtitle": "Pillanatkép a stúdiónkról és az órákról",
      "Gallery": "Galéria",

      // Booking
      "Book Your Class": "Foglalj Órát",
      "Choose from our schedule. Real-time availability and easy booking.": "Válassz a naptárunkból. Valós idejű elérhetőség és egyszerű foglalás.",
      "Monthly Calendar": "Havi Naptár",
      "Our Teachers": "Oktatóink",
      "Book This Class": "Foglalom ezt az órát",
      "Confirm Booking (Pay at Studio)": "Foglalás megerősítése (Fizetés a stúdióban)",
      "spots remaining": "hely szabad",
      "Booking Confirmed!": "Foglalás megerősítve!",
      "Thank you": "Köszönjük",
      "This class is now fully booked.": "Ez az óra időközben megtelt.",
      "Sorry, something went wrong. Please try again.": "Sajnáljuk, hiba történt. Kérjük, próbáld újra.",

      // Location & Footer
      "Visit The Studio": "Látogass el hozzánk",
      "We'd love to welcome you to our peaceful sanctuary": "Szívesen várunk békés szentélyünkben",
      "Address": "Cím",
      "Phone": "Telefon",
      "Email": "Email",
      "Navigate": "Navigáció",
      "Contact": "Kapcsolat",
      "The Studio Pilates & Yoga. Minden jog fenntartva." : "The Studio Pilates & Yoga. Minden jog fenntartva.",

      // Cookie
      "Sütibeállítások" : "Sütibeállítások",

      // utolagos munka
      "weekdays": ["Vas", "Hét", "Kedd", "Sze", "Csü", "Pén", "Szo"],
      "Fully Booked": "Teljesen foglalt",
      "Full Name": "Teljes név",
      "Email Address": "Email cím",
      "Phone Number": "Telefonszám",
      "Strength & Mobility": "Erő, Mobilitás",
      "Deep Relaxation": "Mély Relaxáció",
    }
  },
  en: {
    translation: {
      "Home": "Home",
      "About": "About",
      "Practices": "Practices",
      "Book Class": "Book Class",
      "Prices": "Prices",
      "Location": "Location",
      "THE STUDIO": "THE STUDIO",
      "PILATES & YOGA": "PILATES & YOGA",
      "Transform your mind, body, and spirit in a space designed for deep presence and mindful movement.": "Transform your mind, body, and spirit in a space designed for deep presence and mindful movement.",
      "Book Your First Class": "Book Your First Class",
      "About The Studio": "About The Studio",
      "Our Instructors": "Our Instructors",
      "Meet Léna": "Meet Léna",
      "lena_bio1": "Hi, my name is Léna, and I am the founder of The Studio - a space born from the love of movement and its true significance.",
      "lena_bio2": "For me, movement is not simply a habit, but a way of life - a tool that helps us become the best version of ourselves, both physically and mentally. This is why I created The Studio: to offer a space where everyone can unwind, recharge, and grow at their own pace, while being part of a supportive and connected community.",
      "lena_bio3": "The philosophy of The Studio brings together the modern world and authentic values. It is important to me that growth, aesthetics, and the dynamics of today exist in harmony with naturalness, timelessness, and genuine human connection.",
      "studio_intro": "A place to slow down, recharge, and reconnect with yourself. Our studio offers a welcoming space to cultivate mindful movement, strength, and balance.",
      "instructors_subtitle": "Meet our instructors!",

      // Instructor roles (current teachers)
      "Hatha Yoga & Stretching": "Hatha Yoga & Stretching",
      "Founder & Hatha Yoga": "Founder & Hatha Yoga",
      "Hatha–Vinyasa": "Hatha–Vinyasa",
      "Flow Yoga": "Flow Yoga",
      "Held in English": "Held in English",
      "Held in Hungarian": "Held in Hungarian",

      // Weekdays
      "Monday": "Monday",
      "Tuesday": "Tuesday",
      "Wednesday": "Wednesday",
      "Thursday": "Thursday",
      "Friday": "Friday",
      "Saturday": "Saturday",
      "Sunday": "Sunday",

      // Legacy instructor role keys
      "Founder & Lead Instructor": "Founder & Lead Instructor",
      "Pilates & Strength Coach": "Pilates & Strength Coach",
      "Yin & Restorative Yoga": "Yin & Restorative Yoga",

      "Our Practices": "Class Types",
      "Explore different styles to find what resonates with you": "Explore different styles to find what resonates with you",
      "Choose from our schedule. Real-time availability and easy booking." :"Choose from our schedule. Real-time availability and easy booking.",
      "Book Your Class": "Book Your Class",
      "Monthly Calendar": "Monthly Calendar",
      "Our Teachers": "Our Teachers",
      "Visit The Studio": "Visit The Studio",
      "The Studio Pilates & Yoga. Minden jog fenntartva." : "The Studio Pilates & Yoga. All rights reserved",
      "We'd love to welcome you to our peaceful sanctuary": "We'd love to welcome you to our peaceful sanctuary",
      "Address": "Address",
      "Phone": "Phone",
      "Email": "Email",
      "Navigate": "Navigate",
      "Contact": "Contact",
      "weekdays": ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],

      "Gallery": "Gallery",
      "Gallery.title": "Gallery",
      "Gallery.subtitle": "A glimpse into our studio and classes",

      "Book This Class": "Book This Class",
      "Confirm Booking (Pay at Studio)": "Confirm Booking (Pay at Studio)",
      "spots remaining": "spots remaining",
      "Booking Confirmed!": "Booking Confirmed!",
      "Thank you": "Thank you",
      "This class is now fully booked.": "This class is now fully booked.",
      "Sorry, something went wrong. Please try again.": "Sorry, something went wrong. Please try again.",
      "Fully Booked": "Fully Booked",
      "Full Name": "Full Name",
      "Email Address": "Email Address",
      "Phone Number": "Phone Number",
      "Vinyasa Flow, Yin Yoga, Meditation": "Vinyasa Flow, Yin Yoga, Meditation",
      "Strength & Mobility": "Strength & Mobility",
      "Deep Relaxation": "Deep Relaxation",
      "Sütibeállítások" : "Cookie settings"
    }
  }
};

// Remember the visitor's language choice across reloads.
const savedLang =
  (typeof window !== 'undefined' && window.localStorage.getItem('lang')) || 'hu';

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: savedLang,
    fallbackLng: "hu",
    interpolation: { escapeValue: false }
  });

i18n.on('languageChanged', (lng) => {
  try {
    window.localStorage.setItem('lang', lng);
  } catch (e) {
    /* ignore (e.g. storage disabled) */
  }
});

export default i18n;