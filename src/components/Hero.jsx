import { motion } from 'framer-motion';
import { ArrowDown, Gift, ShieldCheck, Sparkles, Users } from 'lucide-react';
import ChristmasTreeIllustration from './ChristmasTreeIllustration.jsx';

export default function Hero({ onCreateClick, onHowItWorksClick, hasCircle, onViewResultsClick }) {
  return (
    <section
      id="home"
      className="hero-surface relative overflow-hidden pt-24 pb-16 text-[#FFFDF7] sm:pt-28 sm:pb-20 lg:pt-28 lg:pb-20"
    >
      {/* Subtle floating decorative stars */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-[#D4AF37]/10 blur-3xl" />
        <div className="absolute -right-20 bottom-10 h-80 w-80 rounded-full bg-[#C62828]/12 blur-3xl" />
      </div>

      <div className="relative z-20 mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center lg:col-span-7 lg:text-left"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/12 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F3DC8A] backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5" />
            Holiday Secret Friend Experience
          </div>

          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.1] tracking-tight text-[#FFFDF7] sm:text-5xl lg:text-6xl">
            Christmas is Better{' '}
            <span className="gold-text-shimmer italic">Together!</span>{' '}
            <span aria-hidden="true" className="inline-block">🎄</span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#FFFDF7]/82 sm:text-lg lg:mx-0">
            Spread the Christmas cheer! Add your friends, mix up the magic, and
            discover who your Christmas Friend is this year.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row lg:justify-start">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={onCreateClick}
              className="group relative inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-2xl bg-[#C62828] px-7 py-4 text-base font-semibold text-[#FFFDF7] shadow-[0_14px_34px_rgba(198,40,40,0.42)] ring-1 ring-[#F3DC8A]/35 transition hover:bg-[#E53935] sm:w-auto"
            >
              <Gift className="h-5 w-5 text-[#F3DC8A] transition group-hover:rotate-12" />
              Create Your Christmas Circle
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={hasCircle ? onViewResultsClick : onHowItWorksClick}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-[#D4AF37]/45 bg-[#FFFDF7]/8 px-7 py-4 text-base font-semibold text-[#FFFDF7] backdrop-blur-sm transition hover:border-[#F3DC8A] hover:bg-[#FFFDF7]/14 sm:w-auto"
            >
              {hasCircle ? (
                <>
                  <Sparkles className="h-4 w-4 text-[#F3DC8A]" />
                  Open Your Circle
                </>
              ) : (
                <>
                  How Does It Work?
                  <ArrowDown className="h-4 w-4 text-[#F3DC8A]" />
                </>
              )}
            </motion.button>
          </div>

          {/* Subtle highlight badges */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-sm text-[#FFFDF7]/75 lg:justify-start">
            <span className="inline-flex items-center gap-2">
              <Users className="h-4 w-4 text-[#D4AF37]" />
              Works for 2 to 100+ friends
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#D4AF37]" />
              Private secret-code reveal
            </span>
            <span className="inline-flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#D4AF37]" />
              Fair zero-self-match pairing
            </span>
          </div>
        </motion.div>

        {/* Right illustrated tree */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <ChristmasTreeIllustration />
        </motion.div>
      </div>

      {/* Elegant curved wave divider into Cream section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="block h-10 w-full sm:h-14 lg:h-16"
        >
          <path
            d="M0,40 C280,82 540,4 820,40 C1080,72 1280,22 1440,38 L1440,72 L0,72 Z"
            fill="#F8F5EB"
          />
        </svg>
      </div>
    </section>
  );
}
