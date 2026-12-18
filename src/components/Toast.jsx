import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, Sparkles, X, AlertCircle } from 'lucide-react';

const VARIANT_STYLES = {
  success: {
    bg: 'bg-[#0B3D2E] border-[#D4AF37]/50 text-[#FFFDF7]',
    icon: CheckCircle2,
    iconColor: 'text-[#F3DC8A]',
  },
  magic: {
    bg: 'bg-[#081C15] border-[#D4AF37] text-[#FFFDF7]',
    icon: Sparkles,
    iconColor: 'text-[#F3DC8A]',
  },
  error: {
    bg: 'bg-[#7F1D1D] border-[#FCA5A5]/45 text-[#FFFDF7]',
    icon: AlertCircle,
    iconColor: 'text-[#FECACA]',
  },
  info: {
    bg: 'bg-[#14532D] border-[#FFFDF7]/25 text-[#FFFDF7]',
    icon: Info,
    iconColor: 'text-[#F3DC8A]',
  },
};

export default function ToastContainer({ toasts, onDismiss }) {
  return (
    <div
      className="pointer-events-none fixed bottom-5 left-1/2 z-[90] flex w-full max-w-md -translate-x-1/2 flex-col items-center gap-2.5 px-4 sm:left-auto sm:right-5 sm:translate-x-0 sm:items-end"
      role="status"
      aria-live="polite"
    >
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => {
          const style = VARIANT_STYLES[toast.type] || VARIANT_STYLES.success;
          const Icon = style.icon;
          return (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: 20, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              className={`pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-2xl border px-4 py-3.5 shadow-[0_14px_35px_rgba(8,28,21,0.4)] backdrop-blur-md ${style.bg}`}
            >
              <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${style.iconColor}`} />
              <div className="min-w-0 flex-1">
                {toast.title && (
                  <p className="text-sm font-semibold leading-snug text-[#FFFDF7]">
                    {toast.title}
                  </p>
                )}
                <p className="text-xs leading-relaxed text-[#FFFDF7]/85">
                  {toast.message}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onDismiss(toast.id)}
                className="rounded-lg p-1 text-[#FFFDF7]/60 transition hover:bg-white/10 hover:text-[#FFFDF7]"
                aria-label="Dismiss notification"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
