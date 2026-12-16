import React, { useState, useEffect } from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, addDays, isToday } from 'date-fns';
import { hu, enUS } from 'date-fns/locale';
import { createClient } from '@supabase/supabase-js';
import { CheckCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { getDay } from 'date-fns';
import PhoneInput, { isValidPhoneNumber } from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import { INSTRUCTORS, getInstructorColor, resolveRole, getInstructorLang } from '@/lib/instructors';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseAnonKey);

const Calendar = () => {
  const { t, i18n } = useTranslation();
  const dateLocale = i18n.language === 'en' ? enUS : hu;
  const en = i18n.language === 'en';
  const weekdayLabels = i18n.language === 'en'
    ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    : ['Hét', 'Kedd', 'Sze', 'Csü', 'Pén', 'Szo', 'Vas'];
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedClass, setSelectedClass] = useState(null);
  const [viewMode, setViewMode] = useState('calendar');
  const [classes, setClasses] = useState([]);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [successData, setSuccessData] = useState(null);
  const [formErrors, setFormErrors] = useState({});
  const [phoneValue, setPhoneValue] = useState('');

  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    const { data } = await supabase.from('classes').select('*').order('date', { ascending: true });
    setClasses(data || []);
  };

  const getClassesForDate = (date) => {
    return classes.filter(c => isSameDay(new Date(c.date), date));
  };

  const selectedClasses = getClassesForDate(selectedDate);

  // Roster comes from the shared file — edit src/lib/instructors.js, not here.
  const teachers = INSTRUCTORS.map((inst) => ({
    ...inst,
    role: resolveRole(inst.role, en),
  }));

  const handleBooking = async (e)=> {
    e.preventDefault();
    if (!selectedClass) return;

    const formData = new FormData(e.target);
    const name = formData.get('name')?.trim();
    const email = formData.get('email')?.trim();
    const phone = phoneValue; // controlled by the PhoneInput component

    // --- Validate before doing anything ---
    const lang = i18n.language === 'en' ? 'en' : 'hu';
    const MSG = {
      hu: {
        name: 'Kérjük, add meg a neved.',
        email: 'Kérjük, adj meg egy érvényes e-mail-címet.',
        phone: 'Kérjük, adj meg egy érvényes telefonszámot.',
      },
      en: {
        name: 'Please enter your name.',
        email: 'Please enter a valid email address.',
        phone: 'Please enter a valid phone number.',
      },
    };

    const errors = {};
    if (!name || name.length < 2) errors.name = MSG[lang].name;

    // Simple, permissive email shape check: something@something.tld
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email || '');
    if (!emailOk) errors.email = MSG[lang].email;

    // Real per-country phone validation (e.g. a HU number must be a valid HU number).
    if (!phone || !isValidPhoneNumber(phone)) errors.phone = MSG[lang].phone;

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }
    setFormErrors({});

    try {
      // One atomic call: checks availability, inserts the booking, and
      // decrements the free spot — all server-side, so two people can't
      // grab the last spot at once. See supabase_security.sql.
      const { data, error } = await supabase.rpc('book_class', {
        p_class_id: selectedClass.id,
        p_name: name,
        p_email: email,
        p_phone: phone,
      });

      if (error) throw error;

      if (!data?.success) {
        if (data?.error === 'full') {
          alert(t('This class is now fully booked.'));
        } else {
          alert(t('Sorry, something went wrong. Please try again.'));
        }
        fetchClasses();
        return;
      }

      setSuccessData({ ...selectedClass, customerName: name });
      setBookingSuccess(true);

      // Fire off the confirmation email. Deliberately NOT awaited-into-the-UI:
      // if the email fails, the booking is still valid and the user still sees success.
      supabase.functions
        .invoke('send-booking-email', {
          body: {
            email,
            name,
            type: selectedClass.type,
            date: selectedClass.date,
            time: selectedClass.time,
            instructor: selectedClass.instructor,
            lang: i18n.language === 'en' ? 'en' : 'hu',
          },
        })
        .catch((err) => console.error('Confirmation email failed:', err));

      setTimeout(() => {
        setSelectedClass(null);
        setBookingSuccess(false);
        fetchClasses();
      }, 4500);
    } catch (err) {
      console.error(err);
      alert(t('Sorry, something went wrong. Please try again.'));
    }
  };

  const openBooking = (cls) => { setFormErrors({}); setPhoneValue(''); setSelectedClass(cls); };
  const closeBooking = () => { setFormErrors({}); setPhoneValue(''); setSelectedClass(null); };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Toggle Buttons */}
      <div className="flex justify-center mb-10 gap-4">
        <button 
          onClick={() => setViewMode('calendar')} 
          className={`px-8 py-3 rounded-full font-medium transition-all ${viewMode === 'calendar' ? 'bg-[#d4af37] text-[#1c2215]' : 'bg-[#2c3a22] text-[#f5e8c7] hover:bg-[#3f4f2a]'}`}
        >
          {t('Monthly Calendar')}
        </button>
        <button 
          onClick={() => setViewMode('instructors')} 
          className={`px-8 py-3 rounded-full font-medium transition-all ${viewMode === 'instructors' ? 'bg-[#d4af37] text-[#1c2215]' : 'bg-[#2c3a22] text-[#f5e8c7] hover:bg-[#3f4f2a]'}`}
        >
          {t('Our Teachers')}
        </button>
      </div>

      {/* Calendar View */}
      {viewMode === 'calendar' && (
        <>
          {/* Weekday Headers + Calendar Grid */}
          <div className="bg-[#2c3a22] rounded-3xl p-4 md:p-8 mb-12">

            {/* Month Navigation */}
            <div className="flex justify-between items-center mb-8 text-[#f5e8c7]">
              <button onClick={() => setCurrentDate(prev => addDays(prev, -30))} className="text-3xl hover:text-white">←</button>
              <h3 className="text-3xl font-semibold">
                {format(currentDate, 'MMMM yyyy', { locale: dateLocale })}
              </h3>
              <button onClick={() => setCurrentDate(prev => addDays(prev, 30))} className="text-3xl hover:text-white">→</button>
            </div>

            {/* Weekday Headers (Monday first) */}
            <div className="grid grid-cols-7 gap-1.5 md:gap-2 text-center text-[#f5e8c7]/70 mb-3 font-medium">
              {weekdayLabels.map((day, index) => (
                <div key={index}>{day}</div>
              ))}
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-1.5 md:gap-2">
              {/* Empty cells to align Monday as first day */}
              {Array.from({ length: (getDay(startOfMonth(currentDate)) + 6) % 7 }).map((_, index) => (
                <div key={`empty-${index}`} className="min-h-[70px] md:min-h-[95px]"></div>
              ))}

              {/* Actual days */}
              {eachDayOfInterval({ start: startOfMonth(currentDate), end: endOfMonth(currentDate) }).map((day, i) => {
                const dayClasses = getClassesForDate(day);
                const isSelected = isSameDay(day, selectedDate);

                return (
                  <div
                    key={i}
                    onClick={() => setSelectedDate(day)}
                    className={`min-h-[70px] md:min-h-[95px] p-1.5 md:p-2 border rounded-2xl cursor-pointer transition-all text-sm flex flex-col ${
                      isSelected 
                        ? 'bg-[#d4af37]/20 border-[#d4af37]' 
                        : 'border-[#d4af37]/10 hover:border-[#d4af37]/50 hover:bg-[#3f4f2a]'
                    }`}
                  >
                    <div className={`text-right text-sm md:text-base ${isToday(day) ? 'text-[#d4af37] font-bold' : 'text-[#f5e8c7]/70'}`}>
                      {format(day, 'd')}
                    </div>

                    <div className="flex flex-wrap gap-1 mt-auto">
                      {dayClasses.slice(0, 4).map((cls, idx) => (
                        <div 
                          key={idx} 
                          className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full flex-shrink-0" 
                          style={{ backgroundColor: getInstructorColor(cls.instructor) }} 
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {selectedClasses.length > 0 && (
            <div>
              <h3 className="text-3xl font-bold text-[#f5e8c7] mb-8">
                {format(selectedDate, 'EEEE, MMMM d, yyyy', { locale: dateLocale })}
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                {selectedClasses.map(cls => (
                  <div key={cls.id} className="bg-[#2c3a22] p-8 rounded-3xl">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="text-[#d4af37] font-semibold text-xl">{cls.type}</div>
                        <div className="text-3xl mt-2 text-white">{cls.time}</div>
                        <div className="text-[#f5e8c7]/80 mt-1 flex items-center gap-2">
                          {cls.instructor}
                          {getInstructorLang(cls.instructor) === 'hu' && (
                            <span className="text-xs bg-[#1c2215] text-[#f5e8c7]/80 px-2 py-0.5 rounded-full">
                              🇭🇺 {t('Held in Hungarian')}
                            </span>
                          )}
                          {getInstructorLang(cls.instructor) === 'en' && (
                            <span className="text-xs bg-[#1c2215] text-[#f5e8c7]/80 px-2 py-0.5 rounded-full">
                              🇬🇧 {t('Held in English')}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-[#f5e8c7]/60">{t('spots remaining')}</div>
                        <div className="text-4xl font-bold text-[#22c55e]">{cls.spots_left}/{cls.total_spots}</div>
                      </div>
                    </div>

                    <button 
                      onClick={() => openBooking(cls)}
                      disabled={cls.spots_left <= 0}
                      className="mt-10 w-full bg-[#d4af37] hover:bg-[#e8c96b] disabled:bg-gray-600 disabled:cursor-not-allowed text-[#1c2215] py-5 rounded-2xl font-bold text-lg"
                    >
                      {cls.spots_left > 0 ? t('Book This Class') : t('Fully Booked')}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {/* Teachers View */}
      {viewMode === 'instructors' && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {teachers.map((inst, i) => (
            <div key={i} className="bg-[#2c3a22] rounded-3xl p-8 border border-transparent hover:border-[#d4af37] transition-all">
              {/* Initial-letter avatar tinted with the instructor's calendar color.
                  Swap for a real photo later if you like. */}
              <div
                className="w-24 h-24 mx-auto rounded-full mb-5 flex items-center justify-center text-4xl font-bold"
                style={{ backgroundColor: getInstructorColor(inst.name) + '22', color: getInstructorColor(inst.name) }}
              >
                {inst.name.charAt(0)}
              </div>

              <h3 className="text-2xl font-bold text-[#f5e8c7] text-center">
                {inst.name}
                {inst.lang === 'hu' && (
                  <span className="ml-2 text-base align-middle" title={t('Held in Hungarian')}>🇭🇺</span>
                )}
                {inst.lang === 'en' && (
                  <span className="ml-2 text-base align-middle" title={t('Held in English')}>🇬🇧</span>
                )}
              </h3>
              <p className="text-[#d4af37] text-center mt-1 mb-6">{inst.role}</p>

              {inst.classes.length > 0 ? (
                <ul className="space-y-3">
                  {inst.classes.map((cls, idx) => (
                    <li key={idx} className="border-t border-[#f5e8c7]/10 pt-3 flex items-center gap-3">
                      <span
                        className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                        style={{ backgroundColor: getInstructorColor(inst.name) }}
                      />
                      <div>
                        <div className="text-[#f5e8c7] font-medium">{t(cls.day)}</div>
                        <div className="text-[#f5e8c7]/70 text-sm">{cls.type} · {cls.time}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-center text-[#f5e8c7]/60 border-t border-[#f5e8c7]/10 pt-4">
                  {en ? 'New classes coming soon' : 'Új időpontok hamarosan'}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Booking Modal */}
      {selectedClass && (
        <div className="fixed inset-0 bg-black/90 z-[10000] flex items-center justify-center p-4" onClick={closeBooking}>
          <div className="bg-[#2c3a22] rounded-3xl max-w-md w-full p-10 relative" onClick={e => e.stopPropagation()}>
            <button onClick={closeBooking} className="absolute top-6 right-6 text-3xl text-[#f5e8c7]">✕</button>
            
            <h3 className="text-3xl font-bold text-[#f5e8c7]">{selectedClass.type}</h3>
            <p className="text-[#d4af37] text-xl mt-2">{selectedClass.time} • {selectedClass.instructor}</p>
            {getInstructorLang(selectedClass.instructor) && (
              <p className="text-[#f5e8c7]/70 text-sm mt-1">
                {getInstructorLang(selectedClass.instructor) === 'hu'
                  ? `🇭🇺 ${t('Held in Hungarian')}`
                  : `🇬🇧 ${t('Held in English')}`}
              </p>
            )}

            <div className="my-10 text-center border border-[#d4af37]/30 rounded-2xl py-8">
              <div className="text-6xl font-bold text-[#22c55e]">{selectedClass.spots_left}</div>
              <p className="text-[#f5e8c7]/60">{t('spots remaining')}</p>
            </div>

            <form onSubmit={handleBooking} className="space-y-4" noValidate>
              <div>
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder={t('Full Name')}
                  onChange={() => formErrors.name && setFormErrors(p => ({ ...p, name: undefined }))}
                  className={`w-full bg-[#1c2215] border rounded-2xl px-6 py-5 text-white ${formErrors.name ? 'border-red-500' : 'border-[#d4af37]/30'}`}
                />
                {formErrors.name && <p className="text-red-400 text-sm mt-1 ml-2">{formErrors.name}</p>}
              </div>

              <div>
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  inputMode="email"
                  placeholder={t('Email Address')}
                  onChange={() => formErrors.email && setFormErrors(p => ({ ...p, email: undefined }))}
                  className={`w-full bg-[#1c2215] border rounded-2xl px-6 py-5 text-white ${formErrors.email ? 'border-red-500' : 'border-[#d4af37]/30'}`}
                />
                {formErrors.email && <p className="text-red-400 text-sm mt-1 ml-2">{formErrors.email}</p>}
              </div>

              <div>
                <div className={`studio-phone ${formErrors.phone ? 'has-error' : ''}`}>
                  <PhoneInput
                    international
                    defaultCountry="HU"
                    value={phoneValue}
                    onChange={(value) => {
                      setPhoneValue(value || '');
                      if (formErrors.phone) setFormErrors(p => ({ ...p, phone: undefined }));
                    }}
                    placeholder={t('Phone Number')}
                  />
                </div>
                {formErrors.phone && <p className="text-red-400 text-sm mt-1 ml-2">{formErrors.phone}</p>}
              </div>

              <button type="submit" className="w-full mt-6 bg-[#d4af37] hover:bg-[#e8c96b] text-[#1c2215] py-5 rounded-2xl font-bold text-lg">
                {t('Confirm Booking (Pay at Studio)')}
              </button>
            </form>
          </div>
        </div>
      )}

      {bookingSuccess && successData && (
        <div className="fixed inset-0 bg-black/95 z-[11000] flex items-center justify-center p-4">
          <div className="text-center max-w-md">
            <CheckCircle className="w-24 h-24 text-[#22c55e] mx-auto mb-6" />
            <h2 className="text-4xl md:text-5xl font-bold text-[#f5e8c7]">{t('Booking Confirmed!')}</h2>
            <p className="text-[#f5e8c7]/70 mt-4 text-xl">{t('Thank you')}, {successData.customerName}!</p>

            <div className="mt-8 bg-[#2c3a22] rounded-2xl p-6 text-left space-y-1">
              <p className="text-2xl text-[#d4af37] font-semibold">{successData.type}</p>
              <p className="text-[#f5e8c7]">
                {format(new Date(successData.date), 'EEEE, MMMM d', { locale: dateLocale })} • {successData.time}
              </p>
              <p className="text-[#f5e8c7]/70">{successData.instructor}</p>
            </div>

            <p className="text-[#f5e8c7]/70 mt-6 text-sm leading-relaxed">
              {i18n.language === 'en'
                ? 'A confirmation email is on its way. Please arrive 5–10 minutes early. Payment is made at the studio.'
                : 'A visszaigazoló e-mailt hamarosan megkapod. Kérjük, érkezz 5–10 perccel korábban. A fizetés a stúdióban történik.'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Calendar;