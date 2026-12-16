import React, { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { addDays, format } from 'date-fns';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Known instructors / class types — used for the autocomplete dropdowns.
// Keep instructor names identical to the ones in Calendar.jsx `instructorColors`.
const KNOWN_INSTRUCTORS = ['Fruzsi', 'Léna', 'Julia', 'Iryna', 'Dorina', 'Sonia'];
const KNOWN_TYPES = ['Hatha Yoga', 'Hatha - Vinyasa Yoga', 'Power Yoga & Treats', 'Mat Pilates', 'Stretch & Pilates', 'Stretching', 'Tematikus jóga', 'Face & Flow'];

// Same colors as Calendar.jsx, used for the little dots on the filter pills.
const instructorColors = {
  Fruzsi: '#eab308',
  Léna: '#22c55e',
  Julia: '#a855f7',
  Iryna: '#ec4899',
  Dorina: '#f97316',
  Sonia: '#06b6d4',
};
const dotColor = (name) => instructorColors[name] || '#9ca3af';

// Day-of-week options (JS getDay(): Sunday=0 ... Saturday=6), shown Monday-first in Hungarian.
const WEEKDAYS = [
  { value: 1, label: 'Hétfő' },
  { value: 2, label: 'Kedd' },
  { value: 3, label: 'Szerda' },
  { value: 4, label: 'Csütörtök' },
  { value: 5, label: 'Péntek' },
  { value: 6, label: 'Szombat' },
  { value: 0, label: 'Vasárnap' },
];

const Admin = () => {
  const [classes, setClasses] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('classes');
  const [editingClass, setEditingClass] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // 'single' = add/edit one class, 'recurring' = generate a weekly series
  const [classFormMode, setClassFormMode] = useState('single');
  const [generating, setGenerating] = useState(false);

  // Instructor filters (per tab). 'all' shows everything.
  const [classFilter, setClassFilter] = useState('all');
  const [bookingFilter, setBookingFilter] = useState('all');
  // Bookings: show classes that haven't happened yet ('upcoming') or already have ('past').
  const [bookingTime, setBookingTime] = useState('upcoming');
  // Same split for the classes list.
  const [classTime, setClassTime] = useState('upcoming');

  const [formData, setFormData] = useState({
    type: '',
    instructor: '',
    date: '',
    time: '',
    total_spots: 10,
    spots_left: 10,
  });

  const [recurringForm, setRecurringForm] = useState({
    type: '',
    instructor: '',
    dayOfWeek: 1,
    time: '',
    startDate: format(new Date(), 'yyyy-MM-dd'),
    weeks: 8,
    total_spots: 10,
  });

  // Auth
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (session) {
      fetchClasses();
      fetchBookings();
    }
  }, [session]);

  // Auto-logout after 15 minutes of inactivity (and if the tab was left/closed longer than that).
  useEffect(() => {
    if (!session) return;

    const INACTIVITY_LIMIT_MS = 15 * 60 * 1000;
    let timer;
    let lastWrite = 0;

    const doLogout = async (notify) => {
      localStorage.removeItem('admin_last_activity');
      await supabase.auth.signOut();
      if (notify) alert('A biztonság érdekében automatikusan kiléptettünk (15 perc inaktivitás).');
    };

    const markActivity = () => {
      clearTimeout(timer);
      timer = setTimeout(() => doLogout(true), INACTIVITY_LIMIT_MS);
      const now = Date.now();
      if (now - lastWrite > 30000) { // throttle storage writes
        localStorage.setItem('admin_last_activity', String(now));
        lastWrite = now;
      }
    };

    // If she was away longer than the limit (e.g. left it open overnight), log out immediately.
    const last = parseInt(localStorage.getItem('admin_last_activity') || '0', 10);
    if (last && Date.now() - last > INACTIVITY_LIMIT_MS) {
      doLogout(false);
      return;
    }

    const events = ['mousemove', 'mousedown', 'keydown', 'scroll', 'touchstart'];
    events.forEach((e) => window.addEventListener(e, markActivity));
    markActivity(); // start the countdown

    return () => {
      clearTimeout(timer);
      events.forEach((e) => window.removeEventListener(e, markActivity));
    };
  }, [session]);

  const fetchClasses = async () => {
    const { data } = await supabase.from('classes').select('*').order('date', { ascending: true });
    setClasses(data || []);
  };

  const fetchBookings = async () => {
    const { data } = await supabase
      .from('bookings')
      .select('*, classes(type, date, time, instructor)')
      .order('created_at', { ascending: false });
    setBookings(data || []);
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleRecurringChange = (e) =>
    setRecurringForm({ ...recurringForm, [e.target.name]: e.target.value });

  const resetForm = () => {
    setFormData({ type: '', instructor: '', date: '', time: '', total_spots: 10, spots_left: 10 });
    setEditingClass(null);
  };

  const addOrUpdateClass = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    if (editingClass) {
      const { error } = await supabase.from('classes').update(formData).eq('id', editingClass.id);
      if (!error) { alert('Óra sikeresen frissítve!'); fetchClasses(); resetForm(); }
      else alert('Frissítés sikertelen');
    } else {
      const { error } = await supabase.from('classes').insert([formData]);
      if (!error) { alert('Óra sikeresen hozzáadva!'); fetchClasses(); resetForm(); }
      else alert('Hiba az óra hozzáadásakor');
    }
    setSubmitting(false);
  };

  // Build the list of dates for the recurring series (does not touch the DB).
  const buildRecurringDates = () => {
    const { dayOfWeek, startDate, weeks } = recurringForm;
    const target = parseInt(dayOfWeek, 10);
    const count = Math.max(1, parseInt(weeks, 10) || 0);

    const start = new Date(startDate + 'T00:00:00');
    const offset = (target - start.getDay() + 7) % 7; // days until first matching weekday
    const first = addDays(start, offset);

    return Array.from({ length: count }, (_, i) => format(addDays(first, i * 7), 'yyyy-MM-dd'));
  };

  const generateRecurring = async (e) => {
    e.preventDefault();

    const { type, instructor, time, total_spots } = recurringForm;
    if (!type || !instructor || !time) {
      alert('Töltsd ki az óra típusát, az oktatót és az időpontot.');
      return;
    }

    setGenerating(true);

    const spots = Number(total_spots) || 0;
    const rows = buildRecurringDates().map((date) => ({
      type,
      instructor,
      time,
      date,
      total_spots: spots,
      spots_left: spots,
    }));

    // Skip any class that already exists on the same date + time + instructor,
    // so running the generator twice won't create duplicates.
    const existingKeys = new Set(classes.map((c) => `${c.date}|${c.time}|${c.instructor}`));
    const newRows = rows.filter((r) => !existingKeys.has(`${r.date}|${r.time}|${r.instructor}`));

    if (newRows.length === 0) {
      alert('Ezek az órák már léteznek — nincs mit hozzáadni.');
      setGenerating(false);
      return;
    }

    const { error } = await supabase.from('classes').insert(newRows);
    if (!error) {
      const skipped = rows.length - newRows.length;
      alert(
        `${newRows.length} óra sikeresen létrehozva!` +
          (skipped > 0 ? ` (${skipped} már létezett, kihagyva.)` : '')
      );
      fetchClasses();
    } else {
      alert('Hiba történt a generálás során.');
    }
    setGenerating(false);
  };

  const startEdit = (cls) => {
    setClassFormMode('single');
    setEditingClass(cls);
    setFormData({ ...cls });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteClass = async (id) => {
    if (!window.confirm('Biztosan törlöd ezt az órát? (Minden foglalás is törlődik)')) return;
    const { error } = await supabase.from('classes').delete().eq('id', id);
    if (!error) {
      fetchClasses();
      fetchBookings();
    } else alert('Törlés sikertelen');
  };

  const deleteBooking = async (b) => {
    if (!window.confirm('Biztosan törlöd ezt a foglalást?')) return;
    const { error } = await supabase.from('bookings').delete().eq('id', b.id);
    if (error) { alert('A foglalás törlése sikertelen'); return; }

    // A cancelled booking frees the spot again.
    const cls = classes.find((c) => c.id === b.class_id);
    if (cls) {
      await supabase
        .from('classes')
        .update({ spots_left: Math.min(cls.total_spots, (cls.spots_left ?? 0) + 1) })
        .eq('id', cls.id);
    }

    fetchBookings();
    fetchClasses();
  };

  // ---- Derived data for the instructor filter pills ----
  // A class/booking is "past" once its date is before today (today still counts as upcoming).
  const todayStr = format(new Date(), 'yyyy-MM-dd');
  const isPastDate = (d) => (d ?? '') < todayStr;

  const timeFilteredClasses = classes.filter((c) =>
    classTime === 'past' ? isPastDate(c.date) : !isPastDate(c.date)
  );
  const upcomingClassCount = classes.filter((c) => !isPastDate(c.date)).length;
  const pastClassCount = classes.length - upcomingClassCount;

  const classInstructors = Array.from(
    new Set(timeFilteredClasses.map((c) => c.instructor).filter(Boolean))
  ).sort();

  const isPast = (b) => isPastDate(b.classes?.date);

  const timeFilteredBookings = bookings.filter((b) =>
    bookingTime === 'past' ? isPast(b) : !isPast(b)
  );

  const upcomingCount = bookings.filter((b) => !isPast(b)).length;
  const pastCount = bookings.length - upcomingCount;

  const bookingInstructors = Array.from(
    new Set(timeFilteredBookings.map((b) => b.classes?.instructor).filter(Boolean))
  ).sort();

  const visibleClasses = (
    classFilter === 'all'
      ? timeFilteredClasses
      : timeFilteredClasses.filter((c) => c.instructor === classFilter)
  )
    .slice()
    .sort((a, b) =>
      // Upcoming: soonest first. Past: most recent first.
      classTime === 'past'
        ? (b.date ?? '').localeCompare(a.date ?? '')
        : (a.date ?? '').localeCompare(b.date ?? '')
    );
  const visibleBookings = (
    bookingFilter === 'all'
      ? timeFilteredBookings
      : timeFilteredBookings.filter((b) => b.classes?.instructor === bookingFilter)
  )
    .slice()
    .sort((a, b) => {
      const da = a.classes?.date ?? '';
      const db = b.classes?.date ?? '';
      // Upcoming: soonest first. Past: most recent first.
      return bookingTime === 'past' ? db.localeCompare(da) : da.localeCompare(db);
    });

  const pillClass = (active) =>
    `flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm transition-all ${
      active ? 'bg-[#d4af37] text-[#1c2215]' : 'bg-[#2c3a22] text-[#f5e8c7] hover:bg-[#3f4f2a]'
    }`;

  if (loading) return <div className="min-h-screen bg-[#1c2215] flex items-center justify-center text-white">Betöltés...</div>;

  if (!session) {
    return (
      <div className="min-h-screen bg-[#1c2215] flex items-center justify-center p-4">
        <div className="bg-[#2c3a22] p-8 rounded-2xl w-full max-w-md space-y-4 relative">
          <button onClick={() => window.location.href = '/'} className="absolute top-4 left-4 text-[#d4af37]">← Vissza a Honlapra</button>
          <h1 className="text-3xl font-bold text-center text-[#f5e8c7] mt-8">Admin Bejelentkezés</h1>
          <form onSubmit={async (e) => {
            e.preventDefault();
            const form = new FormData(e.target);
            const { error } = await supabase.auth.signInWithPassword({
              email: form.get('email'), password: form.get('password')
            });
            if (error) alert(error.message);
          }} className="space-y-4">
            <input name="email" type="email" placeholder="Email" required className="w-full p-4 rounded bg-[#1c2215] text-white" />
            <input name="password" type="password" placeholder="Jelszó" required className="w-full p-4 rounded bg-[#1c2215] text-white" />
            <button type="submit" className="w-full bg-[#d4af37] hover:bg-[#e8c96b] text-[#1c2215] py-4 rounded font-bold">Bejelentkezés</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#1c2215] text-[#f5e8c7] p-4 md:p-6">
      {/* shared autocomplete option lists */}
      <datalist id="instructor-options">
        {KNOWN_INSTRUCTORS.map((n) => <option key={n} value={n} />)}
      </datalist>
      <datalist id="type-options">
        {KNOWN_TYPES.map((t) => <option key={t} value={t} />)}
      </datalist>

      <div className="max-w-6xl mx-auto">
        {/* Header — stacks on mobile */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-8">
          <h1 className="text-3xl md:text-4xl font-bold">Admin Panel — The Studio</h1>
          <div className="flex flex-wrap gap-3">
            <button onClick={() => window.location.href = '/'} className="bg-[#3f4f2a] hover:bg-[#556b2f] px-6 py-3 rounded-xl">← Vissza a Honlapra</button>
            <button onClick={() => supabase.auth.signOut()} className="bg-emerald-700 hover:bg-red-600 px-6 py-3 rounded-xl">Kijelentkezés</button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap border-b border-[#d4af37]/20 mb-8">
          <button onClick={() => setActiveTab('classes')} className={`px-6 md:px-8 py-4 font-medium rounded-t-xl transition-all ${activeTab === 'classes' ? 'bg-[#d4af37] text-[#1c2215]' : 'bg-[#2c3a22]'}`}>Órák</button>
          <button onClick={() => setActiveTab('bookings')} className={`px-6 md:px-8 py-4 font-medium rounded-t-xl transition-all ${activeTab === 'bookings' ? 'bg-[#d4af37] text-[#1c2215]' : 'bg-[#2c3a22]'}`}>Foglalások ({bookings.length})</button>
        </div>

        {/* Classes Tab */}
        {activeTab === 'classes' && (
          <>
            {/* Single vs Recurring switch (hidden while editing an existing class) */}
            {!editingClass && (
              <div className="flex flex-wrap gap-3 mb-6">
                <button
                  onClick={() => setClassFormMode('single')}
                  className={`px-6 py-3 rounded-xl font-medium transition-all ${classFormMode === 'single' ? 'bg-[#d4af37] text-[#1c2215]' : 'bg-[#2c3a22] hover:bg-[#3f4f2a]'}`}
                >
                  Egyszeri óra
                </button>
                <button
                  onClick={() => setClassFormMode('recurring')}
                  className={`px-6 py-3 rounded-xl font-medium transition-all ${classFormMode === 'recurring' ? 'bg-[#d4af37] text-[#1c2215]' : 'bg-[#2c3a22] hover:bg-[#3f4f2a]'}`}
                >
                  Ismétlődő órák
                </button>
              </div>
            )}

            {/* SINGLE class form */}
            {(classFormMode === 'single' || editingClass) && (
              <form onSubmit={addOrUpdateClass} className="bg-[#2c3a22] p-6 md:p-8 rounded-3xl mb-12">
                <h2 className="text-2xl mb-6">{editingClass ? 'Óra Szerkesztése' : 'Új Óra Hozzáadása'}</h2>

                <div className="grid md:grid-cols-2 gap-4">
                  <input list="type-options" name="type" value={formData.type} onChange={handleChange} placeholder="Óra típusa" required className="p-4 rounded bg-[#1c2215]" />
                  <input list="instructor-options" name="instructor" value={formData.instructor} onChange={handleChange} placeholder="Oktató neve" required className="p-4 rounded bg-[#1c2215]" />

                  <div className="relative">
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                      className="w-full p-4 rounded bg-[#1c2215] text-white accent-[#d4af37] text-base"
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                      <span className="text-[#d4af37] text-2xl">📅</span>
                    </div>
                  </div>

                  <input name="time" value={formData.time} onChange={handleChange} placeholder="Időpont (pl. 18:00)" required className="p-4 rounded bg-[#1c2215]" />

                  <div>
                    <label className="block text-sm text-[#f5e8c7]/70 mb-1">Összes hely</label>
                    <input type="number" name="total_spots" value={formData.total_spots} onChange={handleChange} className="w-full p-4 rounded bg-[#1c2215]" />
                  </div>
                  <div>
                    <label className="block text-sm text-[#f5e8c7]/70 mb-1">Szabad helyek</label>
                    <input type="number" name="spots_left" value={formData.spots_left} onChange={handleChange} className="w-full p-4 rounded bg-[#1c2215]" />
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 mt-8">
                  <button type="submit" disabled={submitting} className="flex-1 bg-[#d4af37] hover:bg-[#e8c96b] disabled:bg-gray-600 text-[#1c2215] py-4 rounded-xl font-bold">
                    {submitting ? 'Mentés...' : editingClass ? 'Frissítés' : 'Hozzáadás'}
                  </button>
                  {editingClass && <button type="button" onClick={resetForm} className="flex-1 bg-gray-600 hover:bg-gray-700 py-4 rounded-xl">Mégse</button>}
                </div>
              </form>
            )}

            {/* RECURRING class generator */}
            {classFormMode === 'recurring' && !editingClass && (
              <form onSubmit={generateRecurring} className="bg-[#2c3a22] p-6 md:p-8 rounded-3xl mb-12">
                <h2 className="text-2xl mb-2">Ismétlődő Órák Generálása</h2>
                <p className="text-[#f5e8c7]/60 mb-6 text-sm">
                  Heti rendszerességű órák létrehozása (pl. minden hétfő 8 héten át). Már létező órákat kihagy.
                </p>

                <div className="grid md:grid-cols-2 gap-4">
                  <input list="type-options" name="type" value={recurringForm.type} onChange={handleRecurringChange} placeholder="Óra típusa" required className="p-4 rounded bg-[#1c2215]" />
                  <input list="instructor-options" name="instructor" value={recurringForm.instructor} onChange={handleRecurringChange} placeholder="Oktató neve" required className="p-4 rounded bg-[#1c2215]" />

                  <div>
                    <label className="block text-sm text-[#f5e8c7]/70 mb-1">Nap</label>
                    <select name="dayOfWeek" value={recurringForm.dayOfWeek} onChange={handleRecurringChange} className="w-full p-4 rounded bg-[#1c2215] text-white">
                      {WEEKDAYS.map((d) => <option key={d.value} value={d.value}>{d.label}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm text-[#f5e8c7]/70 mb-1">Időpont</label>
                    <input name="time" value={recurringForm.time} onChange={handleRecurringChange} placeholder="pl. 18:00–19:15" required className="w-full p-4 rounded bg-[#1c2215]" />
                  </div>

                  <div>
                    <label className="block text-sm text-[#f5e8c7]/70 mb-1">Kezdő dátum</label>
                    <div className="relative">
                      <input type="date" name="startDate" value={recurringForm.startDate} onChange={handleRecurringChange} required className="w-full p-4 rounded bg-[#1c2215] text-white accent-[#d4af37] text-base" />
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                        <span className="text-[#d4af37] text-2xl">📅</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-[#f5e8c7]/70 mb-1">Hány héten át</label>
                    <input type="number" name="weeks" min="1" max="52" value={recurringForm.weeks} onChange={handleRecurringChange} className="w-full p-4 rounded bg-[#1c2215]" />
                  </div>

                  <div>
                    <label className="block text-sm text-[#f5e8c7]/70 mb-1">Összes hely (óránként)</label>
                    <input type="number" name="total_spots" value={recurringForm.total_spots} onChange={handleRecurringChange} className="w-full p-4 rounded bg-[#1c2215]" />
                  </div>
                </div>

                <p className="text-[#d4af37] mt-6">
                  Ez {Math.max(1, parseInt(recurringForm.weeks, 10) || 0)} órát hoz létre.
                </p>

                <button type="submit" disabled={generating} className="mt-4 w-full bg-[#d4af37] hover:bg-[#e8c96b] disabled:bg-gray-600 text-[#1c2215] py-4 rounded-xl font-bold">
                  {generating ? 'Generálás...' : 'Órák Generálása'}
                </button>
              </form>
            )}

            <h2 className="text-2xl mb-4">
              {classTime === 'past' ? 'Elmúlt Órák' : 'Közelgő Órák'} ({visibleClasses.length})
            </h2>

            {/* Upcoming / Past toggle */}
            <div className="flex flex-wrap gap-3 mb-5">
              <button
                onClick={() => { setClassTime('upcoming'); setClassFilter('all'); }}
                className={`px-6 py-3 rounded-xl font-medium transition-all ${classTime === 'upcoming' ? 'bg-[#d4af37] text-[#1c2215]' : 'bg-[#2c3a22] hover:bg-[#3f4f2a]'}`}
              >
                Közelgő ({upcomingClassCount})
              </button>
              <button
                onClick={() => { setClassTime('past'); setClassFilter('all'); }}
                className={`px-6 py-3 rounded-xl font-medium transition-all ${classTime === 'past' ? 'bg-[#d4af37] text-[#1c2215]' : 'bg-[#2c3a22] hover:bg-[#3f4f2a]'}`}
              >
                Elmúlt ({pastClassCount})
              </button>
            </div>

            {/* Instructor filter pills */}
            {classInstructors.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                <button onClick={() => setClassFilter('all')} className={pillClass(classFilter === 'all')}>
                  Összes ({timeFilteredClasses.length})
                </button>
                {classInstructors.map((name) => (
                  <button key={name} onClick={() => setClassFilter(name)} className={pillClass(classFilter === name)}>
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: dotColor(name) }} />
                    {name} ({timeFilteredClasses.filter((c) => c.instructor === name).length})
                  </button>
                ))}
              </div>
            )}

            <div className="space-y-4">
              {visibleClasses.length === 0 ? (
                <p className="text-[#f5e8c7]/60 py-8">
                  {classTime === 'past' ? 'Nincsenek elmúlt órák.' : 'Nincsenek közelgő órák.'}
                </p>
              ) : (
                visibleClasses.map(cls => (
                  <div key={cls.id} className={`bg-[#2c3a22] p-6 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 ${classTime === 'past' ? 'opacity-60' : ''}`}>
                    <div>
                      <div className="text-xl font-bold flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full" style={{ backgroundColor: dotColor(cls.instructor) }} />
                        {cls.type}
                      </div>
                      <div>{cls.date} • {cls.time} • {cls.instructor}</div>
                      <div className="text-[#d4af37]">{cls.spots_left}/{cls.total_spots} hely szabad</div>
                    </div>
                    <div className="flex gap-3 w-full md:w-auto">
                      <button onClick={() => startEdit(cls)} className="flex-1 md:flex-none bg-[#d4af37] hover:bg-[#e8c96b] text-[#1c2215] px-6 py-3 rounded-xl font-semibold">Szerkesztés</button>
                      <button onClick={() => deleteClass(cls.id)} className="flex-1 md:flex-none bg-emerald-700 hover:bg-red-600 px-6 py-3 rounded-xl font-semibold">Törlés</button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </>
        )}

        {/* Bookings Tab */}
        {activeTab === 'bookings' && (
          <div className="bg-[#2c3a22] p-6 md:p-8 rounded-3xl">
            <h2 className="text-2xl mb-4">
              {bookingTime === 'past' ? 'Elmúlt Foglalások' : 'Közelgő Foglalások'} ({visibleBookings.length})
            </h2>

            {/* Upcoming / Past toggle */}
            <div className="flex flex-wrap gap-3 mb-5">
              <button
                onClick={() => { setBookingTime('upcoming'); setBookingFilter('all'); }}
                className={`px-6 py-3 rounded-xl font-medium transition-all ${bookingTime === 'upcoming' ? 'bg-[#d4af37] text-[#1c2215]' : 'bg-[#1c2215] hover:bg-[#3f4f2a]'}`}
              >
                Közelgő ({upcomingCount})
              </button>
              <button
                onClick={() => { setBookingTime('past'); setBookingFilter('all'); }}
                className={`px-6 py-3 rounded-xl font-medium transition-all ${bookingTime === 'past' ? 'bg-[#d4af37] text-[#1c2215]' : 'bg-[#1c2215] hover:bg-[#3f4f2a]'}`}
              >
                Elmúlt ({pastCount})
              </button>
            </div>

            {/* Instructor filter pills */}
            {bookingInstructors.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                <button onClick={() => setBookingFilter('all')} className={pillClass(bookingFilter === 'all')}>
                  Összes ({timeFilteredBookings.length})
                </button>
                {bookingInstructors.map((name) => (
                  <button key={name} onClick={() => setBookingFilter(name)} className={pillClass(bookingFilter === name)}>
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: dotColor(name) }} />
                    {name} ({timeFilteredBookings.filter((b) => b.classes?.instructor === name).length})
                  </button>
                ))}
              </div>
            )}

            {visibleBookings.length === 0 ? (
              <p className="text-center py-12 text-[#f5e8c7]/70">
                {bookingTime === 'past' ? 'Nincsenek elmúlt foglalások.' : 'Nincsenek közelgő foglalások.'}
              </p>
            ) : (
              <div className="space-y-4">
                {visibleBookings.map((b) => (
                  <div key={b.id} className={`bg-[#1c2215] p-6 rounded-2xl flex flex-col md:flex-row justify-between gap-3 ${bookingTime === 'past' ? 'opacity-60' : ''}`}>
                    <div>
                      <div className="font-bold flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: dotColor(b.classes?.instructor) }} />
                        {b.classes?.type}
                      </div>
                      <div>{b.classes?.date} • {b.classes?.time} • {b.classes?.instructor}</div>
                      <div className="mt-2"><strong>{b.name}</strong> • {b.email} • {b.phone}</div>
                    </div>
                    <div className="flex flex-col md:items-end gap-3">
                      <div className="text-sm text-[#d4af37]/70">
                        {new Date(b.created_at).toLocaleString('hu-HU')}
                      </div>
                      <button
                        onClick={() => deleteBooking(b)}
                        className="bg-emerald-700 hover:bg-red-600 px-5 py-2 rounded-xl text-sm font-semibold self-start md:self-end"
                      >
                        Foglalás törlése
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;