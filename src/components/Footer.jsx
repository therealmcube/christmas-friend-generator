import { TreePine } from 'lucide-react';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ onNavigate }) {
  return (
    <footer className="relative border-t border-[#D4AF37]/30 bg-[#081C15] text-[#FFFDF7]">
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent"
      />
      <div className="relative z-20 mx-auto max-w-6xl px-4 py-12 text-center sm:px-6 lg:px-8">
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl border border-[#D4AF37]/45 bg-[#0B3D2E] text-[#F3DC8A] shadow-lg">
          <TreePine className="h-5 w-5" />
        </div>

        <p className="mt-5 font-display text-lg font-semibold text-[#FFFDF7] sm:text-xl">
          Made with <span aria-label="love">❤️</span> and Christmas Magic
        </p>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#FFFDF7]/72">
          May your Christmas be filled with friendship, joy, and unforgettable
          memories. 🎄
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium uppercase tracking-[0.12em] text-[#F3DC8A]/75">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="transition hover:text-[#FFFDF7]"
          >
            Home
          </button>
          <span aria-hidden="true" className="text-[#D4AF37]/40">
            •
          </span>
          <button
            type="button"
            onClick={() => onNavigate('how-it-works')}
            className="transition hover:text-[#FFFDF7]"
          >
            How It Works
          </button>
          <span aria-hidden="true" className="text-[#D4AF37]/40">
            •
          </span>
          <button
            type="button"
            onClick={() => onNavigate('generate')}
            className="transition hover:text-[#FFFDF7]"
          >
            Generate Friends
          </button>
        </div>

        <p className="mt-7 text-xs text-[#FFFDF7]/45">
          © {CURRENT_YEAR} Christmas Friend Generator
        </p>
      </div>
    </footer>
  );
}
