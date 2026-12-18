import { motion } from 'framer-motion';

const LIGHTS = [
  { x: 184, y: 126, color: '#F3DC8A', delay: 0.1 },
  { x: 214, y: 138, color: '#E53935', delay: 0.6 },
  { x: 170, y: 162, color: '#FFFDF7', delay: 1.1 },
  { x: 202, y: 174, color: '#D4AF37', delay: 0.3 },
  { x: 232, y: 180, color: '#E53935', delay: 1.5 },
  { x: 152, y: 210, color: '#D4AF37', delay: 0.8 },
  { x: 186, y: 222, color: '#E53935', delay: 0.2 },
  { x: 220, y: 228, color: '#FFFDF7', delay: 1.3 },
  { x: 252, y: 224, color: '#F3DC8A', delay: 0.5 },
  { x: 134, y: 266, color: '#E53935', delay: 0.9 },
  { x: 168, y: 278, color: '#FFFDF7', delay: 0.4 },
  { x: 206, y: 282, color: '#D4AF37', delay: 1.4 },
  { x: 242, y: 278, color: '#E53935', delay: 0.7 },
  { x: 268, y: 268, color: '#F3DC8A', delay: 1.2 },
  { x: 118, y: 318, color: '#F3DC8A', delay: 0.3 },
  { x: 156, y: 328, color: '#E53935', delay: 1.0 },
  { x: 196, y: 332, color: '#FFFDF7', delay: 0.6 },
  { x: 238, y: 330, color: '#D4AF37', delay: 1.6 },
  { x: 278, y: 320, color: '#E53935', delay: 0.2 },
];

const ORNAMENTS = [
  { cx: 188, cy: 152, r: 6.5, fill: '#C62828', shine: '#FFCDD2' },
  { cx: 214, cy: 166, r: 6, fill: '#D4AF37', shine: '#FFF4C4' },
  { cx: 164, cy: 196, r: 7, fill: '#D4AF37', shine: '#FFF4C4' },
  { cx: 226, cy: 206, r: 7.5, fill: '#C62828', shine: '#FFCDD2' },
  { cx: 192, cy: 246, r: 8, fill: '#D4AF37', shine: '#FFF4C4' },
  { cx: 146, cy: 252, r: 7, fill: '#C62828', shine: '#FFCDD2' },
  { cx: 248, cy: 254, r: 7.5, fill: '#FFFDF7', shine: '#FFFFFF' },
  { cx: 132, cy: 300, r: 8.5, fill: '#D4AF37', shine: '#FFF4C4' },
  { cx: 176, cy: 304, r: 8, fill: '#C62828', shine: '#FFCDD2' },
  { cx: 222, cy: 302, r: 8.5, fill: '#C62828', shine: '#FFCDD2' },
  { cx: 266, cy: 298, r: 8, fill: '#D4AF37', shine: '#FFF4C4' },
];

