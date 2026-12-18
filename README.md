# Christmas Friend Generator 🎄

An interactive, festive Christmas Friend (Secret Santa-style) web app built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Features

- **Fair one-to-one pairing** using a cryptographically strong Fisher-Yates shuffle with circular assignment (`shuffled[(i + 1) % n]`) — zero self-assignments, every participant gives and receives exactly once.
- **Participant management** with whitespace trimming, empty-input checks, case-insensitive duplicate prevention, festive emoji avatars, live count, and one-click removal.
- **Magical generation animation** featuring a shaking gift box, golden glow, popping lid, falling snow, and confetti burst.
- **Private Secret-Code Reveal** powered by the browser **Web Crypto API (PBKDF2 + AES-GCM)** so each friend decrypts only their own match with their personal code.
- **PIN-protected Organizer Vault** to view, copy, or download the complete assignment list and participant secret codes as `.txt` files.
- **Open Mode toggle** if you want all assignments shown immediately without secret codes.
- **Festive UI & UX** with twinkling string lights, subtle snowfall (respects `prefers-reduced-motion`), illustrated Christmas tree, Web Share API support, confirmation modals for Regenerate/Reset, and toast notifications.

## Privacy & Storage Note

By default, assignments and secret codes are encrypted with AES-GCM and persisted in **this browser's `localStorage`** only. No plaintext assignments are stored on disk or kept in React state once the one-time setup handout modal is dismissed.

This mode works for pass-around reveals on a single device and **does not synchronize across separate devices**. For real multi-device play, connect a backend such as Supabase or Firebase with server-side access controls.

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Build the production bundle into `dist/`
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run Oxlint checks

## Project Structure

```text
src/
  components/
    Navbar.jsx
    Hero.jsx
    HowItWorks.jsx
    ParticipantForm.jsx
    ParticipantList.jsx
    ChristmasAnimation.jsx
    Results.jsx
    Footer.jsx
    Snowfall.jsx
    ChristmasTreeIllustration.jsx
    ConfirmModal.jsx
    Toast.jsx
  utils/
    generateAssignments.js
    cryptoStorage.js
  App.jsx
  index.css
  main.jsx
```
