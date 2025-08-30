# BigBear Launch Guide (Production)

## 0) Prereqs
- Node 18+
- Supabase project (URL + anon key)
- Domain/DNS ready if deploying to Vercel/Netlify

## 1) Environment
Create `.env`:
```
VITE_SUPABASE_URL=YOUR_SUPABASE_URL
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

## 2) Supabase Table
Run in Supabase SQL editor:
```sql
create table if not exists hoodie_preorders (
  id uuid primary key default uuid_generate_v4(),
  hoodie_id text not null,
  size text not null check (size in ('S','M','L','XL','XXL')),
  quantity int not null check (quantity > 0),
  phone_number text not null,
  date timestamptz not null default now()
);
```

### (Optional) RLS
```sql
alter table hoodie_preorders enable row level security;
create policy "allow inserts from anon" on hoodie_preorders
  for insert to anon with check (true);
```
> If you enable RLS, ensure anon can insert.

## 3) Build locally
```
npm i
npm run build
```
Output will be in `dist/`.

## 4) Deploy options

### Vercel
- Add project, set Build Command `npm run build`, Output `dist`
- Add env vars (same names as `.env`)
- Include `vercel.json` from this patch for SPA fallback
- Connect domain

### Netlify
- New Site → From Git / or Drag & Drop `dist`
- Build command `npm run build`, Publish dir `dist`
- Add env vars
- Ensure `netlify.toml` or `public/_redirects` is present

### Nginx (Self-host)
- Copy `dist/` to server, e.g. `/var/www/bigbear/dist`
- Use the provided `nginx.conf` (edit domain and path)
- `sudo systemctl reload nginx`

## 5) PWA & Cache
- In dev, SW is disabled. In prod, SW auto-registers on load.
- After deploying updates, you may need a hard refresh to get latest assets.

## 6) SEO Touches
- Update `index.html` meta tags (title, description, OG image)
- Update `public/sitemap.xml` with your real domain
- Verify `public/robots.txt`

## 7) Brand Assets
Replace placeholders in `public/assets`:
- `logo.svg`, `mascot.svg`
- `assets/hoodies/*.png`
- `slowbxrn-sample.mp3`

## 8) Health checks
- Lighthouse > 90 for PWA/Best Practices
- Forms: try creating a preorder and confirm it appears in Supabase
- Test on mobile + desktop, dark/light
