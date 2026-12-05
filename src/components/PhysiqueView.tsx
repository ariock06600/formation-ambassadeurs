import { useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  CheckCircle2,
  Lightbulb,
  HelpCircle,
  Radar,
  ShieldAlert,
  FileCheck2,
  AlertCircle,
  ArrowRight,
  Sparkles,
  CheckSquare,
  Square,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  PHYSIQUE_PAGES,
  EMERGENCY_PROTOCOL_STEPS,
  RADAR_CHALLENGES,
  ALLY_PROTOCOL_CHALLENGES,
  MISSION_ACCEPTEE_ITEMS,
} from '../data/physiqueContent';
import type { LightboxImage } from './ImageLightbox';

interface PhysiqueViewProps {
  activeSubTab: 'guide' | 'protocole';
  pagesRead: number[];
  quizSolved: string[];
  pledgeSigned: boolean;
  pledgeName: string;
  onValidatePage: (pageNumber: number) => void;
  onSolveQuiz: (itemId: string) => void;
  onSignPledge: (studentName: string) => void;
  onOpenLightbox: (image: LightboxImage, pageIndex?: number) => void;
  onSwitchSubTab: (tab: 'guide' | 'protocole') => void;
  onBackToPortal: () => void;
}

const PROTOCOL_COLORS = {
  rose: 'border-rose-300 bg-rose-50/80 text-rose-950 dark:border-rose-500/40 dark:bg-rose-500/15 dark:text-rose-100',
  amber:
    'border-amber-300 bg-amber-50/80 text-amber-950 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-100',
  emerald:
    'border-emerald-300 bg-emerald-50/80 text-emerald-950 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-100',
};

