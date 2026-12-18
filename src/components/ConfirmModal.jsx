import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, X } from 'lucide-react';

export default function ConfirmModal({
  open,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'danger',
  onConfirm,
  onCancel,
}) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onCancel]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-modal-title"
        >
          <div
            className="absolute inset-0 bg-[#081C15]/75 backdrop-blur-sm"
            onClick={onCancel}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 14 }}
            transition={{ type: 'spring', stiffness: 380, damping: 28 }}
            className="relative z-10 w-full max-w-md rounded-3xl border border-[#D4AF37]/40 bg-[#FFFDF7] p-6 shadow-[0_24px_70px_rgba(8,28,21,0.45)] sm:p-7"
          >
            <button
              type="button"
              onClick={onCancel}
              className="absolute right-4 top-4 rounded-full p-2 text-[#0B3D2E]/60 transition hover:bg-[#0B3D2E]/8 hover:text-[#0B3D2E]"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C62828]/10 text-[#C62828]">
              <AlertTriangle className="h-6 w-6" />
            </div>

            <h3
              id="confirm-modal-title"
              className="font-display text-2xl font-bold text-[#081C15]"
            >
              {title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#0B3D2E]/80">
              {message}
            </p>

            <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={onCancel}
                className="rounded-xl border border-[#0B3D2E]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B3D2E] transition hover:bg-[#F8F5EB]"
              >
                {cancelLabel}
              </button>
              <button
                type="button"
                onClick={onConfirm}
                className={`rounded-xl px-5 py-2.5 text-sm font-semibold text-[#FFFDF7] shadow-md transition active:scale-[0.98] ${
                  variant === 'danger'
                    ? 'bg-[#C62828] hover:bg-[#B71C1C]'
                    : 'bg-[#0B3D2E] hover:bg-[#14532D]'
                }`}
              >
                {confirmLabel}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
