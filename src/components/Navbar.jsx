import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, TreePine, Sparkles } from 'lucide-react';

const BULB_COLORS = ['#E53935', '#F3DC8A', '#FFFDF7', '#D4AF37', '#2E9E60'];

function ChristmasLightsStrip() {
  const bulbs = Array.from({ length: 24 }, (_, i) => ({
    id: i,
    x: 20 + i * 50,
    y: i % 2 === 0 ? 11 : 17,
    color: BULB_COLORS[i % BULB_COLORS.length],
    delay: (i * 0.27) % 2.4,
    duration: 2.1 + (i % 4) * 0.38,
  }));

  return (
    <div
      className="pointer-events-none relative h-5 w-full overflow-hidden bg-[#061510]/90"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1200 26"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <path
          d="M0 4 Q 30 22 60 8 T 120 8 T 180 8 T 240 8 T 300 8 T 360 8 T 420 8 T 480 8 T 540 8 T 600 8 T 660 8 T 720 8 T 780 8 T 840 8 T 900 8 T 960 8 T 1020 8 T 1080 8 T 1140 8 T 1200 6"
          fill="none"
          stroke="#1C3A2E"
          strokeWidth="1.8"
        />
        {bulbs.map((b) => (
          <g key={b.id}>
            <rect
              x={b.x - 2}
              y={b.y - 6}
              width="4"
              height="4"
              rx="1"
              fill="#2B4D3E"
            />
            <ellipse
              cx={b.x}
              cy={b.y + 1}
              rx="4.2"
              ry="5.5"
              fill={b.color}
              className="light-bulb"
              style={{
                color: b.color,
                '--twinkle-duration': `${b.duration}s`,
                '--twinkle-delay': `${b.delay}s`,
              }}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}

export default function Navbar({ hasCircle, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { id: 'home', label: 'Home', key: 'home' },
    { id: 'how-it-works', label: 'How It Works', key: 'how-it-works' },
    hasCircle
      ? { id: 'generate', label: 'My Class', key: 'my-class', highlight: true }
      : { id: 'generate', label: 'Generate Friends', key: 'generate' },
  ];

  const handleLinkClick = (id) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#D4AF37]/25 bg-[#081C15]/92 shadow-[0_10px_30px_rgba(0,0,0,0.3)] backdrop-blur-md'
          : 'bg-[#081C15]/55 backdrop-blur-sm'
      }`}
    >
      <ChristmasLightsStrip />

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#D4AF37]/45 bg-[#14532D] text-[#F3DC8A] shadow-inner transition group-hover:scale-105 group-hover:border-[#D4AF37]">
            <TreePine className="h-5 w-5" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-[#FFFDF7] sm:text-xl">
            Christmas Friend{' '}
            <span className="text-[#F3DC8A]">Generator</span>
          </span>
        </button>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {links.map((link) => (
            <button
              key={link.key}
              type="button"
              onClick={() => handleLinkClick(link.id)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                link.highlight
                  ? 'ml-1 flex items-center gap-1.5 border border-[#D4AF37]/50 bg-[#D4AF37]/15 text-[#F3DC8A] hover:bg-[#D4AF37]/25'
                  : 'text-[#FFFDF7]/85 hover:bg-white/10 hover:text-[#FFFDF7]'
              }`}
            >
              {link.highlight && <Sparkles className="h-3.5 w-3.5" />}
              {link.label}
            </button>
          ))}
        </nav>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#FFFDF7] transition hover:bg-white/10 md:hidden"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            aria-label="Mobile navigation"
            className="overflow-hidden border-t border-[#D4AF37]/20 bg-[#081C15]/98 md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {links.map((link) => (
                <button
                  key={link.key}
                  type="button"
                  onClick={() => handleLinkClick(link.id)}
                  className={`flex items-center gap-2 rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
                    link.highlight
                      ? 'border border-[#D4AF37]/40 bg-[#D4AF37]/15 text-[#F3DC8A]'
                      : 'text-[#FFFDF7]/90 hover:bg-white/10'
                  }`}
                >
                  {link.highlight && <Sparkles className="h-4 w-4" />}
                  {link.label}
                </button>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