export function PhysiqueView({
  activeSubTab,
  pagesRead,
  quizSolved,
  pledgeSigned,
  pledgeName,
  onValidatePage,
  onSolveQuiz,
  onSignPledge,
  onOpenLightbox,
  onSwitchSubTab,
  onBackToPortal,
}: PhysiqueViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [wrongAttempt, setWrongAttempt] = useState<number | null>(null);

  // Interactive states for "Radar & Protocole" tab
  const [radarErrors, setRadarErrors] = useState<Record<string, boolean>>({});
  const [allyWrong, setAllyWrong] = useState<Record<string, number | null>>({});
  const [checkedCommitments, setCheckedCommitments] = useState<Record<string, boolean>>(() =>
    pledgeSigned ? { p1: true, p2: true, p3: true } : ({} as Record<string, boolean>)
  );
  const [studentName, setStudentName] = useState(pledgeName);

  const page = PHYSIQUE_PAGES[currentIndex];
  const isMastered = pagesRead.includes(page.pageNumber);

  useEffect(() => {
    setSelectedOption(null);
    setWrongAttempt(null);
  }, [currentIndex]);

  useEffect(() => {
    if (pledgeSigned) {
      setCheckedCommitments({ p1: true, p2: true, p3: true });
      if (pledgeName && !studentName) setStudentName(pledgeName);
    }
  }, [pledgeSigned, pledgeName, studentName]);

  useEffect(() => {
    if (activeSubTab !== 'guide') return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        return;
      }
      if (document.querySelector('[role="dialog"]')) return;
      if (e.key === 'ArrowLeft') {
        setCurrentIndex((prev) => (prev > 0 ? prev - 1 : PHYSIQUE_PAGES.length - 1));
      } else if (e.key === 'ArrowRight') {
        setCurrentIndex((prev) => (prev < PHYSIQUE_PAGES.length - 1 ? prev + 1 : 0));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeSubTab]);

  const goPrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : PHYSIQUE_PAGES.length - 1));
  };

  const goNext = () => {
    setCurrentIndex((prev) => (prev < PHYSIQUE_PAGES.length - 1 ? prev + 1 : 0));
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

  const progressPercent = Math.round((pagesRead.length / PHYSIQUE_PAGES.length) * 100);
  const allCommitmentsChecked = MISSION_ACCEPTEE_ITEMS.every((item) => Boolean(checkedCommitments[item.id]));

  if (activeSubTab === 'protocole') {
    const radarSolvedCount = RADAR_CHALLENGES.filter((c) => quizSolved.includes(c.id)).length;
    const allySolvedCount = ALLY_PROTOCOL_CHALLENGES.filter((c) => quizSolved.includes(c.id)).length;

    return (
      <div className="space-y-10">
        {/* Header */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-rose-700 dark:text-rose-400">
              Mini-site Zéro Harcèlement · Entraînement Radar &amp; Sécurité
            </p>
            <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#1F2421] sm:text-4xl dark:text-[#F5F2EB]">
              Radar des Comportements &amp; Protocole d’Urgence
            </h1>
            <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#4C5651] dark:text-[#B4C0CC]">
              Révise les 3 réflexes de sécurité, entraîne ton Radar à repérer le harcèlement physique et signe ton
              Carnet de Bord « Mission Acceptée » !
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#E2D8C8] bg-white shadow-xs lg:col-span-5 dark:border-[#2C3747] dark:bg-[#1B232D]">
            <div className="flex items-center justify-between border-b border-[#EFE9DE] px-3.5 py-2 dark:border-[#283342]">
              <span className="text-xs font-bold text-[#4B5550] dark:text-[#A9B7C6]">
                Page 8 · Le Protocole d’Urgence
              </span>
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    src: '/assets/physique/page-08.jpg',
                    alt: 'Page 8 : Le Protocole d’Urgence en 3 étapes',
                    caption: 'Mission : Zéro Harcèlement · Page 8 — Le Protocole d’Urgence',
                  })
                }
                className="inline-flex h-8 items-center gap-1 rounded-lg px-2 text-xs font-semibold text-rose-700 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/15"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Voir en grand</span>
              </button>
            </div>
            <div className="aspect-video w-full overflow-hidden bg-[#F2ECE1] dark:bg-[#10161D]">
              <img
                src="/assets/physique/page-08.jpg"
                alt="Protocole d’Urgence : Évaluer & Sécuriser, Alerter Immédiatement, Protéger & Accompagner"
                referrerPolicy="no-referrer"
                onClick={() =>
                  onOpenLightbox({
                    src: '/assets/physique/page-08.jpg',
                    alt: 'Page 8 : Le Protocole d’Urgence en 3 étapes',
                    caption: 'Mission : Zéro Harcèlement · Page 8 — Le Protocole d’Urgence',
                  })
                }
                className="h-full w-full cursor-zoom-in object-cover"
              />
            </div>
          </div>
        </section>

        {/* PROTOCOLE D'URGENCE 1-2-3 */}
        <section aria-labelledby="protocole-urgence-titre" className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2
                id="protocole-urgence-titre"
                className="font-display text-2xl font-bold text-[#1F2421] dark:text-[#F5F2EB]"
              >
                Les 3 réflexes si tu vois une agression (Page 8)
              </h2>
              <p className="text-sm text-[#545E59] dark:text-[#9CAAB9]">
                Règle d’or : on ne combat jamais la violence par la violence.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-700 dark:text-rose-400">
              <ShieldAlert className="h-4 w-4" aria-hidden="true" />
              Sécurité avant tout
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {EMERGENCY_PROTOCOL_STEPS.map((item) => (
              <div
                key={item.step}
                className={`flex flex-col justify-between gap-2 rounded-2xl border p-5 ${PROTOCOL_COLORS[item.accent]}`}
              >
                <span className="text-xs font-extrabold tracking-wide uppercase opacity-80">Réflexe #{item.step}</span>
                <h3 className="font-display text-xl font-extrabold">{item.title}</h3>
                <p className="text-sm leading-relaxed opacity-90">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* DÉFI 1 : RADAR DES COMPORTEMENTS (Pages 3 & 4) */}
        <section
          aria-labelledby="defi-radar-titre"
          className="space-y-5 rounded-2xl border border-[#E2D8C8] bg-white p-5 shadow-sm sm:p-7 dark:border-[#2D3947] dark:bg-[#1B232D]"
        >
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-rose-700 uppercase dark:text-rose-400">
                <Radar className="h-4 w-4" aria-hidden="true" />
                <span>Défi Radar · Pages 3 &amp; 4</span>
              </div>
              <h2 id="defi-radar-titre" className="mt-1 font-display text-2xl font-bold text-[#1F2421] dark:text-[#F5F2EB]">
                Alerte Harcèlement ou Accident / Conflit isolé ? (+15 pts)
              </h2>
              <p className="mt-1 text-sm text-[#4E5853] dark:text-[#A9B7C6]">
                Utilise l’Équation (Agressivité + Répétition + Intention) pour analyser chaque situation de la cour.
              </p>
            </div>
            <span className="text-sm font-bold tabular-nums text-rose-700 dark:text-rose-400">
              {radarSolvedCount} / {RADAR_CHALLENGES.length} réussies
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {RADAR_CHALLENGES.map((item) => {
              const solved = quizSolved.includes(item.id);
              const hadError = radarErrors[item.id];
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
                            if (item.isBullyingAlert) {
                              setRadarErrors((prev) => ({ ...prev, [item.id]: false }));
                              onSolveQuiz(item.id);
                            } else {
                              setRadarErrors((prev) => ({ ...prev, [item.id]: true }));
                            }
                          }}
                          className="h-11 rounded-xl border border-rose-400 bg-white px-3 text-sm font-bold text-rose-800 transition-colors hover:bg-rose-50 dark:border-rose-500/50 dark:bg-[#1B232D] dark:text-rose-300 dark:hover:bg-rose-500/15"
                        >
                          Alerte Harcèlement
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (!item.isBullyingAlert) {
                              setRadarErrors((prev) => ({ ...prev, [item.id]: false }));
                              onSolveQuiz(item.id);
                            } else {
                              setRadarErrors((prev) => ({ ...prev, [item.id]: true }));
                            }
                          }}
                          className="h-11 rounded-xl border border-sky-400 bg-white px-3 text-sm font-bold text-sky-800 transition-colors hover:bg-sky-50 dark:border-sky-500/50 dark:bg-[#1B232D] dark:text-sky-300 dark:hover:bg-sky-500/15"
                        >
                          Accident / Conflit isolé
                        </button>
                      </div>
                      {hadError && (
                        <p className="flex items-center gap-1.5 text-xs font-semibold text-rose-700 dark:text-rose-300">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          Vérifie l’Équation : y a-t-il à la fois violence, répétition et envie de faire mal ou peur ?
                        </p>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        {/* DÉFI 2 : RÉAGIR EN VRAI ALLIÉ (Pages 8 & 9) */}
        <section
          aria-labelledby="defi-allie-titre"
          className="space-y-5 rounded-2xl border border-[#E2D8C8] bg-white p-5 shadow-sm sm:p-7 dark:border-[#2D3947] dark:bg-[#1B232D]"
        >
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-amber-700 uppercase dark:text-amber-400">
                <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                <span>Défi Protocole &amp; Soutien · Pages 8 &amp; 9</span>
              </div>
              <h2 id="defi-allie-titre" className="mt-1 font-display text-2xl font-bold text-[#1F2421] dark:text-[#F5F2EB]">
                Comment réagir en vrai Allié ? (+15 pts)
              </h2>
              <p className="mt-1 text-sm text-[#4E5853] dark:text-[#A9B7C6]">
                Choisis la réaction qui protège la victime, respecte la non-violence et prévient les adultes.
              </p>
            </div>
            <span className="text-sm font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
              {allySolvedCount} / {ALLY_PROTOCOL_CHALLENGES.length} réussis
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {ALLY_PROTOCOL_CHALLENGES.map((sc) => {
              const solved = quizSolved.includes(sc.id);
              const wrongIdx = allyWrong[sc.id] ?? null;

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
                    <span className="text-xs font-bold text-rose-700 dark:text-rose-400">{sc.contextLabel}</span>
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
                              setAllyWrong((prev) => ({ ...prev, [sc.id]: null }));
                              onSolveQuiz(sc.id);
                            } else {
                              setAllyWrong((prev) => ({ ...prev, [sc.id]: idx }));
                            }
                          }}
                          className={`min-h-[44px] rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                            showGreen
                              ? 'border-emerald-500 bg-emerald-100/90 text-emerald-950 dark:border-emerald-400 dark:bg-emerald-500/20 dark:text-emerald-100'
                              : showRed
                                ? 'border-rose-400 bg-rose-50 text-rose-950 dark:border-rose-400 dark:bg-rose-500/20 dark:text-rose-100'
                                : 'border-[#DDD3C3] bg-white text-[#232A26] hover:border-rose-400 hover:bg-rose-50/60 dark:border-[#324052] dark:bg-[#1B232D] dark:text-[#E6EDF5] dark:hover:border-rose-400/60'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {wrongIdx !== null && !solved && (
                    <p className="text-xs font-semibold text-rose-700 dark:text-rose-300">
                      Attention : ne te mets jamais en danger et ne reste pas silencieux. Essaie une réponse d’Allié !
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

        {/* PAGE 10 — MISSION ACCEPTÉE : SIGNER LE CARNET DE BORD */}
        <section
          aria-labelledby="mission-acceptee-titre"
          className="grid grid-cols-1 gap-6 rounded-2xl border border-rose-300 bg-rose-50/65 p-5 shadow-sm sm:p-7 lg:grid-cols-12 lg:items-center dark:border-rose-500/40 dark:bg-[#1B232D]"
        >
          <div className="space-y-4 lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-rose-800 uppercase dark:text-rose-400">
              <FileCheck2 className="h-4 w-4" aria-hidden="true" />
              <span>Page 10 · Carnet de Bord Officiel (+30 pts)</span>
            </div>
            <h2
              id="mission-acceptee-titre"
              className="font-display text-2xl font-extrabold text-[#1F2421] sm:text-3xl dark:text-[#F5F2EB]"
            >
              Mission Acceptée : signe tes 3 engagements&nbsp;!
            </h2>
            <p className="text-sm leading-relaxed text-[#4C5651] dark:text-[#B4C0CC]">
              Coche les 3 engagements de l’Élève Ambassadeur et écris ton prénom pour valider ton Carnet de Bord Zéro
              Harcèlement.
            </p>

            <div className="space-y-2.5">
              {MISSION_ACCEPTEE_ITEMS.map((item) => {
                const checked = Boolean(checkedCommitments[item.id]);
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    onClick={() => setCheckedCommitments((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                    className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-colors ${
                      checked
                        ? 'border-emerald-500 bg-emerald-50/90 dark:border-emerald-400 dark:bg-emerald-500/15'
                        : 'border-[#E2D8C8] bg-white hover:border-rose-400 dark:border-[#324052] dark:bg-[#141B23]'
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
                if (!allCommitmentsChecked) return;
                onSignPledge(studentName);
              }}
              className="flex flex-col gap-3 pt-1 sm:flex-row"
            >
              <label htmlFor="physique-pledge-name" className="sr-only">
                Ton prénom pour signer le Carnet de Bord
              </label>
              <input
                id="physique-pledge-name"
                type="text"
                maxLength={40}
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Écris ton prénom (ex : Inès, Noah…)"
                className="h-11 flex-1 rounded-xl border border-[#D8CCB8] bg-white px-4 text-sm font-medium text-[#1F2421] placeholder:text-[#7D8782] focus:border-rose-500 focus:outline-none dark:border-[#324052] dark:bg-[#141B23] dark:text-[#F5F2EB]"
              />
              <button
                type="submit"
                disabled={!allCommitmentsChecked}
                className={`flex h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold transition-colors ${
                  allCommitmentsChecked
                    ? 'bg-rose-600 text-white hover:bg-rose-700 dark:bg-rose-400 dark:text-slate-950 dark:hover:bg-rose-300'
                    : 'cursor-not-allowed bg-[#DDD5C7] text-[#6B7570] dark:bg-[#263140] dark:text-[#788799]'
                }`}
              >
                <FileCheck2 className="h-4 w-4" aria-hidden="true" />
                <span>{pledgeSigned ? 'Mettre à jour ma signature' : 'Accepter la mission (+30 pts)'}</span>
              </button>
            </form>

            {pledgeSigned && (
              <div className="flex items-center gap-2.5 rounded-xl border border-emerald-400 bg-emerald-100/90 p-3.5 text-sm font-bold text-emerald-950 dark:border-emerald-500/40 dark:bg-emerald-500/20 dark:text-emerald-100">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-300" aria-hidden="true" />
                <span>
                  Mission Acceptée par <strong>{pledgeName || 'Ambassadeur Protecteur'}</strong> ! À toi de jouer !
                </span>
              </div>
            )}
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#E2D8C8] bg-white shadow-xs lg:col-span-5 dark:border-[#2C3747] dark:bg-[#141B23]">
            <div className="aspect-video w-full overflow-hidden bg-[#F2ECE1] dark:bg-[#10161D]">
              <img
                src="/assets/physique/page-10.jpg"
                alt="Page 10 : Mission Acceptée — Fin du Carnet de Bord"
                referrerPolicy="no-referrer"
                onClick={() =>
                  onOpenLightbox({
                    src: '/assets/physique/page-10.jpg',
                    alt: 'Page 10 : Mission Acceptée',
                    caption: 'Mission : Zéro Harcèlement · Page 10 — Mission Acceptée',
                  })
                }
                className="h-full w-full cursor-zoom-in object-cover"
              />
            </div>
            <div className="flex items-center justify-between px-4 py-2.5 text-xs font-semibold text-[#545E59] dark:text-[#9CAAB9]">
              <span>Carnet de Bord · Page 10</span>
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    src: '/assets/physique/page-10.jpg',
                    alt: 'Page 10 : Mission Acceptée',
                    caption: 'Mission : Zéro Harcèlement · Page 10 — Mission Acceptée',
                  })
                }
                className="font-bold text-rose-700 hover:underline dark:text-rose-400"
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
          <p className="text-sm font-semibold text-rose-700 dark:text-rose-400">
            Mini-site 04 · Carnet de Bord Confidentiel de l’Élève Ambassadeur (CM1–CM2)
          </p>
          <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#1F2421] sm:text-4xl dark:text-[#F5F2EB]">
            Mission : Zéro Harcèlement Physique
          </h1>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#4C5651] dark:text-[#B4C0CC]">
            Parcours les 10 pages de ton Carnet de Bord pour repérer l’équation du harcèlement physique, connaître le
            Protocole d’Urgence et soutenir tes camarades. Valide chaque mini-défi pour gagner 15 points !
          </p>
        </div>

        <div className="rounded-2xl border border-[#E7DFD3] bg-white p-4 shadow-xs lg:col-span-4 dark:border-[#2A3544] dark:bg-[#1B232D]">
          <div className="flex items-center justify-between text-sm font-semibold">
            <span className="text-[#3C4540] dark:text-[#D5DEE8]">Pages validées</span>
            <span className="tabular-nums text-rose-700 dark:text-rose-400">
              {pagesRead.length} / {PHYSIQUE_PAGES.length} ({progressPercent}%)
            </span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Progression de lecture du Carnet Mission Zéro Harcèlement"
            className="mt-2.5 h-3 w-full overflow-hidden rounded-full bg-[#EFE9DE] dark:bg-[#2A3544]"
          >
            <div
              className="h-full rounded-full bg-rose-600 transition-all duration-300 dark:bg-rose-400"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </section>

      {/* Main Two-Zone Illustrated Booklet Stage (7 cols + 5 cols) */}
      <section aria-label="Lecteur du Carnet Zéro Harcèlement" className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <div className="overflow-hidden rounded-2xl border border-[#E2D8C8] bg-white shadow-sm lg:col-span-7 dark:border-[#2D3947] dark:bg-[#1B232D]">
          <div className="flex items-center justify-between border-b border-[#EFE9DE] px-4 py-3 dark:border-[#283342]">
            <div className="flex items-center gap-2 text-sm font-bold text-[#2D3530] dark:text-[#E8EEF5]">
              <span>
                Page {page.pageNumber} / {PHYSIQUE_PAGES.length}
              </span>
              <span className="text-[#8B948F] dark:text-[#6E7E90]">·</span>
              <span className="truncate font-semibold text-rose-700 dark:text-rose-400">{page.shortTitle}</span>
            </div>
            <button
              type="button"
              onClick={() =>
                onOpenLightbox(
                  {
                    src: page.imageSrc,
                    alt: page.imageAlt,
                    caption: `Mission : Zéro Harcèlement · Page ${page.pageNumber} — ${page.title}`,
                  },
                  currentIndex
                )
              }
              className="flex h-10 items-center gap-1.5 rounded-lg border border-[#E2D8C8] bg-[#FAF7F2] px-3 text-xs font-semibold text-[#2D3530] transition-colors hover:border-rose-400 hover:bg-rose-50 dark:border-[#324052] dark:bg-[#141B23] dark:text-[#E2E8F0] dark:hover:border-rose-400/60"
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
                      caption: `Mission : Zéro Harcèlement · Page ${page.pageNumber} — ${page.title}`,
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
              className="flex h-11 items-center justify-center gap-1.5 rounded-xl border border-[#DFD5C5] bg-white px-3 text-sm font-semibold text-[#1F2421] transition-colors hover:border-rose-400 hover:bg-rose-50 sm:px-4 dark:border-[#324052] dark:bg-[#1B232D] dark:text-[#F5F2EB] dark:hover:bg-[#232E3B]"
            >
              <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="sm:hidden">Précédente</span>
              <span className="hidden sm:inline">Page précédente</span>
            </button>

            <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
              {PHYSIQUE_PAGES.map((p, idx) => (
                <button
                  key={p.pageNumber}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Aller à la page ${p.pageNumber}`}
                  className={`h-2.5 rounded-full transition-all ${
                    idx === currentIndex
                      ? 'w-7 bg-rose-600 dark:bg-rose-400'
                      : pagesRead.includes(p.pageNumber)
                        ? 'w-2.5 bg-emerald-500 dark:bg-emerald-400'
                        : 'w-2.5 bg-[#D4C9B8] hover:bg-rose-300 dark:bg-[#3A485B]'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={goNext}
              className="flex h-11 items-center justify-center gap-1.5 rounded-xl bg-rose-600 px-3 text-sm font-bold text-white shadow-xs transition-colors hover:bg-rose-700 sm:px-4 dark:bg-rose-400 dark:text-slate-950 dark:hover:bg-rose-300"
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
                  <span className="text-xs font-bold tracking-wide text-rose-700 uppercase dark:text-rose-400">
                    Carnet {page.pageNumber} / 10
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
                  <HelpCircle className="h-4 w-4 text-rose-600 dark:text-rose-400" aria-hidden="true" />
                  <span>Mini-défi Zéro Harcèlement (+15 pts)</span>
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
                              : 'border-[#DDD3C3] bg-white text-[#232A26] hover:border-rose-400 hover:bg-rose-50/60 dark:border-[#324052] dark:bg-[#1B232D] dark:text-[#E6EDF5] dark:hover:border-rose-400/60'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {wrongAttempt !== null && (
                  <p className="mt-2.5 text-xs font-semibold text-rose-700 dark:text-rose-300">
                    Presque ! Relis bien le Carnet de Bord et essaie une autre réponse.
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
                  onClick={() => onSwitchSubTab('protocole')}
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-rose-600 px-4 text-sm font-bold text-white transition hover:bg-rose-700 dark:bg-rose-400 dark:text-slate-950"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>Ouvrir le Radar &amp; le Protocole</span>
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
      <section aria-labelledby="galerie-physique-titre" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2
              id="galerie-physique-titre"
              className="font-display text-2xl font-bold text-[#1F2421] dark:text-[#F5F2EB]"
            >
              Toutes les 10 pages du Carnet Zéro Harcèlement
            </h2>
            <p className="text-sm text-[#545E59] dark:text-[#9CAAB9]">
              Clique sur une illustration pour ouvrir directement la page correspondante.
            </p>
          </div>
          <span className="text-xs font-semibold text-[#5E6963] dark:text-[#9AA8B7]">
            10 planches officielles · Harcèlement Physique
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {PHYSIQUE_PAGES.map((item, idx) => {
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
                className={`group flex flex-col overflow-hidden rounded-xl border text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 ${
                  active
                    ? 'border-rose-600 bg-rose-50/70 ring-2 ring-rose-400/50 dark:border-rose-400 dark:bg-rose-500/15'
                    : 'border-[#E2D8C8] bg-white hover:-translate-y-0.5 hover:border-rose-400 hover:shadow-md dark:border-[#2C3747] dark:bg-[#1B232D] dark:hover:border-rose-400/70'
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
                  <p className="text-xs font-bold text-rose-700 dark:text-rose-400">Page {item.pageNumber}</p>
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
