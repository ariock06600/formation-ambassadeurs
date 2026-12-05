import { useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  CheckCircle2,
  Lightbulb,
  HelpCircle,
  Shield,
  AlertCircle,
  ArrowRight,
  Users,
  Sparkles,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  AMBASSADEUR_PAGES,
  ROLE_TRUTH_CHALLENGES,
  ENTRAIDE_CHAIN_STEPS,
} from '../data/ambassadeurContent';
import type { LightboxImage } from './ImageLightbox';

interface AmbassadeurViewProps {
  activeSubTab: 'guide' | 'defis';
  pagesRead: number[];
  roleQuizSolved: string[];
  onValidatePage: (pageNumber: number) => void;
  onSolveRoleTruth: (itemId: string) => void;
  onOpenLightbox: (image: LightboxImage, pageIndex?: number) => void;
  onSwitchSubTab: (tab: 'guide' | 'defis') => void;
  onBackToPortal: () => void;
}

const CHAIN_COLORS = {
  amber:
    'border-amber-300 bg-amber-50/85 text-amber-950 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-100',
  orange:
    'border-orange-300 bg-orange-50/85 text-orange-950 dark:border-orange-500/40 dark:bg-orange-500/15 dark:text-orange-100',
  sky: 'border-sky-300 bg-sky-50/85 text-sky-950 dark:border-sky-500/40 dark:bg-sky-500/15 dark:text-sky-100',
  navy: 'border-slate-300 bg-slate-900 text-slate-50 dark:border-sky-400/40 dark:bg-[#0D1B2E] dark:text-sky-50',
};

