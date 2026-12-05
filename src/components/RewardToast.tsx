import { Award, Sparkles, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export interface ToastNotice {
  id: number;
  title: string;
  subtitle: string;
  kind: 'points' | 'badge';
}

interface RewardToastProps {
  notice: ToastNotice | null;
  onDismiss: () => void;
}

export function RewardToast({ notice, onDismiss }: RewardToastProps) {
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed right-4 bottom-4 z-50 flex max-w-sm flex-col items-end sm:right-6 sm:bottom-6"
    >
      <AnimatePresence>
        {notice && (
          <motion.div
            key={notice.id}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className={`pointer-events-auto flex w-full items-start gap-3 rounded-2xl border p-4 shadow-xl ${
              notice.kind === 'badge'
                ? 'border-amber-300 bg-amber-50 text-amber-950 dark:border-amber-500/50 dark:bg-[#231F16] dark:text-amber-100'
                : 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-500/50 dark:bg-[#132520] dark:text-emerald-100'
            }`}
          >
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                notice.kind === 'badge'
                  ? 'bg-amber-500 text-white dark:bg-amber-400 dark:text-slate-950'
                  : 'bg-emerald-600 text-white dark:bg-emerald-400 dark:text-slate-950'
              }`}
            >
              {notice.kind === 'badge' ? (
                <Award className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-display text-base font-bold leading-snug">{notice.title}</p>
              <p className="mt-0.5 text-sm opacity-90">{notice.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Fermer la notification"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg opacity-70 transition hover:opacity-100"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
