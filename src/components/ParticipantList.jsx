import { AnimatePresence, motion } from 'framer-motion';
import { Users, X } from 'lucide-react';

export default function ParticipantList({ participants, onRemove, disabled = false }) {
  const count = participants.length;
  const countLabel =
    count === 0
      ? '0 Friends Added'
      : count === 1
      ? '1 Friend Added'
      : `${count} Friends Added`;

  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#0B3D2E]/15 bg-[#0B3D2E]/6 px-3.5 py-1.5 text-sm font-semibold text-[#0B3D2E]">
          <Users className="h-4 w-4 text-[#C62828]" />
          <span>{countLabel}</span>
        </div>

        {count > 0 && count < 2 && (
          <p className="text-xs font-medium text-[#C62828]">
            Add at least 1 more friend to shuffle!
          </p>
        )}
        {count >= 2 && (
          <p className="text-xs font-medium text-[#14532D]">
            Ready to spread Christmas cheer ✨
          </p>
        )}
      </div>

      {count === 0 ? (
        <div className="mt-4 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#0B3D2E]/15 bg-[#F8F5EB]/70 px-6 py-10 text-center">
          <span aria-hidden="true" className="text-3xl">
            🎄
          </span>
          <p className="mt-2.5 text-sm font-medium text-[#0B3D2E]/80">
            Your Christmas circle is waiting for its first friend.
          </p>
          <p className="mt-1 text-xs text-[#0B3D2E]/55">
            Type a name above and press Enter or click Add Friend.
          </p>
        </div>
      ) : (
        <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {participants.map((person) => (
              <motion.li
                key={person.id}
                layout
                initial={{ opacity: 0, scale: 0.88, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.85, y: -8 }}
                transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-[#D4AF37]/30 bg-[#FFFDF7] px-3.5 py-2.5 shadow-[0_4px_14px_rgba(11,61,46,0.06)] transition hover:border-[#D4AF37] hover:shadow-[0_8px_20px_rgba(11,61,46,0.1)]"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F8F5EB] text-lg shadow-inner ring-1 ring-[#D4AF37]/25"
                  >
                    {person.avatar}
                  </span>
                  <span className="truncate text-sm font-semibold text-[#081C15]">
                    {person.name}
                  </span>
                </div>

                {!disabled && (
                  <button
                    type="button"
                    onClick={() => onRemove(person.id)}
                    aria-label={`Remove ${person.name}`}
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[#0B3D2E]/45 transition hover:bg-[#C62828]/12 hover:text-[#C62828]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}
    </div>
  );
}
