# Christmas Friend Generator 🎄

A multi-device, per-class **Christmas Friend** (Secret Santa) web app powered by **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, and **Supabase**.

## Features

- **Multi-Device Sync via Supabase:** Students join from their own phones or laptops using **Name + Class + Personal PIN/Password**.
- **Per-Class Circles:** Every class has its own independent roster, organizer console, shareable invite link (`?class=10A`), and shuffle. Students only match with classmates in the same class.
- **Real Server-Side Privacy & Security:**
  - All 4 database tables (`classes`, `participants`, `assignments`, `sessions`) have **Row Level Security enabled** and direct `anon`/`authenticated` privileges **revoked** (`401 permission denied` on direct Data API reads).
  - Personal PINs and Organizer PINs are hashed server-side with **bcrypt** (`pgcrypto`, per-user random salt).
  - **5-attempt brute-force lockout** (15 minutes) with an organizer **Unlock** button.
  - **256-bit opaque session tokens** stored SHA-256 hashed in `public.sessions` (7-day expiry, revoked on logout).
  - **Database-enforced pairing invariants:** unique giver per class, unique receiver per class, `giver_id <> receiver_id`, and composite foreign keys preventing cross-class assignments.
  - Cryptographic **Fisher-Yates shuffle + circular pairing** runs atomically inside Postgres.
- **Organizer Console:** Create a class, share its invite link, view live roster & revealed progress (spoiler-free), manually add/remove/unlock students, shuffle, view/copy/download `.txt` assignments, regenerate, reset pairings, or delete the class.
- **Festive UI & UX:** Twinkling Christmas lights, animated snowfall (respects `prefers-reduced-motion`), illustrated Christmas tree, gift-opening reveal animations, confirmation modals, and toast notifications.

## Environment Variables

Copy `.env.example` to `.env.local` and configure your Supabase project values:

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your_key_here
```

*(Only use the public **publishable** key in the frontend — never expose a `service_role` or secret key.)*

## Scripts

```bash
npm install
npm run dev      # Start Vite dev server
npm run build    # Build production bundle
npm run lint     # Run Oxlint checks
```

## Deploying to Vercel / Netlify

Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` to your hosting provider's environment variables before deploying.
