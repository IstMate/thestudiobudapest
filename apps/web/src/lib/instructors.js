// ============================================================
//  Single source of truth for the studio's instructors.
//  Edit this file ONLY — both About.jsx and Calendar.jsx read from it,
//  so the "Our Instructors" cards and the "Our Teachers" tab stay in sync.
//
//  To add / change a teacher:
//    1. Add or edit an entry in INSTRUCTORS below.
//    2. If it's a NEW name, give them a color in INSTRUCTOR_COLORS.
//    3. Upload their photo to  public_html/instructors/<image>
//
//  lang: 'hu' -> 🇭🇺 flag,  'en' -> 🇬🇧 flag,  omit -> no flag.
//  `days` are i18n keys ("Monday" etc.) so they translate automatically.
//  Leave `classes: []` for someone not currently teaching.
// ============================================================

// Calendar dot / avatar colors, keyed by the exact instructor name.
export const INSTRUCTOR_COLORS = {
  "Fruzsi":  "#eab308", // amber
  "Léna":    "#22c55e", // green
  "Julia":   "#a855f7", // purple
  "Iryna":   "#ec4899", // pink
  "Dorina":  "#f97316", // orange
  "Sonia":   "#06b6d4", // cyan
};

export const getInstructorColor = (name) => INSTRUCTOR_COLORS[name] || '#22c55e';

// The roster. Order here is the order shown on the site.
export const INSTRUCTORS = [
  {
    name: "Léna",
    // Special-case role: shown in the site's current language.
    role: { hu: "Alapító", en: "Founder" },
    lang: "hu",
    image: "/instructors/lena.jpeg",
    classes: [], // not teaching at the moment
  },
  {
    name: "Fruzsi",
    role: "Hatha Yoga & Stretching",
    lang: "hu",
    image: "/instructors/fruzsi.jpeg",
    classes: [
      { day: "Monday",  type: "Hatha Yoga", time: "07:00–08:00" },
      { day: "Tuesday", type: "Stretching", time: "18:00–19:00" },
    ],
  },
  {
    name: "Julia",
    role: "Power Yoga & Treats",
    lang: "en",
    image: "/instructors/julia.jpeg",
    classes: [
      { day: "Wednesday", type: "Power Yoga & Treats", time: "18:00–19:00" },
    ],
  },
  {
    name: "Iryna",
    role: "Stretch & Pilates",
    lang: "en",
    image: "/instructors/iryna.jpeg",
    classes: [
      { day: "Thursday", type: "Stretch & Pilates", time: "18:00–19:00" },
    ],
  },
  {
    name: "Dorina",
    role: "Tematikus jóga",
    lang: "hu",
    image: "/instructors/dorina.jpeg",
    classes: [
      { day: "Monday", type: "Tematikus jóga", time: "18:30–20:00" },
    ],
  },
  {
    name: "Sonia",
    role: "Face & Flow",
    lang: "en",
    image: "/instructors/sonia.jpeg",
    imgFocus: "center 17%", // keep her head in frame (default is "center")
    classes: [
      { day: "Thursday", type: "Face & Flow", time: "16:30–17:30" },
    ],
  },
];

// Resolve an instructor's role to a plain string for the current language.
// Handles both plain-string roles and the { hu, en } object form.
export const resolveRole = (role, isEnglish) => {
  if (role && typeof role === 'object') return isEnglish ? role.en : role.hu;
  return role;
};

// What language does this instructor teach in? -> 'hu' | 'en' | undefined
// Used to show a 🇭🇺 / 🇬🇧 badge on each bookable class in the calendar,
// so class language always follows the teacher (no DB column needed).
export const getInstructorLang = (name) =>
  INSTRUCTORS.find((i) => i.name === name)?.lang;