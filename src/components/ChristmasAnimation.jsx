import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';

const CONFETTI_COLORS = ['#D4AF37', '#F3DC8A', '#E53935', '#FFFDF7', '#2E9E60', '#C62828'];

const CONFETTI_PIECES = Array.from({ length: 42 }, (_, i) => {
  const frac = (Math.sin(i * 12.9898) * 43758.5453) % 1;
  const pseudo = Math.abs(frac);
  const angle = (i / 42) * Math.PI * 2 + (pseudo - 0.5) * 0.35;
  const distance = 115 + pseudo * 180;
  return {
    id: i,
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance - 55,
    rotate: (pseudo - 0.5) * 520,
    size: 6 + (i % 5) * 1.4,
    color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    round: i % 3 === 0,
    delay: (i % 7) * 0.022,
  };
});

const SNOWFLAKES = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: `${(i * 3.7) % 100}%`,
  delay: (i * 0.19) % 2,
  duration: 2.8 + (i % 4) * 0.65,
  size: 3 + (i % 4) * 1.5,
}));

function AnimationOverlay({ onComplete }) {
  const [phase, setPhase] = useState('shaking');

  useEffect(() => {
    const glowTimer = setTimeout(() => setPhase('glowing'), 1050);
    const openTimer = setTimeout(() => setPhase('opened'), 1700);
    const doneTimer = setTimeout(() => onComplete(), 4400);

    return () => {
      clearTimeout(glowTimer);
      clearTimeout(openTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      role="dialog"
      aria-modal="true"
      aria-label="Generating your Christmas Friend circle"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden px-6 text-center"
      style={{
        background:
          'radial-gradient(circle at 50% 45%, rgba(20,83,45,0.92) 0%, rgba(8,28,21,0.97) 58%, rgba(4,14,10,0.99) 100%)',
      }}
    >
      {/* Skip button */}
      <button
        type="button"
        onClick={onComplete}
        className="absolute right-5 top-5 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3.5 py-1.5 text-xs font-medium text-[#FFFDF7]/75 transition hover:bg-white/15 hover:text-[#FFFDF7]"
      >
        Skip
        <X className="h-3.5 w-3.5" />
      </button>

      {/* Intensified falling snow inside overlay */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {SNOWFLAKES.map((flake) => (
          <motion.span
            key={flake.id}
            initial={{ y: -20, opacity: 0 }}
            animate={{
              y: '110vh',
              x: [0, 14, -12, 0],
              opacity: [0, 0.85, 0.85, 0],
            }}
            transition={{
              duration: flake.duration,
              delay: flake.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute top-0 rounded-full bg-[#FFFDF7]"
            style={{
              left: flake.left,
              width: flake.size,
              height: flake.size,
            }}
          />
        ))}
      </div>

      {/* Center Magical Gift Box */}
      <div className="relative flex h-64 w-64 items-center justify-center">
        {/* Magical golden radial burst */}
        <motion.div
          aria-hidden="true"
          animate={
            phase === 'shaking'
              ? { scale: 0.75, opacity: 0.25 }
              : phase === 'glowing'
              ? { scale: 1.25, opacity: 0.75 }
              : { scale: 1.8, opacity: 0.95 }
          }
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="absolute h-56 w-56 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(255,244,196,0.9) 0%, rgba(212,175,55,0.45) 42%, transparent 72%)',
          }}
        />

        {/* Confetti burst on open */}
        {phase === 'opened' && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
            {CONFETTI_PIECES.map((piece) => (
              <motion.span
                key={piece.id}
                initial={{ x: 0, y: -12, opacity: 1, scale: 0.4, rotate: 0 }}
                animate={{
                  x: piece.x,
                  y: piece.y,
                  opacity: [1, 1, 0],
                  scale: [0.6, 1.15, 0.9],
                  rotate: piece.rotate,
                }}
                transition={{
                  duration: 1.65,
                  delay: piece.delay,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={piece.round ? 'rounded-full' : 'rounded-sm'}
                style={{
                  position: 'absolute',
                  width: piece.size,
                  height: piece.round ? piece.size : piece.size * 0.65,
                  backgroundColor: piece.color,
                  boxShadow: `0 0 10px ${piece.color}88`,
                }}
              />
            ))}
          </div>
        )}

        {/* SVG Gift Box */}
        <motion.div
          animate={
            phase === 'shaking'
              ? { rotate: [-4, 4, -5, 5, -3, 3, 0], scale: [1, 1.03, 1] }
              : phase === 'glowing'
              ? { rotate: [-2, 2, -2, 2, 0], scale: [1.02, 1.09, 1.05] }
              : { scale: 1.02, rotate: 0 }
          }
          transition={
            phase === 'shaking'
              ? { duration: 0.9, repeat: Infinity, repeatDelay: 0.1 }
              : { duration: 0.45 }
          }
          className="relative h-44 w-44"
        >
          {/* Inner golden glow beam rising when opened */}
          <AnimatePresence>
            {phase === 'opened' && (
              <motion.div
                initial={{ opacity: 0, scaleY: 0.2, y: 20 }}
                animate={{ opacity: 1, scaleY: 1, y: -38 }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
                className="pointer-events-none absolute left-1/2 top-4 h-36 w-28 -translate-x-1/2 origin-bottom"
                style={{
                  background:
                    'linear-gradient(to top, rgba(255,244,196,0.9), rgba(212,175,55,0.35), transparent)',
                  clipPath: 'polygon(18% 100%, 82% 100%, 100% 0%, 0% 0%)',
                }}
              />
            )}
          </AnimatePresence>

          {/* Gift Lid */}
          <motion.svg
            viewBox="0 0 180 76"
            className="relative z-20 mx-auto w-44 drop-shadow-[0_12px_22px_rgba(0,0,0,0.4)]"
            animate={
              phase === 'opened'
                ? { y: -62, x: 18, rotate: 24, opacity: 0.92 }
                : phase === 'glowing'
                ? { y: -8, rotate: -2 }
                : { y: 0, rotate: 0 }
            }
            transition={{ type: 'spring', stiffness: 220, damping: 16 }}
          >
            <defs>
              <linearGradient id="lidGold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFF4C4" />
                <stop offset="50%" stopColor="#D4AF37" />
                <stop offset="100%" stopColor="#9E7B16" />
              </linearGradient>
            </defs>
            <path
              d="M90 38 C64 2, 26 12, 46 38 Z"
              fill="url(#lidGold)"
              stroke="#9E7B16"
              strokeWidth="1.5"
            />
            <path
              d="M90 38 C116 2, 154 12, 134 38 Z"
              fill="url(#lidGold)"
              stroke="#9E7B16"
              strokeWidth="1.5"
            />
            <circle cx="90" cy="34" r="9" fill="#FFF4C4" stroke="#B68E1C" strokeWidth="1.5" />
            <rect x="10" y="38" width="160" height="30" rx="8" fill="#E53935" />
            <rect x="10" y="60" width="160" height="8" rx="4" fill="#A51B1B" opacity="0.65" />
            <rect x="76" y="38" width="28" height="30" fill="url(#lidGold)" />
          </motion.svg>

          {/* Gift Base */}
          <svg
            viewBox="0 0 180 120"
            className="relative z-10 -mt-3 mx-auto w-40 drop-shadow-[0_24px_38px_rgba(0,0,0,0.55)]"
          >
            <defs>
              <linearGradient id="boxRed" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#C62828" />
                <stop offset="100%" stopColor="#7F1414" />
              </linearGradient>
              <linearGradient id="boxGold" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#B88E1C" />
                <stop offset="48%" stopColor="#FFF4C4" />
                <stop offset="100%" stopColor="#B88E1C" />
              </linearGradient>
            </defs>
            <rect x="8" y="0" width="164" height="114" rx="12" fill="url(#boxRed)" />
            <rect x="76" y="0" width="28" height="114" fill="url(#boxGold)" />
            <rect x="8" y="48" width="164" height="20" fill="url(#boxGold)" opacity="0.92" />
            <rect x="8" y="0" width="164" height="10" fill="#000" opacity="0.18" />
          </svg>
        </motion.div>
      </div>

      {/* Animated Status Message */}
      <div className="relative z-20 mt-6 min-h-[108px] max-w-lg">
        <AnimatePresence mode="wait">
          {phase !== 'opened' ? (
            <motion.div
              key="mixing"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
            >
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#F3DC8A]">
                <Sparkles className="h-4 w-4 animate-pulse" />
                Wrapping up the magic...
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#FFFDF7] sm:text-3xl">
                Shuffling your Christmas Friends!
              </h3>
            </motion.div>
          ) : (
            <motion.div
              key="ready"
              initial={{ opacity: 0, scale: 0.9, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            >
              <h3 className="font-display text-3xl font-bold leading-tight text-[#FFFDF7] sm:text-4xl">
                Ho Ho Ho! Your Christmas Friend Circle is Ready!
              </h3>
              <p className="mt-2.5 text-sm text-[#F3DC8A]/90">
                Every friend has been uniquely paired with zero self-matches. 🎄
              </p>
              <button
                type="button"
                onClick={onComplete}
                className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-[#D4AF37] px-7 py-3 text-sm font-bold text-[#081C15] shadow-[0_10px_28px_rgba(212,175,55,0.4)] transition hover:bg-[#F3DC8A] active:scale-[0.98]"
              >
                <Sparkles className="h-4 w-4" />
                See Your Circle
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default function ChristmasAnimation({ open, onComplete }) {
  return (
    <AnimatePresence>
      {open && <AnimationOverlay key="magic-overlay" onComplete={onComplete} />}
    </AnimatePresence>
  );
}