export function AmbassadeurView({
  activeSubTab,
  pagesRead,
  roleQuizSolved,
  onValidatePage,
  onSolveRoleTruth,
  onOpenLightbox,
  onSwitchSubTab,
  onBackToPortal,
}: AmbassadeurViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [wrongAttempt, setWrongAttempt] = useState<number | null>(null);
  const [roleErrors, setRoleErrors] = useState<Record<string, boolean>>({});

  const page = AMBASSADEUR_PAGES[currentIndex];
  const isMastered = pagesRead.includes(page.pageNumber);

  useEffect(() => {
    setSelectedOption(null);
    setWrongAttempt(null);
  }, [currentIndex]);

  useEffect(() => {
    if (activeSubTab !== 'guide') return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        return;
      }
      if (document.querySelector('[role="dialog"]')) return;
      if (e.key === 'ArrowLeft') {
        setCurrentIndex((prev) => (prev > 0 ? prev - 1 : AMBASSADEUR_PAGES.length - 1));
      } else if (e.key === 'ArrowRight') {
        setCurrentIndex((prev) => (prev < AMBASSADEUR_PAGES.length - 1 ? prev + 1 : 0));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeSubTab]);

  const goPrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : AMBASSADEUR_PAGES.length - 1));
  };

  const goNext = () => {
    setCurrentIndex((prev) => (prev < AMBASSADEUR_PAGES.length - 1 ? prev + 1 : 0));
  };

  const handleAnswerOption = (optionIndex: number) => {
    setSelectedOption(optionIndex);
    if (optionIndex === page.miniCheck.correctIndex) {
      setWrongAttempt(null);
      onValidatePage(page.pageNumber);
    } else {
      setWrongAttempt(optionIndex);
    }
  };

  const progressPercent = Math.round((pagesRead.length / AMBASSADEUR_PAGES.length) * 100);

  if (activeSubTab === 'defis') {
    return (
      <div className="space-y-10">
        {/* Header */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-sky-700 dark:text-sky-400">
              Mini-site Ambassadeur · Entraînement pratique
            </p>
            <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#1F2421] sm:text-4xl dark:text-[#F5F2EB]">
              La Chaîne de l’Entraide &amp; les Faux Rôles
            </h1>
            <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#4C5651] dark:text-[#B4C0CC]">
              Révise les 4 étapes de l’entraide, puis entraîne-toi à repérer ce qu’un élève ambassadeur fait vraiment et
              ce qu’il ne fait jamais !
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#E2D8C8] bg-white shadow-xs lg:col-span-5 dark:border-[#2C3747] dark:bg-[#1B232D]">
            <div className="flex items-center justify-between border-b border-[#EFE9DE] px-3.5 py-2 dark:border-[#283342]">
              <span className="text-xs font-bold text-[#4B5550] dark:text-[#A9B7C6]">
                Page 7 · Attention aux faux rôles !
              </span>
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    src: '/assets/ambassadeur/page-07.jpg',
                    alt: 'Page 7 : Attention aux faux rôles !',
                    caption: 'Guide Ambassadeur · Page 7 — Attention aux faux rôles !',
                  })
                }
                className="inline-flex h-8 items-center gap-1 rounded-lg px-2 text-xs font-semibold text-sky-700 hover:bg-sky-50 dark:text-sky-400 dark:hover:bg-sky-500/15"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Voir en grand</span>
              </button>
            </div>
            <div className="aspect-video w-full overflow-hidden bg-[#F2ECE1] dark:bg-[#10161D]">
              <img
                src="/assets/ambassadeur/page-07.jpg"
                alt="Illustration page 7 : Ce qu’est un ambassadeur et ce qu’il n’est jamais"
                referrerPolicy="no-referrer"
                onClick={() =>
                  onOpenLightbox({
                    src: '/assets/ambassadeur/page-07.jpg',
                    alt: 'Page 7 : Attention aux faux rôles !',
                    caption: 'Guide Ambassadeur · Page 7 — Attention aux faux rôles !',
                  })
                }
                className="h-full w-full cursor-zoom-in object-cover"
              />
            </div>
          </div>
        </section>

        {/* LA CHAÎNE DE L'ENTRAIDE */}
        <section aria-labelledby="chaine-entraide-titre" className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 id="chaine-entraide-titre" className="font-display text-2xl font-bold text-[#1F2421] dark:text-[#F5F2EB]">
                La Chaîne de l’Entraide en 4 étapes (Page 6)
              </h2>
              <p className="text-sm text-[#545E59] dark:text-[#9CAAB9]">
                À la fin de la chaîne, le problème est toujours confié aux adultes du Groupe Bouclier.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 dark:text-sky-400">
              <Users className="h-4 w-4" aria-hidden="true" />
              Toujours en équipe
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ENTRAIDE_CHAIN_STEPS.map((item) => (
              <div
                key={item.step}
                className={`flex flex-col justify-between gap-2 rounded-2xl border p-4 ${CHAIN_COLORS[item.color]}`}
              >
                <span className="text-xs font-extrabold tracking-wide uppercase opacity-80">Étape {item.step}</span>
                <h3 className="font-display text-xl font-extrabold">{item.title}</h3>
                <p className="text-sm leading-relaxed opacity-90">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* QUIZ VRAI OU FAUX RÔLE */}
        <section
          aria-labelledby="vrai-faux-role-titre"
          className="space-y-5 rounded-2xl border border-[#E2D8C8] bg-white p-5 shadow-sm sm:p-7 dark:border-[#2D3947] dark:bg-[#1B232D]"
        >
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-emerald-700 uppercase dark:text-emerald-400">
                <Shield className="h-4 w-4" aria-hidden="true" />
                <span>Défi interactif · Badge Bouclier d’Équipe</span>
              </div>
              <h2
                id="vrai-faux-role-titre"
                className="mt-1 font-display text-2xl font-bold text-[#1F2421] dark:text-[#F5F2EB]"
              >
                Vrai rôle ou Faux rôle de l’Ambassadeur ? (+15 pts par défi)
              </h2>
              <p className="mt-1 text-sm text-[#4E5853] dark:text-[#A9B7C6]">
                Lis chaque situation et décide si c’est le vrai rôle d’un élève ambassadeur ou un faux rôle à éviter.
              </p>
            </div>
            <span className="text-sm font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
              {roleQuizSolved.length} / {ROLE_TRUTH_CHALLENGES.length} réussis
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {ROLE_TRUTH_CHALLENGES.map((item) => {
              const solved = roleQuizSolved.includes(item.id);
              const hadError = roleErrors[item.id];
              return (
                <article
                  key={item.id}
                  className={`flex flex-col justify-between gap-4 rounded-xl border p-4 transition-colors ${
                    solved
                      ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-500/40 dark:bg-emerald-500/10'
                      : 'border-[#E7DFD3] bg-[#FAF7F2] dark:border-[#2C3747] dark:bg-[#141B23]'
                  }`}
                >
                  <div className="space-y-1.5">
                    <p className="text-xs font-bold text-[#606B65] dark:text-[#98A6B5]">{item.situation}</p>
                    <p className="text-sm font-semibold leading-relaxed text-[#1F2421] dark:text-[#F5F2EB]">
                      {item.action}
                    </p>
                  </div>

                  {solved ? (
                    <div className="flex items-start gap-2 rounded-lg bg-emerald-100/90 p-3 text-xs font-semibold text-emerald-950 dark:bg-emerald-500/20 dark:text-emerald-100">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-300"
                        aria-hidden="true"
                      />
                      <span>{item.explanation}</span>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => {
                            if (item.isTrueRole) {
                              setRoleErrors((prev) => ({ ...prev, [item.id]: false }));
                              onSolveRoleTruth(item.id);
                            } else {
                              setRoleErrors((prev) => ({ ...prev, [item.id]: true }));
                            }
                          }}
                          className="h-11 rounded-xl border border-emerald-400 bg-white px-3 text-sm font-bold text-emerald-800 transition-colors hover:bg-emerald-50 dark:border-emerald-500/50 dark:bg-[#1B232D] dark:text-emerald-300 dark:hover:bg-emerald-500/15"
                        >
                          Vrai rôle
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (!item.isTrueRole) {
                              setRoleErrors((prev) => ({ ...prev, [item.id]: false }));
                              onSolveRoleTruth(item.id);
                            } else {
                              setRoleErrors((prev) => ({ ...prev, [item.id]: true }));
                            }
                          }}
                          className="h-11 rounded-xl border border-rose-300 bg-white px-3 text-sm font-bold text-rose-800 transition-colors hover:bg-rose-50 dark:border-rose-500/45 dark:bg-[#1B232D] dark:text-rose-300 dark:hover:bg-rose-500/15"
                        >
                          Faux rôle
                        </button>
                      </div>
                      {hadError && (
                        <p className="flex items-center gap-1.5 text-xs font-semibold text-rose-700 dark:text-rose-300">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          Relis la page 7 : l’ambassadeur travaille en équipe, n’est ni chef ni justicier, et alerte les
                          adultes.
                        </p>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        {/* Visual Cards for Page 8 & Page 9 */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <article className="overflow-hidden rounded-2xl border border-[#E2D8C8] bg-white p-5 dark:border-[#2C3747] dark:bg-[#1B232D]">
            <div className="aspect-video w-full overflow-hidden rounded-xl border border-[#E7DFD3] bg-[#F2ECE1] dark:border-[#2C3747] dark:bg-[#10161D]">
              <img
                src="/assets/ambassadeur/page-08.jpg"
                alt="Ton réseau de sécurité : Le Groupe Bouclier et les autres ambassadeurs"
                referrerPolicy="no-referrer"
                onClick={() =>
                  onOpenLightbox({
                    src: '/assets/ambassadeur/page-08.jpg',
                    alt: 'Ton réseau de sécurité',
                    caption: 'Page 8 — Ton réseau de sécurité (Le Groupe Bouclier)',
                  })
                }
                className="h-full w-full cursor-zoom-in object-cover"
              />
            </div>
            <h3 className="mt-4 font-display text-xl font-bold text-[#1F2421] dark:text-[#F5F2EB]">
              Ton réseau de sécurité (Page 8)
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-[#4C5651] dark:text-[#B4C0CC]">
              Tu es entouré par tes coéquipiers ambassadeurs et soutenu par le Groupe Bouclier (directeur, maîtres et
              maîtresses formés pour agir).
            </p>
          </article>

          <article className="overflow-hidden rounded-2xl border border-[#E2D8C8] bg-white p-5 dark:border-[#2C3747] dark:bg-[#1B232D]">
            <div className="aspect-video w-full overflow-hidden rounded-xl border border-[#E7DFD3] bg-[#F2ECE1] dark:border-[#2C3747] dark:bg-[#10161D]">
              <img
                src="/assets/ambassadeur/page-09.jpg"
                alt="Tes Missions Bonus : créer des affiches, organiser la journée Non au harcèlement et présenter dans d’autres classes"
                referrerPolicy="no-referrer"
                onClick={() =>
                  onOpenLightbox({
                    src: '/assets/ambassadeur/page-09.jpg',
                    alt: 'Tes Missions Bonus : Créer et Inspirer',
                    caption: 'Page 9 — Tes Missions Bonus : Créer et Inspirer',
                  })
                }
                className="h-full w-full cursor-zoom-in object-cover"
              />
            </div>
            <h3 className="mt-4 font-display text-xl font-bold text-[#1F2421] dark:text-[#F5F2EB]">
              Tes Missions Bonus : Créer et Inspirer (Page 9)
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-[#4C5651] dark:text-[#B4C0CC]">
              Crée des affiches de prévention pour les couloirs, participe à la journée « Non au harcèlement » et viens
              présenter le rôle d’ambassadeur dans d’autres classes !
            </p>
          </article>
        </section>
      </div>
    );
  }

  // GUIDE SUB-TAB (10 illustrated pages)
  return (
    <div className="space-y-10">
      {/* Compact Header + Progress Bar */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="text-sm font-semibold text-sky-700 dark:text-sky-400">
            Mini-site 01 · Guide officiel approuvé par le Groupe Bouclier (CM1–CM2)
          </p>
          <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#1F2421] sm:text-4xl dark:text-[#F5F2EB]">
            Le rôle de l’élève Ambassadeur
          </h1>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#4C5651] dark:text-[#B4C0CC]">
            Feuillette les 10 pages du guide officiel pour découvrir comment devenir un pont entre les élèves et les
            adultes. Réponds au mini-défi de chaque page pour gagner 15 points !
          </p>
        </div>

        <div className="rounded-2xl border border-[#E7DFD3] bg-white p-4 shadow-xs lg:col-span-4 dark:border-[#2A3544] dark:bg-[#1B232D]">
          <div className="flex items-center justify-between text-sm font-semibold">
            <span className="text-[#3C4540] dark:text-[#D5DEE8]">Pages validées</span>
            <span className="tabular-nums text-sky-700 dark:text-sky-400">
              {pagesRead.length} / {AMBASSADEUR_PAGES.length} ({progressPercent}%)
            </span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Progression de lecture du guide Ambassadeur"
            className="mt-2.5 h-3 w-full overflow-hidden rounded-full bg-[#EFE9DE] dark:bg-[#2A3544]"
          >
            <div
              className="h-full rounded-full bg-sky-600 transition-all duration-300 dark:bg-sky-400"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </section>

      {/* Main Two-Zone Illustrated Booklet Stage (7 cols + 5 cols) */}
      <section aria-label="Lecteur du guide Ambassadeur" className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <div className="overflow-hidden rounded-2xl border border-[#E2D8C8] bg-white shadow-sm lg:col-span-7 dark:border-[#2D3947] dark:bg-[#1B232D]">
          <div className="flex items-center justify-between border-b border-[#EFE9DE] px-4 py-3 dark:border-[#283342]">
            <div className="flex items-center gap-2 text-sm font-bold text-[#2D3530] dark:text-[#E8EEF5]">
              <span>
                Page {page.pageNumber} / {AMBASSADEUR_PAGES.length}
              </span>
              <span className="text-[#8B948F] dark:text-[#6E7E90]">·</span>
              <span className="truncate font-semibold text-sky-700 dark:text-sky-400">{page.shortTitle}</span>
            </div>
            <button
              type="button"
              onClick={() =>
                onOpenLightbox(
                  {
                    src: page.imageSrc,
                    alt: page.imageAlt,
                    caption: `Guide Ambassadeur · Page ${page.pageNumber} — ${page.title}`,
                  },
                  currentIndex
                )
              }
              className="flex h-10 items-center gap-1.5 rounded-lg border border-[#E2D8C8] bg-[#FAF7F2] px-3 text-xs font-semibold text-[#2D3530] transition-colors hover:border-sky-400 hover:bg-sky-50 dark:border-[#324052] dark:bg-[#141B23] dark:text-[#E2E8F0] dark:hover:border-sky-400/60"
            >
              <Maximize2 className="h-4 w-4" aria-hidden="true" />
              <span>Agrandir</span>
            </button>
          </div>

          <div className="relative aspect-video w-full overflow-hidden bg-[#F2ECE1] dark:bg-[#0F141A]">
            <AnimatePresence mode="wait">
              <motion.img
                key={page.pageNumber}
                src={page.imageSrc}
                alt={page.imageAlt}
                referrerPolicy="no-referrer"
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.24, ease: 'easeOut' }}
                onClick={() =>
                  onOpenLightbox(
                    {
                      src: page.imageSrc,
                      alt: page.imageAlt,
                      caption: `Guide Ambassadeur · Page ${page.pageNumber} — ${page.title}`,
                    },
                    currentIndex
                  )
                }
                className="h-full w-full cursor-zoom-in object-cover"
              />
            </AnimatePresence>
          </div>

          {/* Slide Playback Controls */}
          <div className="grid grid-cols-2 items-center gap-2.5 border-t border-[#EFE9DE] bg-[#FAF7F2] px-3 py-3 sm:flex sm:justify-between sm:px-4 dark:border-[#283342] dark:bg-[#151C24]">
            <button
              type="button"
              onClick={goPrev}
              className="flex h-11 items-center justify-center gap-1.5 rounded-xl border border-[#DFD5C5] bg-white px-3 text-sm font-semibold text-[#1F2421] transition-colors hover:border-sky-400 hover:bg-sky-50 sm:px-4 dark:border-[#324052] dark:bg-[#1B232D] dark:text-[#F5F2EB] dark:hover:bg-[#232E3B]"
            >
              <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="sm:hidden">Précédente</span>
              <span className="hidden sm:inline">Page précédente</span>
            </button>

            <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
              {AMBASSADEUR_PAGES.map((p, idx) => (
                <button
                  key={p.pageNumber}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Aller à la page ${p.pageNumber}`}
                  className={`h-2.5 rounded-full transition-all ${
                    idx === currentIndex
                      ? 'w-7 bg-sky-600 dark:bg-sky-400'
                      : pagesRead.includes(p.pageNumber)
                        ? 'w-2.5 bg-emerald-500 dark:bg-emerald-400'
                        : 'w-2.5 bg-[#D4C9B8] hover:bg-sky-300 dark:bg-[#3A485B]'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={goNext}
              className="flex h-11 items-center justify-center gap-1.5 rounded-xl bg-sky-700 px-3 text-sm font-bold text-white shadow-xs transition-colors hover:bg-sky-800 sm:px-4 dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300"
            >
              <span className="sm:hidden">Suivante</span>
              <span className="hidden sm:inline">Page suivante</span>
              <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Right Zone (5 cols): Concept Deck + Mini-Défi */}
        <article className="flex flex-col gap-5 rounded-2xl border border-[#E2D8C8] bg-white p-5 shadow-sm sm:p-6 lg:col-span-5 dark:border-[#2D3947] dark:bg-[#1B232D]">
          <AnimatePresence mode="wait">
            <motion.div
              key={page.pageNumber}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold tracking-wide text-sky-700 uppercase dark:text-sky-400">
                    Mission {page.pageNumber} / 10
                  </span>
                  {isMastered && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      Page validée (+15 pts)
                    </span>
                  )}
                </div>
                <h2 className="mt-1 font-display text-2xl font-bold text-[#1F2421] dark:text-[#F5F2EB]">
                  {page.title}
                </h2>
                <p className="mt-1 text-sm font-medium text-[#5E6963] dark:text-[#9AA8B7]">{page.subtitle}</p>
              </div>

              <p className="text-base leading-relaxed text-[#2D3530] dark:text-[#DDE5EE]">{page.summary}</p>

              {/* Essential Takeaway Box */}
              <div className="rounded-xl border border-amber-200 bg-amber-50/90 p-4 dark:border-amber-500/30 dark:bg-amber-500/10">
                <div className="flex items-start gap-3">
                  <Lightbulb
                    className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-bold tracking-wide text-amber-800 uppercase dark:text-amber-300">
                      L’essentiel à retenir
                    </p>
                    <p className="mt-1 text-sm font-medium leading-relaxed text-amber-950 dark:text-amber-100">
                      {page.keySecret}
                    </p>
                  </div>
                </div>
              </div>

              {/* Mini-Défi de la page */}
              <div className="rounded-xl border border-[#E7DFD3] bg-[#FAF7F2] p-4 dark:border-[#2C3747] dark:bg-[#141B23]">
                <div className="flex items-center gap-2 text-sm font-bold text-[#1F2421] dark:text-[#F5F2EB]">
                  <HelpCircle className="h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                  <span>Mini-défi Ambassadeur (+15 pts)</span>
                </div>
                <p className="mt-2 text-sm font-semibold text-[#2E3631] dark:text-[#E2E8F0]">
                  {page.miniCheck.question}
                </p>

                <div className="mt-3 grid grid-cols-1 gap-2">
                  {page.miniCheck.options.map((opt, idx) => {
                    const isCorrectChoice = idx === page.miniCheck.correctIndex;
                    const isSelectedCorrect = (selectedOption === idx && isCorrectChoice) || (isMastered && isCorrectChoice);
                    const isWrongChoice = wrongAttempt === idx;

                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleAnswerOption(idx)}
                        className={`min-h-[44px] rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                          isSelectedCorrect
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-400 dark:bg-emerald-500/20 dark:text-emerald-100'
                            : isWrongChoice
                              ? 'border-rose-400 bg-rose-50 text-rose-950 dark:border-rose-400 dark:bg-rose-500/20 dark:text-rose-100'
                              : 'border-[#DDD3C3] bg-white text-[#232A26] hover:border-sky-400 hover:bg-sky-50/60 dark:border-[#324052] dark:bg-[#1B232D] dark:text-[#E6EDF5] dark:hover:border-sky-400/60'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {wrongAttempt !== null && (
                  <p className="mt-2.5 text-xs font-semibold text-rose-700 dark:text-rose-300">
                    Presque ! Relis bien le rôle de l’ambassadeur et essaie une autre réponse.
                  </p>
                )}

                {(isMastered || selectedOption === page.miniCheck.correctIndex) && (
                  <div className="mt-3 flex items-start gap-2 rounded-lg bg-emerald-100/80 p-3 text-xs font-semibold text-emerald-950 dark:bg-emerald-500/20 dark:text-emerald-100">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-300" aria-hidden="true" />
                    <span>{page.miniCheck.feedback}</span>
                  </div>
                )}
              </div>

              {(page.pageNumber === 7 || page.pageNumber === 10) && (
                <button
                  type="button"
                  onClick={() => onSwitchSubTab('defis')}
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 text-sm font-bold text-white transition hover:bg-emerald-700 dark:bg-emerald-400 dark:text-slate-950"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>Faire le défi « Vrai ou Faux rôle ? »</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}

              {page.pageNumber === 10 && (
                <button
                  type="button"
                  onClick={onBackToPortal}
                  className="flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-[#DDD3C3] bg-[#FAF7F2] px-4 text-xs font-bold text-[#2A322D] transition hover:border-amber-400 dark:border-[#324052] dark:bg-[#141B23] dark:text-[#DCE4EE]"
                >
                  <span>Retourner au portail des formations</span>
                </button>
              )}
            </motion.div>
          </AnimatePresence>
        </article>
      </section>

      {/* Complete 10-Page CSS Grid Gallery */}
      <section aria-labelledby="galerie-ambassadeur-titre" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2
              id="galerie-ambassadeur-titre"
              className="font-display text-2xl font-bold text-[#1F2421] dark:text-[#F5F2EB]"
            >
              Toutes les 10 pages du Guide de l’Ambassadeur
            </h2>
            <p className="text-sm text-[#545E59] dark:text-[#9CAAB9]">
              Clique sur une illustration pour ouvrir directement la page correspondante.
            </p>
          </div>
          <span className="text-xs font-semibold text-[#5E6963] dark:text-[#9AA8B7]">
            10 illustrations officielles · Groupe Bouclier
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {AMBASSADEUR_PAGES.map((item, idx) => {
            const active = idx === currentIndex;
            const done = pagesRead.includes(item.pageNumber);
            return (
              <button
                key={item.pageNumber}
                type="button"
                onClick={() => {
                  setCurrentIndex(idx);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                aria-current={active ? 'true' : undefined}
                className={`group flex flex-col overflow-hidden rounded-xl border text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                  active
                    ? 'border-sky-600 bg-sky-50/70 ring-2 ring-sky-400/50 dark:border-sky-400 dark:bg-sky-500/15'
                    : 'border-[#E2D8C8] bg-white hover:-translate-y-0.5 hover:border-sky-400 hover:shadow-md dark:border-[#2C3747] dark:bg-[#1B232D] dark:hover:border-sky-400/70'
                }`}
              >
                <div className="relative aspect-video w-full overflow-hidden bg-[#EFE9DE] dark:bg-[#10161D]">
                  <img
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                  />
                  {done && (
                    <span
                      title="Page validée"
                      className="absolute top-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600 text-white shadow-sm dark:bg-emerald-400 dark:text-slate-950"
                    >
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    </span>
                  )}
                </div>
                <div className="p-2.5">
                  <p className="text-xs font-bold text-sky-700 dark:text-sky-400">Page {item.pageNumber}</p>
                  <p className="mt-0.5 text-sm font-semibold leading-snug text-[#1F2421] dark:text-[#F5F2EB]">
                    {item.shortTitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
