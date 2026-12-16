# The Studio Budapest

Website for a yoga and Pilates studio in Budapest: a bilingual marketing site
with a public class schedule, an online booking flow, and an admin panel the
studio owner uses to manage classes and see who has booked.

Built and maintained for a paying client. The site is currently paused at the
client's request, so there is no live link.

## What it does

- **Bilingual** — Hungarian and English, switched at run time from a single
  translation file.
- **Class calendar** — upcoming classes read from Supabase, filtered by date.
- **Booking** — visitors reserve a place on a class without creating an account.
- **Admin panel** — email and password sign-in, then create, edit and delete
  classes and review the bookings against each one.
- **The usual marketing surface** — hero, about, practice carousel, gallery
  with a lightbox, prices, location with an OpenStreetMap map, cookie consent.

## Stack

React 18 with Vite, Tailwind CSS, shadcn/ui for the component primitives, and
Supabase (PostgreSQL, with its auth) as the backend. Deployed as a static build
behind Apache.

## What is mine and what is not

Worth stating plainly, because it is visible in the repository anyway.

**Scaffolding, not my work:** the project began from a generated template, and
the shape of `apps/web/` comes from it — the Vite and Tailwind configuration,
the build setup, and everything under `src/components/ui/`, which is the
stock shadcn/ui component library.

**Mine:** every feature component — `Hero`, `About`, `Gallery`, `Calendar`,
`Booking`, `Admin`, `Prices`, `Location`, `Map`, `PracticeCarousel`,
`CookieConsent`, `Header`, `Footer` — along with the page composition, the
Supabase schema and queries, the authentication flow, the bilingual
translation layer, the styling, and the deployment.

The template's own live-editing plugins were removed; they were dead code
carried along from the starting point.

## Running it locally

```bash
cd apps/web
npm install
npm run dev
```

A `.env` file is required in `apps/web/`:

```
VITE_SUPABASE_URL=https://<project>.supabase.co
VITE_SUPABASE_ANON_KEY=<anon key>
```

Both values are compiled into the client bundle and are meant to be public.
That is only safe because row level security is enabled on the Supabase
tables: the anon key may read the published class list and insert a booking,
and nothing else. A `service_role` key must never appear here.

```bash
npm run build        # static output in dist/
```

## Repository layout

```
apps/web/
  src/components/        feature components, plus ui/ from shadcn
  src/pages/HomePage.jsx the single page everything composes into
  src/i18n.js            Hungarian and English strings
  public/.htaccess       SPA rewrite rules for Apache
```

## A note on the images

This repository holds the code, not the media. The studio's photographs, the
logo and the hero video are uploaded to the web host directly and served from
there, so the components reference them by absolute path — `/logo.png`,
`/gallery/yoga1.jpeg` — and those paths resolve on the deployed site rather
than in a local checkout.

That means a fresh clone runs with the layout intact but the images missing.
It keeps several hundred megabytes of client photography out of version
control, which is the right trade for a site whose pictures change far more
often than its code.
