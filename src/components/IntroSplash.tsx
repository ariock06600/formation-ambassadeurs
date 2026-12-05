import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';

interface IntroSplashProps {
  onComplete: () => void;
}

const AUTO_ADVANCE_MS = 5600;

export function IntroSplash({ onComplete }: IntroSplashProps) {
  const [autoPaused, setAutoPaused] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onComplete();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onComplete]);

  useEffect(() => {
    if (autoPaused) return;
    const timer = window.setTimeout(() => {
      onComplete();
    }, AUTO_ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [autoPaused, onComplete]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Introduction : Présenté pour vous par le Groupe Bouclier Notre-Dame de la Tramontane"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_40%,#FFFDF9_0%,#F6EDE0_58%,#EADAC2_100%)] px-6 py-8 text-[#1F2421] dark:bg-[radial-gradient(circle_at_50%_38%,#1E2735_0%,#121821_58%,#0B0F15_100%)] dark:text-[#F5F2EB]"
    >
      {/* Top-right Skip Button (immediately accessible) */}
      <motion.button
        type="button"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35, duration: 0.4 }}
        onClick={onComplete}
        className="absolute top-5 right-5 z-20 flex h-10 items-center gap-1.5 rounded-xl border border-[#D8C6AA] bg-white/85 px-3.5 text-xs font-bold text-[#3C443F] backdrop-blur-sm transition-colors hover:border-amber-500 hover:bg-amber-50 hover:text-amber-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 sm:top-6 sm:right-6 dark:border-[#324052] dark:bg-[#1B232D]/85 dark:text-[#CBD5E1] dark:hover:border-amber-400 dark:hover:text-amber-200"
      >
        <span>Passer l’intro</span>
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </motion.button>

      {/* Soft Warm Heraldic Ambient Glow behind the Crest */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.65 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(217,155,46,0.24)_0%,rgba(217,155,46,0.06)_48%,transparent_72%)] blur-2xl sm:h-[540px] sm:w-[540px] dark:bg-[radial-gradient(circle,rgba(245,185,66,0.22)_0%,rgba(217,155,46,0.05)_50%,transparent_72%)]"
      />

      {/* Centered Ceremonial Stage */}
      <div
        className="flex w-full max-w-2xl flex-col items-center text-center"
        onMouseEnter={() => setAutoPaused(true)}
        onMouseLeave={() => setAutoPaused(false)}
      >
        {/* Crest Container with Entrance & Gentle Float */}
        <motion.div
          initial={{ opacity: 0, scale: 0.78, y: 22 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
          className="relative mix-blend-multiply dark:mix-blend-normal"
        >
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 1.0 }}
            className="relative rounded-2xl dark:border dark:border-amber-400/35 dark:bg-[#F5ECD9] dark:p-2 dark:shadow-[0_24px_70px_-15px_rgba(245,180,60,0.3)]"
          >
            <img
              src="/assets/aistudio/groupe_bouclier_logo__1__9ef26474.jpg"
              alt="Blason officiel du Groupe Bouclier — Laudare, Benedicere, Praedicare"
              referrerPolicy="no-referrer"
              className="h-60 w-60 rounded-xl object-contain sm:h-72 sm:w-72 md:h-80 md:w-80"
            />
          </motion.div>
        </motion.div>

        {/* Expanding Golden Ornamental Rule */}
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ delay: 0.75, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 mb-5 flex w-48 items-center justify-center gap-2 sm:w-64"
        >
          <span className="h-[2px] flex-1 bg-gradient-to-r from-transparent via-amber-600/75 to-amber-500 dark:via-amber-400/75 dark:to-amber-300" />
          <Sparkles className="h-4 w-4 text-amber-600 dark:text-amber-400" />
          <span className="h-[2px] flex-1 bg-gradient-to-l from-transparent via-amber-600/75 to-amber-500 dark:via-amber-400/75 dark:to-amber-300" />
        </motion.div>

        {/* Staggered Presentation Typography */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.95, duration: 0.6, ease: 'easeOut' }}
          className="text-xs font-extrabold tracking-[0.22em] text-amber-800 uppercase sm:text-sm dark:text-amber-300"
        >
          Présenté pour vous par
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.65, ease: 'easeOut' }}
          className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#1F2421] sm:text-4xl md:text-5xl dark:text-[#FAF5EB]"
        >
          le Groupe Bouclier
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.48, duration: 0.65, ease: 'easeOut' }}
          className="mt-2 font-display text-xl font-bold text-[#6E4F1D] sm:text-2xl dark:text-amber-200/95"
        >
          Notre-Dame de la Tramontane
        </motion.p>

        {/* Primary CTA + Auto-advance Progress Bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.75, duration: 0.55, ease: 'easeOut' }}
          className="mt-7 flex flex-col items-center gap-3.5"
        >
          <button
            type="button"
            onClick={onComplete}
            className="inline-flex h-12 items-center gap-2.5 rounded-xl bg-amber-600 px-6 text-sm font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-amber-700 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 sm:text-base dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
          >
            <span>Entrer dans la formation</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="flex flex-col items-center gap-1.5">
            <div className="h-1 w-44 overflow-hidden rounded-full bg-amber-900/15 dark:bg-amber-200/15">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: autoPaused ? undefined : 1 }}
                transition={{ duration: AUTO_ADVANCE_MS / 1000, ease: 'linear' }}
                className="h-full origin-left rounded-full bg-amber-600 dark:bg-amber-400"
              />
            </div>
            <span className="text-[11px] font-semibold text-[#6E6354] dark:text-[#98A6B5]">
              {autoPaused ? 'Clique pour entrer dans le portail' : 'Ouverture automatique du portail…'}
            </span>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
