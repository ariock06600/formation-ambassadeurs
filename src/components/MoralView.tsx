import { useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  CheckCircle2,
  Lightbulb,
  HelpCircle,
  Search,
  ShieldPlus,
  Heart,
  AlertCircle,
  ArrowRight,
  Sparkles,
  CheckSquare,
  Square,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MORAL_PAGES,
  MORAL_TRAP_QUADS,
  TRAP_DETECTOR_CHALLENGES,
  EMERGENCY_CODE_CHALLENGES,
  ALLIANCE_PLEDGE_ITEMS,
} from '../data/moralContent';
import type { LightboxImage } from './ImageLightbox';

interface MoralViewProps {
  activeSubTab: 'guide' | 'pieges';
  pagesRead: number[];
  quizSolved: string[];
  allianceSigned: boolean;
  allianceName: string;
  onValidatePage: (pageNumber: number) => void;
  onSolveQuiz: (itemId: string) => void;
  onSignAlliance: (studentName: string) => void;
  onOpenLightbox: (image: LightboxImage, pageIndex?: number) => void;
  onSwitchSubTab: (tab: 'guide' | 'pieges') => void;
  onBackToPortal: () => void;
}

const QUAD_STYLES = {
  rose: 'border-rose-300 bg-rose-50/85 text-rose-950 dark:border-rose-500/40 dark:bg-rose-500/15 dark:text-rose-100',
  amber:
    'border-amber-300 bg-amber-50/85 text-amber-950 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-100',
  violet:
    'border-violet-300 bg-violet-50/85 text-violet-950 dark:border-violet-500/40 dark:bg-violet-500/15 dark:text-violet-100',
  teal: 'border-teal-300 bg-teal-50/85 text-teal-950 dark:border-teal-500/40 dark:bg-teal-500/15 dark:text-teal-100',
};

