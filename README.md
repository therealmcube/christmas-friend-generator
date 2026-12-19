# Christmas Friend Generator 🎄

A multi-device, single-class **Christmas Friend** (Secret Santa) web app powered by **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, and **Supabase**.

## Features

- **Simple Name + Email Entry:** No class selection or class creation — everyone joins the shared circle from their own phone using only their **Name** and **Email**.
- **Backend Uniqueness Guarantee:** Each participant is uniquely identified by their email in Postgres (`unique (class_id, email_key)`). Re-entering the exact same Name & Email logs them back in; different emails allow two classmates who share the same first name to both participate (with a masked email hint only if needed on reveal).
- **Live Christmas Friend Circle Tally:** Shows everyone who has joined so far (names, festive avatars, total count, and revealed status after shuffling) while keeping email addresses private from the public view.
- **PIN-Protected Organizer Console:** Only the organizer who enters the secret Organizer PIN (stored solely as a salted **bcrypt** hash in Postgres with a 5-attempt / 15-minute lockout — never committed to source code) can manage members, shuffle, view/copy/download `.txt` assignments, regenerate, reset pairings, or clear the circle.
- **Server-Side Security:** All database tables have **RLS enabled** with direct `anon`/`authenticated` privileges **revoked** (`401 permission denied`). Pairing uses cryptographic **Fisher-Yates shuffle + circular assignment** inside Postgres with database-level uniqueness and no-self-match constraints.

## Environment Variables

Copy `.env.example` to `.env.local` and fill in your Supabase URL and public **publishable** key:

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your_key_here
```

## Scripts

```bash
npm install
npm run dev      # Start Vite dev server
npm run build    # Build production bundle
npm run lint     # Run Oxlint checks
```
