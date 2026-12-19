import { motion } from 'framer-motion';
import { Gift, Shuffle, UserPlus } from 'lucide-react';

const STEPS = [
  {
    number: 'STEP 1',
    title: 'ADD YOUR FRIENDS',
    description:
      'Your organizer creates the class. Students join from their own phones using Name + Class + a personal PIN.',
    icon: UserPlus,
    accent: 'from-[#14532D] to-[#0B3D2E]',
    badge: 'bg-[#14532D]/10 text-[#0B3D2E]',
    emoji: '🎄',
  },
  {
    number: 'STEP 2',
    title: 'MIX THE MAGIC',
    description:
      'Once everyone joins, the organizer shuffles securely on the server—pairing students within their own class.',
    icon: Shuffle,
    accent: 'from-[#C62828] to-[#991B1B]',
    badge: 'bg-[#C62828]/10 text-[#C62828]',
    emoji: '✨',
  },
  {
    number: 'STEP 3',
    title: 'REVEAL THE MAGIC',
    description:
      'Log in from any device with your Name, Class, and PIN to privately unwrap only your Christmas Friend!',
    icon: Gift,
    accent: 'from-[#D4AF37] to-[#A6831E]',
    badge: 'bg-[#D4AF37]/20 text-[#7A5E08]',
    emoji: '🎁',
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="cream-pattern relative scroll-mt-24 py-16 sm:py-20"
    >
      <div className="relative z-20 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#FFFDF7] px-4 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B3D2E] shadow-sm">
            Simple &amp; Magical
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#081C15] sm:text-4xl">
            How Does It Work?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#0B3D2E]/75">
            Three effortless steps to organize a fair, joyful, and secret
            Christmas friendship exchange.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-3 lg:gap-8">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.article
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.55, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                className="group relative flex flex-col rounded-3xl border border-[#D4AF37]/28 bg-[#FFFDF7] p-7 shadow-[0_12px_36px_rgba(11,61,46,0.07)] transition-shadow hover:shadow-[0_20px_48px_rgba(11,61,46,0.12)] sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-bold tracking-[0.12em] ${step.badge}`}
                  >
                    {step.number}
                  </span>
                  <span aria-hidden="true" className="text-xl opacity-85 transition group-hover:scale-125">
                    {step.emoji}
                  </span>
                </div>

                <div
                  className={`mt-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${step.accent} text-[#FFFDF7] shadow-lg transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3`}
                >
                  <Icon className="h-7 w-7" />
                </div>

                <h3 className="mt-6 font-display text-xl font-bold text-[#081C15]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#0B3D2E]/78">
                  {step.description}
                </p>

                {/* Decorative gold corner accent */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-8 bottom-0 h-[3px] rounded-t-full bg-gradient-to-r from-transparent via-[#D4AF37]/45 to-transparent opacity-0 transition-opacity group-hover:opacity-100"
                />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