export function MoralView({
  activeSubTab,
  pagesRead,
  quizSolved,
  allianceSigned,
  allianceName,
  onValidatePage,
  onSolveQuiz,
  onSignAlliance,
  onOpenLightbox,
  onSwitchSubTab,
  onBackToPortal,
}: MoralViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [wrongAttempt, setWrongAttempt] = useState<number | null>(null);

  // Interactive states for "Pièges & Urgence" tab
  const [trapErrors, setTrapErrors] = useState<Record<string, boolean>>({});
  const [emergencyWrong, setEmergencyWrong] = useState<Record<string, number | null>>({});
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>(() =>
    allianceSigned ? { ma1: true, ma2: true, ma3: true } : ({} as Record<string, boolean>)
  );
  const [studentName, setStudentName] = useState(allianceName);

  const page = MORAL_PAGES[currentIndex];
  const isMastered = pagesRead.includes(page.pageNumber);

  useEffect(() => {
    setSelectedOption(null);
    setWrongAttempt(null);
  }, [currentIndex]);

  useEffect(() => {
    if (allianceSigned) {
      setCheckedItems({ ma1: true, ma2: true, ma3: true });
      if (allianceName && !studentName) setStudentName(allianceName);
    }
  }, [allianceSigned, allianceName, studentName]);

  useEffect(() => {
    if (activeSubTab !== 'guide') return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        return;
      }
      if (document.querySelector('[role="dialog"]')) return;
      if (e.key === 'ArrowLeft') {
        setCurrentIndex((prev) => (prev > 0 ? prev - 1 : MORAL_PAGES.length - 1));
      } else if (e.key === 'ArrowRight') {
        setCurrentIndex((prev) => (prev < MORAL_PAGES.length - 1 ? prev + 1 : 0));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeSubTab]);

  const goPrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : MORAL_PAGES.length - 1));
  };

  const goNext = () => {
    setCurrentIndex((prev) => (prev < MORAL_PAGES.length - 1 ? prev + 1 : 0));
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

  const progressPercent = Math.round((pagesRead.length / MORAL_PAGES.length) * 100);
  const allAllianceChecked = ALLIANCE_PLEDGE_ITEMS.every((item) => Boolean(checkedItems[item.id]));

  if (activeSubTab === 'pieges') {
    const trapSolvedCount = TRAP_DETECTOR_CHALLENGES.filter((c) => quizSolved.includes(c.id)).length;
    const emergencySolvedCount = EMERGENCY_CODE_CHALLENGES.filter((c) => quizSolved.includes(c.id)).length;

    return (
      <div className="space-y-10">
        {/* Header */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-teal-700 dark:text-teal-400">
              Mini-site Harcèlement Moral · Atelier Pièges, Code d’Urgence &amp; Alliance
            </p>
            <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#1F2421] sm:text-4xl dark:text-[#F5F2EB]">
              Détecter les Pièges &amp; Code d’Urgence
            </h1>
            <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#4C5651] dark:text-[#B4C0CC]">
              Repère la violence invisible (évidente ou discrète), applique le Code d’Urgence en sécurité et rejoins
              l’Alliance pour une école respectueuse&nbsp;!
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#E2D8C8] bg-white shadow-xs lg:col-span-5 dark:border-[#2C3747] dark:bg-[#1B232D]">
            <div className="flex items-center justify-between border-b border-[#EFE9DE] px-3.5 py-2 dark:border-[#283342]">
              <span className="text-xs font-bold text-[#4B5550] dark:text-[#A9B7C6]">
                Page 8 · Code d’Urgence : Agir en Sécurité
              </span>
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    src: '/assets/moral/page-08.jpg',
                    alt: 'Page 8 : Code d’Urgence — Risqué : Alerter, Sûr : Stopper, Dans tous les cas : Protéger',
                    caption: 'Harcèlement Moral · Page 8 — Code d’Urgence',
                  })
                }
                className="inline-flex h-8 items-center gap-1 rounded-lg px-2 text-xs font-semibold text-teal-700 hover:bg-teal-50 dark:text-teal-400 dark:hover:bg-teal-500/15"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Voir en grand</span>
              </button>
            </div>
            <div className="aspect-video w-full overflow-hidden bg-[#F2ECE1] dark:bg-[#10161D]">
              <img
                src="/assets/moral/page-08.jpg"
                alt="Code d’Urgence : Alerter si c’est risqué, Stopper si c’est sûr, Protéger dans tous les cas"
                referrerPolicy="no-referrer"
                onClick={() =>
                  onOpenLightbox({
                    src: '/assets/moral/page-08.jpg',
                    alt: 'Page 8 : Code d’Urgence — Risqué : Alerter, Sûr : Stopper, Dans tous les cas : Protéger',
                    caption: 'Harcèlement Moral · Page 8 — Code d’Urgence',
                  })
                }
                className="h-full w-full cursor-zoom-in object-cover"
              />
            </div>
          </div>
        </section>

        {/* MÉMO PAGE 3 : LA MATRICE DES 4 PIÈGES */}
        <section aria-labelledby="matrice-pieges-titre" className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 id="matrice-pieges-titre" className="font-display text-2xl font-bold text-[#1F2421] dark:text-[#F5F2EB]">
                Les 4 pièges du harcèlement moral (Page 3)
              </h2>
              <p className="text-sm text-[#545E59] dark:text-[#9CAAB9]">
                Certaines attaques se voient tout de suite, d’autres se cachent dans le silence ou le chantage.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 dark:text-teal-400">
              <Search className="h-4 w-4" aria-hidden="true" />
              Allume ton radar
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MORAL_TRAP_QUADS.map((quad) => (
              <div
                key={quad.id}
                className={`flex flex-col justify-between gap-2 rounded-2xl border p-4 ${QUAD_STYLES[quad.accent]}`}
              >
                <div className="flex items-center justify-between gap-1 text-[11px] font-extrabold tracking-wide uppercase opacity-80">
                  <span>{quad.visibility}</span>
                  <span>· {quad.channel}</span>
                </div>
                <h3 className="font-display text-lg font-extrabold">{quad.title}</h3>
                <p className="text-xs leading-relaxed opacity-90">{quad.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* DÉFI 1 : ÉVIDENT OU DISCRET ? (Pages 3 & 4) */}
        <section
          aria-labelledby="defi-pieges-titre"
          className="space-y-5 rounded-2xl border border-[#E2D8C8] bg-white p-5 shadow-sm sm:p-7 dark:border-[#2D3947] dark:bg-[#1B232D]"
        >
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-teal-700 uppercase dark:text-teal-400">
                <Search className="h-4 w-4" aria-hidden="true" />
                <span>Défi Détecteur · Pages 3 &amp; 4</span>
              </div>
              <h2 id="defi-pieges-titre" className="mt-1 font-display text-2xl font-bold text-[#1F2421] dark:text-[#F5F2EB]">
                Piège Évident (Visible) ou Piège Discret (Caché) ? (+15 pts)
              </h2>
              <p className="mt-1 text-sm text-[#4E5853] dark:text-[#A9B7C6]">
                Analyse chaque situation et repère si le harcèlement moral est visible ou caché.
              </p>
            </div>
            <span className="text-sm font-bold tabular-nums text-teal-700 dark:text-teal-400">
              {trapSolvedCount} / {TRAP_DETECTOR_CHALLENGES.length} réussies
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {TRAP_DETECTOR_CHALLENGES.map((item) => {
              const solved = quizSolved.includes(item.id);
              const hadError = trapErrors[item.id];
              return (
                <article
                  key={item.id}
                  className={`flex flex-col justify-between gap-4 rounded-xl border p-4 transition-colors ${
                    solved
                      ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-500/40 dark:bg-emerald-500/10'
                      : 'border-[#E7DFD3] bg-[#FAF7F2] dark:border-[#2C3747] dark:bg-[#141B23]'
                  }`}
                >
                  <p className="text-sm font-bold leading-relaxed text-[#1F2421] dark:text-[#F5F2EB]">
                    {item.situation}
                  </p>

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
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        <button
                          type="button"
                          onClick={() => {
                            if (!item.isDiscreet) {
                              setTrapErrors((prev) => ({ ...prev, [item.id]: false }));
                              onSolveQuiz(item.id);
                            } else {
                              setTrapErrors((prev) => ({ ...prev, [item.id]: true }));
                            }
                          }}
                          className="h-11 rounded-xl border border-rose-400 bg-white px-3 text-sm font-bold text-rose-800 transition-colors hover:bg-rose-50 dark:border-rose-500/50 dark:bg-[#1B232D] dark:text-rose-300 dark:hover:bg-rose-500/15"
                        >
                          Évident (Visible)
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (item.isDiscreet) {
                              setTrapErrors((prev) => ({ ...prev, [item.id]: false }));
                              onSolveQuiz(item.id);
                            } else {
                              setTrapErrors((prev) => ({ ...prev, [item.id]: true }));
                            }
                          }}
                          className="h-11 rounded-xl border border-teal-500 bg-white px-3 text-sm font-bold text-teal-800 transition-colors hover:bg-teal-50 dark:border-teal-400/60 dark:bg-[#1B232D] dark:text-teal-300 dark:hover:bg-teal-500/15"
                        >
                          Discret (Caché)
                        </button>
                      </div>
                      {hadError && (
                        <p className="flex items-center gap-1.5 text-xs font-semibold text-rose-700 dark:text-rose-300">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          Indice : insultes et critiques à voix haute sont évidentes ; chantage et exclusion sont
                          discrets !
                        </p>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        {/* DÉFI 2 : CODE D'URGENCE & MOTS QUI GUÉRISSENT (Pages 8 & 9) */}
        <section
          aria-labelledby="defi-urgence-titre"
          className="space-y-5 rounded-2xl border border-[#E2D8C8] bg-white p-5 shadow-sm sm:p-7 dark:border-[#2D3947] dark:bg-[#1B232D]"
        >
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-amber-700 uppercase dark:text-amber-400">
                <ShieldPlus className="h-4 w-4" aria-hidden="true" />
                <span>Défi Code d’Urgence &amp; Soutien · Pages 8 &amp; 9</span>
              </div>
              <h2
                id="defi-urgence-titre"
                className="mt-1 font-display text-2xl font-bold text-[#1F2421] dark:text-[#F5F2EB]"
              >
                Choisis le bon réflexe et les Mots qui Guérissent (+15 pts)
              </h2>
              <p className="mt-1 text-sm text-[#4E5853] dark:text-[#A9B7C6]">
                Rappel : Risqué → <strong>ALERTER</strong> · Sûr → <strong>STOPPER</strong> · Dans tous les cas →{' '}
                <strong>PROTÉGER</strong>.
              </p>
            </div>
            <span className="text-sm font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
              {emergencySolvedCount} / {EMERGENCY_CODE_CHALLENGES.length} réussis
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {EMERGENCY_CODE_CHALLENGES.map((sc) => {
              const solved = quizSolved.includes(sc.id);
              const wrongIdx = emergencyWrong[sc.id] ?? null;

              return (
                <article
                  key={sc.id}
                  className={`flex flex-col justify-between gap-4 rounded-xl border p-4 sm:p-5 ${
                    solved
                      ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-500/40 dark:bg-emerald-500/10'
                      : 'border-[#E7DFD3] bg-[#FAF7F2] dark:border-[#2C3747] dark:bg-[#141B23]'
                  }`}
                >
                  <div className="space-y-1.5">
                    <span className="text-xs font-bold text-teal-700 dark:text-teal-400">{sc.contextLabel}</span>
                    <p className="text-sm font-bold leading-relaxed text-[#1F2421] dark:text-[#F5F2EB]">{sc.scene}</p>
                  </div>

                  <div className="grid grid-cols-1 gap-2">
                    {sc.options.map((opt, idx) => {
                      const isCorrect = idx === sc.correctIndex;
                      const showGreen = solved && isCorrect;
                      const showRed = !solved && wrongIdx === idx;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            if (isCorrect) {
                              setEmergencyWrong((prev) => ({ ...prev, [sc.id]: null }));
                              onSolveQuiz(sc.id);
                            } else {
                              setEmergencyWrong((prev) => ({ ...prev, [sc.id]: idx }));
                            }
                          }}
                          className={`min-h-[44px] rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                            showGreen
                              ? 'border-emerald-500 bg-emerald-100/90 text-emerald-950 dark:border-emerald-400 dark:bg-emerald-500/20 dark:text-emerald-100'
                              : showRed
                                ? 'border-rose-400 bg-rose-50 text-rose-950 dark:border-rose-400 dark:bg-rose-500/20 dark:text-rose-100'
                                : 'border-[#DDD3C3] bg-white text-[#232A26] hover:border-teal-500 hover:bg-teal-50/60 dark:border-[#324052] dark:bg-[#1B232D] dark:text-[#E6EDF5] dark:hover:border-teal-400/60'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {wrongIdx !== null && !solved && (
                    <p className="text-xs font-semibold text-rose-700 dark:text-rose-300">
                      Presque ! Pense au Code d’Urgence (sécurité avant tout) et aux Mots qui Guérissent sans forcer.
                    </p>
                  )}

                  {solved && (
                    <div className="flex items-start gap-2 rounded-lg bg-emerald-100/90 p-3 text-xs font-semibold text-emerald-950 dark:bg-emerald-500/20 dark:text-emerald-100">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-300"
                        aria-hidden="true"
                      />
                      <span>{sc.feedback}</span>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        {/* PAGE 10 — L'ALLIANCE : ENSEMBLE POUR UNE ÉCOLE RESPECTUEUSE */}
        <section
          aria-labelledby="alliance-respect-titre"
          className="grid grid-cols-1 gap-6 rounded-2xl border border-teal-300 bg-teal-50/65 p-5 shadow-sm sm:p-7 lg:grid-cols-12 lg:items-center dark:border-teal-500/40 dark:bg-[#1B232D]"
        >
          <div className="space-y-4 lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-teal-800 uppercase dark:text-teal-400">
              <Heart className="h-4 w-4" aria-hidden="true" />
              <span>Page 10 · L’Alliance à 4 Pièces (+30 pts)</span>
            </div>
            <h2
              id="alliance-respect-titre"
              className="font-display text-2xl font-extrabold text-[#1F2421] sm:text-3xl dark:text-[#F5F2EB]"
            >
              Prêt(e) à rejoindre l’Alliance de l’Empathie&nbsp;?
            </h2>
            <p className="text-sm leading-relaxed text-[#4C5651] dark:text-[#B4C0CC]">
              Coche les 3 promesses du Gardien de la Bienveillance et inscris ton prénom pour unir tes forces avec les
              enseignants, les parents et toute la communauté.
            </p>

            <div className="space-y-2.5">
              {ALLIANCE_PLEDGE_ITEMS.map((item) => {
                const checked = Boolean(checkedItems[item.id]);
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    onClick={() => setCheckedItems((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                    className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-colors ${
                      checked
                        ? 'border-emerald-500 bg-emerald-50/90 dark:border-emerald-400 dark:bg-emerald-500/15'
                        : 'border-[#E2D8C8] bg-white hover:border-teal-500 dark:border-[#324052] dark:bg-[#141B23]'
                    }`}
                  >
                    {checked ? (
                      <CheckSquare
                        className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                    ) : (
                      <Square className="mt-0.5 h-5 w-5 shrink-0 text-[#7A8580] dark:text-[#8E9CAC]" aria-hidden="true" />
                    )}
                    <div>
                      <p className="text-sm font-bold text-[#1F2421] dark:text-[#F5F2EB]">{item.title}</p>
                      <p className="mt-0.5 text-xs text-[#545E59] dark:text-[#9CAAB9]">{item.detail}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!allAllianceChecked) return;
                onSignAlliance(studentName);
              }}
              className="flex flex-col gap-3 pt-1 sm:flex-row"
            >
              <label htmlFor="moral-alliance-name" className="sr-only">
                Ton prénom pour rejoindre l’Alliance contre le harcèlement moral
              </label>
              <input
                id="moral-alliance-name"
                type="text"
                maxLength={40}
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Écris ton prénom (ex : Bilal, Emma…)"
                className="h-11 flex-1 rounded-xl border border-[#D8CCB8] bg-white px-4 text-sm font-medium text-[#1F2421] placeholder:text-[#7D8782] focus:border-teal-600 focus:outline-none dark:border-[#324052] dark:bg-[#141B23] dark:text-[#F5F2EB]"
              />
              <button
                type="submit"
                disabled={!allAllianceChecked}
                className={`flex h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold transition-colors ${
                  allAllianceChecked
                    ? 'bg-teal-700 text-white hover:bg-teal-800 dark:bg-teal-400 dark:text-slate-950 dark:hover:bg-teal-300'
                    : 'cursor-not-allowed bg-[#DDD5C7] text-[#6B7570] dark:bg-[#263140] dark:text-[#788799]'
                }`}
              >
                <Heart className="h-4 w-4" aria-hidden="true" />
                <span>{allianceSigned ? 'Mettre à jour mon prénom' : 'Rejoindre l’Alliance (+30 pts)'}</span>
              </button>
            </form>

            {allianceSigned && (
              <div className="flex items-center gap-2.5 rounded-xl border border-emerald-400 bg-emerald-100/90 p-3.5 text-sm font-bold text-emerald-950 dark:border-emerald-500/40 dark:bg-emerald-500/20 dark:text-emerald-100">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-300" aria-hidden="true" />
                <span>
                  Bienvenue dans l’Alliance, <strong>{allianceName || 'Pilier de l’Alliance'}</strong> ! L’empathie est
                  notre plus grande force !
                </span>
              </div>
            )}
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#E2D8C8] bg-white shadow-xs lg:col-span-5 dark:border-[#2C3747] dark:bg-[#141B23]">
            <div className="aspect-video w-full overflow-hidden bg-[#F2ECE1] dark:bg-[#10161D]">
              <img
                src="/assets/moral/page-10.jpg"
                alt="Page 10 : L’Alliance Ensemble pour une École Respectueuse — Élèves, Enseignants, Parents et Communauté"
                referrerPolicy="no-referrer"
                onClick={() =>
                  onOpenLightbox({
                    src: '/assets/moral/page-10.jpg',
                    alt: 'Page 10 : L’Alliance Ensemble pour une École Respectueuse',
                    caption: 'Harcèlement Moral · Page 10 — L’Alliance',
                  })
                }
                className="h-full w-full cursor-zoom-in object-cover"
              />
            </div>
            <div className="flex items-center justify-between px-4 py-2.5 text-xs font-semibold text-[#545E59] dark:text-[#9CAAB9]">
              <span>Guide Officiel · Page 10</span>
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    src: '/assets/moral/page-10.jpg',
                    alt: 'Page 10 : L’Alliance Ensemble pour une École Respectueuse',
                    caption: 'Harcèlement Moral · Page 10 — L’Alliance',
                  })
                }
                className="font-bold text-teal-700 hover:underline dark:text-teal-400"
              >
                Voir en grand
              </button>
            </div>
          </div>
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
          <p className="text-sm font-semibold text-teal-700 dark:text-teal-400">
            Mini-site 06 · Le guide officiel contre le harcèlement moral (CM1–CM2)
          </p>
          <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#1F2421] sm:text-4xl dark:text-[#F5F2EB]">
            Stopper le Harcèlement Moral
          </h1>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#4C5651] dark:text-[#B4C0CC]">
            Explore les 10 pages du guide pour démasquer la violence invisible, comprendre l’onde de choc, utiliser le
            Code d’Urgence et offrir les mots qui guérissent. Valide chaque mini-défi pour gagner 15 points&nbsp;!
          </p>
        </div>

        <div className="rounded-2xl border border-[#E7DFD3] bg-white p-4 shadow-xs lg:col-span-4 dark:border-[#2A3544] dark:bg-[#1B232D]">
          <div className="flex items-center justify-between text-sm font-semibold">
            <span className="text-[#3C4540] dark:text-[#D5DEE8]">Pages validées</span>
            <span className="tabular-nums text-teal-700 dark:text-teal-400">
              {pagesRead.length} / {MORAL_PAGES.length} ({progressPercent}%)
            </span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Progression de lecture du guide Harcèlement Moral"
            className="mt-2.5 h-3 w-full overflow-hidden rounded-full bg-[#EFE9DE] dark:bg-[#2A3544]"
          >
            <div
              className="h-full rounded-full bg-teal-600 transition-all duration-300 dark:bg-teal-400"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </section>

      {/* Main Two-Zone Illustrated Booklet Stage (7 cols + 5 cols) */}
      <section aria-label="Lecteur du guide Harcèlement Moral" className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <div className="overflow-hidden rounded-2xl border border-[#E2D8C8] bg-white shadow-sm lg:col-span-7 dark:border-[#2D3947] dark:bg-[#1B232D]">
          <div className="flex items-center justify-between border-b border-[#EFE9DE] px-4 py-3 dark:border-[#283342]">
            <div className="flex items-center gap-2 text-sm font-bold text-[#2D3530] dark:text-[#E8EEF5]">
              <span>
                Page {page.pageNumber} / {MORAL_PAGES.length}
              </span>
              <span className="text-[#8B948F] dark:text-[#6E7E90]">·</span>
              <span className="truncate font-semibold text-teal-700 dark:text-teal-400">{page.shortTitle}</span>
            </div>
            <button
              type="button"
              onClick={() =>
                onOpenLightbox(
                  {
                    src: page.imageSrc,
                    alt: page.imageAlt,
                    caption: `Harcèlement Moral · Page ${page.pageNumber} — ${page.title}`,
                  },
                  currentIndex
                )
              }
              className="flex h-10 items-center gap-1.5 rounded-lg border border-[#E2D8C8] bg-[#FAF7F2] px-3 text-xs font-semibold text-[#2D3530] transition-colors hover:border-teal-500 hover:bg-teal-50 dark:border-[#324052] dark:bg-[#141B23] dark:text-[#E2E8F0] dark:hover:border-teal-400/60"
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
                      caption: `Harcèlement Moral · Page ${page.pageNumber} — ${page.title}`,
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
              className="flex h-11 items-center justify-center gap-1.5 rounded-xl border border-[#DFD5C5] bg-white px-3 text-sm font-semibold text-[#1F2421] transition-colors hover:border-teal-500 hover:bg-teal-50 sm:px-4 dark:border-[#324052] dark:bg-[#1B232D] dark:text-[#F5F2EB] dark:hover:bg-[#232E3B]"
            >
              <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="sm:hidden">Précédente</span>
              <span className="hidden sm:inline">Page précédente</span>
            </button>

            <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
              {MORAL_PAGES.map((p, idx) => (
                <button
                  key={p.pageNumber}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Aller à la page ${p.pageNumber}`}
                  className={`h-2.5 rounded-full transition-all ${
                    idx === currentIndex
                      ? 'w-7 bg-teal-600 dark:bg-teal-400'
                      : pagesRead.includes(p.pageNumber)
                        ? 'w-2.5 bg-emerald-500 dark:bg-emerald-400'
                        : 'w-2.5 bg-[#D4C9B8] hover:bg-teal-300 dark:bg-[#3A485B]'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={goNext}
              className="flex h-11 items-center justify-center gap-1.5 rounded-xl bg-teal-700 px-3 text-sm font-bold text-white shadow-xs transition-colors hover:bg-teal-800 sm:px-4 dark:bg-teal-400 dark:text-slate-950 dark:hover:bg-teal-300"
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
                  <span className="text-xs font-bold tracking-wide text-teal-700 uppercase dark:text-teal-400">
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
                  <HelpCircle className="h-4 w-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                  <span>Mini-défi Harcèlement Moral (+15 pts)</span>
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
                              : 'border-[#DDD3C3] bg-white text-[#232A26] hover:border-teal-500 hover:bg-teal-50/60 dark:border-[#324052] dark:bg-[#1B232D] dark:text-[#E6EDF5] dark:hover:border-teal-400/60'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {wrongAttempt !== null && (
                  <p className="mt-2.5 text-xs font-semibold text-rose-700 dark:text-rose-300">
                    Presque ! Observe bien la planche du guide et essaie une autre réponse.
                  </p>
                )}

                {(isMastered || selectedOption === page.miniCheck.correctIndex) && (
                  <div className="mt-3 flex items-start gap-2 rounded-lg bg-emerald-100/80 p-3 text-xs font-semibold text-emerald-950 dark:bg-emerald-500/20 dark:text-emerald-100">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-300" aria-hidden="true" />
                    <span>{page.miniCheck.feedback}</span>
                  </div>
                )}
              </div>

              {(page.pageNumber === 8 || page.pageNumber === 10) && (
                <button
                  type="button"
                  onClick={() => onSwitchSubTab('pieges')}
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 text-sm font-bold text-white transition hover:bg-teal-800 dark:bg-teal-400 dark:text-slate-950"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>Ouvrir Pièges &amp; Code d’Urgence</span>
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
      <section aria-labelledby="galerie-moral-titre" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2
              id="galerie-moral-titre"
              className="font-display text-2xl font-bold text-[#1F2421] dark:text-[#F5F2EB]"
            >
              Toutes les 10 pages du Guide Harcèlement Moral
            </h2>
            <p className="text-sm text-[#545E59] dark:text-[#9CAAB9]">
              Clique sur une illustration pour ouvrir directement la page correspondante.
            </p>
          </div>
          <span className="text-xs font-semibold text-[#5E6963] dark:text-[#9AA8B7]">
            10 planches officielles · Harcèlement Moral
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {MORAL_PAGES.map((item, idx) => {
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
                className={`group flex flex-col overflow-hidden rounded-xl border text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 ${
                  active
                    ? 'border-teal-600 bg-teal-50/70 ring-2 ring-teal-400/50 dark:border-teal-400 dark:bg-teal-500/15'
                    : 'border-[#E2D8C8] bg-white hover:-translate-y-0.5 hover:border-teal-500 hover:shadow-md dark:border-[#2C3747] dark:bg-[#1B232D] dark:hover:border-teal-400/70'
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
                  <p className="text-xs font-bold text-teal-700 dark:text-teal-400">Page {item.pageNumber}</p>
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
