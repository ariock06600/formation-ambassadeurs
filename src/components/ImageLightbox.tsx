import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export interface LightboxImage {
  src: string;
  alt: string;
  caption?: string;
}

interface ImageLightboxProps {
  image: LightboxImage | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

export function ImageLightbox({ image, onClose, onPrev, onNext }: ImageLightboxProps) {
  useEffect(() => {
    if (!image) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext) onNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [image, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {image && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={image.caption || image.alt}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/88 p-4 backdrop-blur-xs sm:p-6"
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-slate-800 px-4 py-3 text-slate-100">
              <p className="truncate text-sm font-semibold sm:text-base">{image.caption || image.alt}</p>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fermer l’image agrandie"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-800 text-slate-200 transition-colors hover:bg-slate-700 hover:text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center overflow-auto bg-slate-950 p-2 sm:p-4">
              {onPrev && (
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Page précédente"
                  className="absolute left-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-slate-900/90 text-white shadow-md transition hover:bg-amber-500 hover:text-slate-950"
                >
                  <ChevronLeft className="h-6 w-6" aria-hidden="true" />
                </button>
              )}

              <img
                src={image.src}
                alt={image.alt}
                referrerPolicy="no-referrer"
                className="max-h-[78vh] w-auto max-w-full rounded-lg object-contain"
              />

              {onNext && (
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Page suivante"
                  className="absolute right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-slate-900/90 text-white shadow-md transition hover:bg-amber-500 hover:text-slate-950"
                >
                  <ChevronRight className="h-6 w-6" aria-hidden="true" />
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
