# ZenWatch

A streaming-platform UI (Netflix/Crunchyroll-style), built as a real
full-stack app: React frontend, a Postgres-backed catalogue, Supabase auth +
a persisted watchlist and profiles, automated tests, and a deploy-ready
build.

## Stack
- React 19 + TypeScript + Vite
- Tailwind CSS (custom design tokens — see `tailwind.config.js`)
- React Router — `/`, `/movies`, `/anime`, `/my-list`, `/profile`
- Zustand — global state (watchlist, search, active mode, session)
- Supabase — Postgres database (the catalogue itself), magic-link auth,
  a `watchlist` table and a `profiles` table, all with row-level security
- Framer Motion — hero transitions, modal, card hover
- Vitest + React Testing Library — unit and component tests
- lucide-react — icons

## 1. Run it locally (no backend yet)
```bash
npm install
npm run dev
```
It runs immediately using a small bundled fallback catalogue and an
in-memory watchlist — sign-in shows a "not configured yet" note until you
do step 2.

## 2. Add the backend (Supabase — free tier)
1. Create a project at https://supabase.com (~2 minutes).
2. In the SQL Editor, paste and run `supabase/schema.sql` — it creates:
   - `titles` — the catalogue itself (publicly readable), pre-seeded with
     all 17 titles this project ships with
   - `watchlist` — per-user saved titles, locked down with row-level
     security so people can only see/edit their own rows
   - `profiles` — display name + avatar choice, same row-level-security
     pattern
   This file is safe to re-run any time (it upserts rather than erroring
   on rows/policies that already exist).
3. In **Project Settings → API Keys**, copy the **Project URL** and the
   **Publishable key** (this is the current name for what used to be
   called the "anon" key — same thing, works the same way).
4. Copy `.env.example` to `.env` and paste those two values in. The URL
   must be the bare project URL with nothing after `.co` — no `/rest/v1/`
   or any other path.
5. In **Authentication → URL Configuration**, set **Site URL** to
   `http://localhost:5173` and add it under **Redirect URLs** too.
6. Restart `npm run dev`. Sign-in now sends a real magic-link email, and
   the home page loads titles from your database instead of the bundled
   fallback.

## 3. Run the tests
```bash
npm test
```
Covers the pure catalogue-filtering logic (`src/lib/catalog.ts`), the
poster-gradient generator, the watchlist store, and the ZenRing component.
These run against plain data and mocked state — no live Supabase project
needed.

## 4. Deploy it live
```bash
git init && git add . && git commit -m "ZenWatch"
# push to a new GitHub repo, then:
npx vercel
```
Accept the defaults (Vercel auto-detects Vite). In the Vercel dashboard,
under **Settings → Environment Variables**, add `VITE_SUPABASE_URL` and
`VITE_SUPABASE_ANON_KEY` with the same values from your `.env`, then
redeploy. `vercel.json` handles SPA routing so `/movies`, `/anime`, etc.
work on refresh. Netlify works the same way — `public/_redirects` covers
the same need there.

Once you have a live URL, add it under **Authentication → URL
Configuration → Redirect URLs** in Supabase too, or magic links will keep
redirecting to `localhost`.

## Performance & accessibility notes
- Routes other than Home, plus the detail modal and video player, are
  code-split with `React.lazy` — they don't load until actually needed.
- Trailer thumbnails use real `alt` text where they're the only cue (cards,
  hero); they're marked decorative where adjacent text already describes
  them (the "Watch trailer" button).
- A "Skip to content" link appears on keyboard focus for screen-reader/
  keyboard users.
- Loading states (skeletons) show while the catalogue is being fetched,
  instead of a blank screen.

## Project structure
```
src/
  components/   Navbar, Hero, Row, Card, DetailModal, Player, AuthModal, Avatar,
                ZenRing, Glyph, Thumbnail, RowSkeleton, Footer
  pages/        Browse.tsx (home/movies/anime), MyList.tsx, Profile.tsx
  hooks/        useAuth.ts, useProfile.ts, useTitles.ts (DB fetch + fallback)
  lib/          catalog.ts (pure filtering logic), palette.ts, supabaseClient.ts
  store/        useStore.ts — zustand store, syncs watchlist to Supabase
  data/         titles.ts — bundled fallback catalogue (used if Supabase isn't set up)
  test/         Vitest setup
  types.ts
supabase/
  schema.sql    — run once in your Supabase SQL editor (titles + watchlist + profiles)
```

## Notes for resume / portfolio use
- The catalogue uses **real, currently-official movie/anime trailers**,
  embedded via YouTube from each studio's own channel (Crunchyroll for the
  anime titles; Warner Bros., Sony, Universal, Paramount, Marvel, and A24
  for the films) — verified by hand, not guessed. Synopses are written in
  this project's own words, not copied from official marketing copy.
- Poster thumbnails are each trailer's own YouTube thumbnail (hosted by
  YouTube, same as embedding the video itself) — not scraped official
  poster art.
- The "match" percentage is this app's own invented recommendation score,
  not a claimed critic or audience rating (like Netflix's own match %).
- Auth is real Supabase auth (magic link), and the watchlist, profiles,
  and catalogue are all real Postgres tables with row-level security —
  not mocks.