export default function ChristmasTreeIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-[360px] select-none lg:max-w-[380px]">
      {/* Ambient halo behind tree */}
      <div
        aria-hidden="true"
        className="pulse-glow absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(212,175,55,0.28) 0%, rgba(20,83,45,0.18) 45%, transparent 72%)',
        }}
      />

      {/* Floating decorative stars */}
      <motion.svg
        viewBox="0 0 24 24"
        className="absolute left-6 top-16 h-6 w-6 text-[#F3DC8A]"
        animate={{ y: [0, -8, 0], opacity: [0.6, 1, 0.6], rotate: [0, 12, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M12 1l2.4 8.2L22 12l-7.6 2.8L12 23l-2.4-8.2L2 12l7.6-2.8z"
        />
      </motion.svg>

      <motion.svg
        viewBox="0 0 24 24"
        className="absolute right-8 top-24 h-5 w-5 text-[#D4AF37]"
        animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5], scale: [0.9, 1.15, 0.9] }}
        transition={{ duration: 3.6, delay: 0.7, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M12 1l2.4 8.2L22 12l-7.6 2.8L12 23l-2.4-8.2L2 12l7.6-2.8z"
        />
      </motion.svg>

      <motion.svg
        viewBox="0 0 24 24"
        className="absolute left-12 top-52 h-4 w-4 text-[#FFFDF7]"
        animate={{ y: [0, -6, 0], opacity: [0.4, 0.9, 0.4] }}
        transition={{ duration: 5, delay: 1.2, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M12 1l2.4 8.2L22 12l-7.6 2.8L12 23l-2.4-8.2L2 12l7.6-2.8z"
        />
      </motion.svg>

      <svg
        viewBox="0 0 400 440"
        className="relative z-10 h-auto w-full drop-shadow-[0_24px_45px_rgba(0,0,0,0.45)]"
        role="img"
        aria-label="Glowing illustrated Christmas tree decorated with golden lights, ornaments, and wrapped gift boxes underneath"
      >
        <defs>
          <linearGradient id="treeTopGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1E6F45" />
            <stop offset="60%" stopColor="#14532D" />
            <stop offset="100%" stopColor="#0B3D2E" />
          </linearGradient>
          <linearGradient id="treeMidGrad" x1="0" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor="#19633B" />
            <stop offset="55%" stopColor="#0F472B" />
            <stop offset="100%" stopColor="#082E20" />
          </linearGradient>
          <linearGradient id="treeBaseGrad" x1="0" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor="#14532D" />
            <stop offset="60%" stopColor="#0B3D2E" />
            <stop offset="100%" stopColor="#062519" />
          </linearGradient>
          <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFF4C4" />
            <stop offset="45%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#9E7B16" />
          </linearGradient>
          <linearGradient id="redGift" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E53935" />
            <stop offset="100%" stopColor="#8E1616" />
          </linearGradient>
          <linearGradient id="greenGift" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1D6D44" />
            <stop offset="100%" stopColor="#0B3D2E" />
          </linearGradient>
          <linearGradient id="creamGift" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFDF7" />
            <stop offset="100%" stopColor="#E8DFC8" />
          </linearGradient>
          <radialGradient id="starGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF4C4" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#D4AF37" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Snowy ground mound */}
        <ellipse cx="200" cy="404" rx="158" ry="20" fill="#FFFDF7" opacity="0.14" />
        <ellipse cx="200" cy="399" rx="128" ry="13" fill="#FFFDF7" opacity="0.18" />

        {/* Trunk */}
        <rect x="180" y="340" width="40" height="58" rx="6" fill="#5A361A" />
        <rect x="184" y="340" width="12" height="58" rx="4" fill="#734826" opacity="0.55" />

        {/* Bottom pine tier */}
        <path
          d="M200 232 C175 268, 128 302, 86 334 C112 346, 154 352, 200 352 C246 352, 288 346, 314 334 C272 302, 225 268, 200 232 Z"
          fill="url(#treeBaseGrad)"
          stroke="#1D6D44"
          strokeWidth="1"
          strokeOpacity="0.5"
        />
        {/* Middle pine tier */}
        <path
          d="M200 162 C178 194, 138 228, 106 258 C130 270, 162 276, 200 276 C238 276, 270 270, 294 258 C262 228, 222 194, 200 162 Z"
          fill="url(#treeMidGrad)"
          stroke="#258050"
          strokeWidth="1"
          strokeOpacity="0.45"
        />
        {/* Upper pine tier */}
        <path
          d="M200 100 C180 130, 152 162, 128 190 C150 202, 174 206, 200 206 C226 206, 250 202, 272 190 C248 162, 220 130, 200 100 Z"
          fill="url(#treeTopGrad)"
          stroke="#2B8E59"
          strokeWidth="1"
          strokeOpacity="0.5"
        />
        {/* Top crown tier */}
        <path
          d="M200 66 C188 90, 172 114, 158 134 C172 142, 186 144, 200 144 C214 144, 228 142, 242 134 C228 114, 212 90, 200 66 Z"
          fill="url(#treeTopGrad)"
          stroke="#35A267"
          strokeWidth="1"
          strokeOpacity="0.45"
        />

        {/* Delicate golden garland ribbons */}
        <path
          d="M162 136 Q200 156 238 134"
          fill="none"
          stroke="url(#goldGrad)"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.82"
        />
        <path
          d="M134 190 Q200 222 266 186"
          fill="none"
          stroke="url(#goldGrad)"
          strokeWidth="2.8"
          strokeLinecap="round"
          opacity="0.82"
        />
        <path
          d="M114 256 Q200 296 286 254"
          fill="none"
          stroke="url(#goldGrad)"
          strokeWidth="3.2"
          strokeLinecap="round"
          opacity="0.82"
        />
        <path
          d="M96 326 Q200 366 304 322"
          fill="none"
          stroke="url(#goldGrad)"
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity="0.78"
        />

        {/* Ornaments */}
        {ORNAMENTS.map((o, idx) => (
          <g key={idx}>
            <circle cx={o.cx} cy={o.cy} r={o.r} fill={o.fill} />
            <circle cx={o.cx - o.r * 0.3} cy={o.cy - o.r * 0.32} r={o.r * 0.28} fill={o.shine} opacity="0.75" />
            <rect x={o.cx - 2} y={o.cy - o.r - 2.5} width="4" height="3" rx="0.8" fill="#D4AF37" />
          </g>
        ))}

        {/* Twinkling fairy lights */}
        {LIGHTS.map((l, idx) => (
          <circle
            key={idx}
            cx={l.x}
            cy={l.y}
            r="3.8"
            fill={l.color}
            className="light-bulb"
            style={{
              color: l.color,
              '--twinkle-duration': `${2.4 + (idx % 4) * 0.45}s`,
              '--twinkle-delay': `${l.delay}s`,
            }}
          />
        ))}

        {/* Topper star with radiant glow */}
        <circle cx="200" cy="56" r="34" fill="url(#starGlow)" className="pulse-glow" />
        <g transform="translate(200, 56)">
          <path
            d="M0 -24 L6.4 -8 L23 -7.4 L9.8 3.2 L14.4 20 L0 10.6 L-14.4 20 L-9.8 3.2 L-23 -7.4 L-6.4 -8 Z"
            fill="url(#goldGrad)"
            stroke="#FFFDF7"
            strokeWidth="1"
            strokeLinejoin="round"
          />
          <circle cx="0" cy="-2" r="4" fill="#FFFDF7" opacity="0.8" />
        </g>

        {/* Left Red Gift Box */}
        <g transform="translate(102, 344)">
          <rect x="0" y="10" width="58" height="46" rx="5" fill="url(#redGift)" />
          <rect x="-3" y="4" width="64" height="12" rx="3" fill="#E53935" />
          <rect x="24" y="4" width="10" height="52" fill="url(#goldGrad)" />
          <rect x="0" y="28" width="58" height="8" fill="url(#goldGrad)" />
          <path d="M29 4 C20 -8, 10 -4, 18 4 Z" fill="url(#goldGrad)" />
          <path d="M29 4 C38 -8, 48 -4, 40 4 Z" fill="url(#goldGrad)" />
        </g>

        {/* Right Cream & Crimson Gift Box */}
        <g transform="translate(238, 348)">
          <rect x="0" y="8" width="62" height="44" rx="5" fill="url(#creamGift)" />
          <rect x="-3" y="2" width="68" height="12" rx="3" fill="#FFFDF7" />
          <rect x="26" y="2" width="10" height="50" fill="#C62828" />
          <rect x="0" y="26" width="62" height="8" fill="#C62828" />
          <path d="M31 2 C22 -9, 12 -5, 20 2 Z" fill="#E53935" />
          <path d="M31 2 C40 -9, 50 -5, 42 2 Z" fill="#E53935" />
        </g>

        {/* Center Front Small Emerald Gift Box */}
        <g transform="translate(174, 362)">
          <rect x="0" y="8" width="52" height="36" rx="5" fill="url(#greenGift)" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.5" />
          <rect x="-2" y="2" width="56" height="10" rx="3" fill="#1D6D44" />
          <rect x="22" y="2" width="8" height="42" fill="url(#goldGrad)" />
          <path d="M26 2 C19 -7, 11 -3, 18 2 Z" fill="url(#goldGrad)" />
          <path d="M26 2 C33 -7, 41 -3, 34 2 Z" fill="url(#goldGrad)" />
        </g>
      </svg>
    </div>
  );
}
