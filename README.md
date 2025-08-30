# BigBear — React + Vite (Ultra)

Modern, streetwear-inspired BigBear site with:
- React + Vite + TypeScript
- TailwindCSS **and** SCSS modules
- Framer Motion page + UI animations
- React Router page transitions
- PWA (manifest + service worker)
- Supabase wiring for hoodie preorders
- Centralized image system in `/public/assets/hoodies`

## Quickstart

```bash
npm i
npm run dev
```

Then visit: http://localhost:5173

## Build

```bash
npm run build
npm run preview
```

## Environment (.env)

Create a `.env` at the project root:

```env
VITE_SUPABASE_URL=YOUR_SUPABASE_URL
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

### Supabase table
Create a table `hoodie_preorders` with columns:
- `id` (uuid, default uuid_generate_v4(), primary key)
- `hoodie_id` (text)
- `size` (text)
- `quantity` (int4)
- `phone_number` (text)
- `date` (timestamptz)

## Brand Assets
Replace placeholders in `/public/assets`:
- `logo.svg`, `mascot.svg`
- `slowbxrn-sample.mp3` (Music widget source)
- Hoodie images in `/public/assets/hoodies/` (filenames referenced by `src/lib/hoodies.ts`)

## Notes
- Dark mode toggle persists in localStorage
- Cart persists in localStorage
- Page transitions are handled with Framer Motion and `AnimatePresence`
"# theSITE" 
