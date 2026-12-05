import { useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  CheckCircle2,
  Lightbulb,
  HelpCircle,
  KeyRound,
  Shield,
  Medal,
  AlertCircle,
  ArrowRight,
  Sparkles,
  CheckSquare,
  Square,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ECOUTE_PAGES,
  FIVE_SUPER_TOOLS,
  PORTES_CHALLENGES,
  EMPATHY_SCENARIOS,
  MISSION_DU_JOUR_ITEMS,
} from '../data/ecouteContent';
import type { LightboxImage } from './ImageLightbox';

interface EcouteViewProps {
  activeSubTab: 'guide' | 'outils';
  pagesRead: number[];
  quizSolved: string[];
  certSigned: boolean;
  certName: string;
  onValidatePage: (pageNumber: number) => void;
  onSolveQuiz: (itemId: string) => void;
  onSignCert: (studentName: string) => void;
  onOpenLightbox: (image: LightboxImage, pageIndex?: number) => void;
  onSwitchSubTab: (tab: 'guide' | 'outils') => void;
  onBackToPortal: () => void;
}

const TOOL_ACCENTS = {
  emerald:
    'border-emerald-300 bg-emerald-50/75 dark:border-emerald-500/40 dark:bg-emerald-500/12',
  sky: 'border-sky-300 bg-sky-50/75 dark:border-sky-500/40 dark:bg-sky-500/12',
  amber: 'border-amber-300 bg-amber-50/75 dark:border-amber-500/40 dark:bg-amber-500/12',
  rose: 'border-rose-300 bg-rose-50/75 dark:border-rose-500/40 dark:bg-rose-500/12',
};

export function EcouteView({
  activeSubTab,
  pagesRead,
  quizSolved,
  certSigned,
  certName,
  onValidatePage,
  onSolveQuiz,
  onSignCert,
  onOpenLightbox,
  onSwitchSubTab,
  onBackToPortal,
}: EcouteViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [wrongAttempt, setWrongAttempt] = useState<number | null>(null);

  // Interactive states for "5 Outils & Mission" tab
  const [porteErrors, setPorteErrors] = useState<Record<string, boolean>>({});
  const [scenarioWrong, setScenarioWrong] = useState<Record<string, number | null>>({});
  const [checkedMissions, setCheckedMissions] = useState<Record<string, boolean>>(() =>
    certSigned ? { m1: true, m2: true, m3: true } : ({} as Record<string, boolean>)
  );
  const [studentName, setStudentName] = useState(certName);

  const page = ECOUTE_PAGES[currentIndex];
  const isMastered = pagesRead.includes(page.pageNumber);

  useEffect(() => {
    setSelectedOption(null);
    setWrongAttempt(null);
  }, [currentIndex]);

  useEffect(() => {
    if (certSigned) {
      setCheckedMissions({ m1: true, m2: true, m3: true });
      if (certName && !studentName) setStudentName(certName);
    }
  }, [certSigned, certName, studentName]);

  useEffect(() => {
    if (activeSubTab !== 'guide') return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        return;
      }
      if (document.querySelector('[role="dialog"]')) return;
      if (e.key === 'ArrowLeft') {
        setCurrentIndex((prev) => (prev > 0 ? prev - 1 : ECOUTE_PAGES.length - 1));
      } else if (e.key === 'ArrowRight') {
        setCurrentIndex((prev) => (prev < ECOUTE_PAGES.length - 1 ? prev + 1 : 0));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeSubTab]);

  const goPrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : ECOUTE_PAGES.length - 1));
  };

  const goNext = () => {
    setCurrentIndex((prev) => (prev < ECOUTE_PAGES.length - 1 ? prev + 1 : 0));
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

  const progressPercent = Math.round((pagesRead.length / ECOUTE_PAGES.length) * 100);
  const allMissionsChecked = MISSION_DU_JOUR_ITEMS.every((item) => Boolean(checkedMissions[item.id]));

  if (activeSubTab === 'outils') {
    const portesSolvedCount = PORTES_CHALLENGES.filter((c) => quizSolved.includes(c.id)).length;
    const scenariosSolvedCount = EMPATHY_SCENARIOS.filter((s) => quizSolved.includes(s.id)).length;

    return (
      <div className="space-y-10">
        {/* Header */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
              Mini-site Écoute Active · Entraînement Super-Écouteur
            </p>
            <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#1F2421] sm:text-4xl dark:text-[#F5F2EB]">
              Les 5 Outils &amp; ta Mission du Jour
            </h1>
            <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#4C5651] dark:text-[#B4C0CC]">
              Entraîne-toi avec ta clé magique, ton miroir et ton bouclier anti-jugement, puis coche tes 3 engagements
              pour obtenir le Certificat du Super-Écouteur !
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#E2D8C8] bg-white shadow-xs lg:col-span-5 dark:border-[#2C3747] dark:bg-[#1B232D]">
            <div className="flex items-center justify-between border-b border-[#EFE9DE] px-3.5 py-2 dark:border-[#283342]">
              <span className="text-xs font-bold text-[#4B5550] dark:text-[#A9B7C6]">
                Page 9 · À quoi ça sert dans ta vie ?
              </span>
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    src: '/assets/ecoute/page-09.jpg',
                    alt: 'Page 9 : Moins de disputes, super travail de groupe et des amis en or',
                    caption: 'L’Écoute Active · Page 9 — À quoi ça sert dans ta vie de tous les jours ?',
                  })
                }
                className="inline-flex h-8 items-center gap-1 rounded-lg px-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-500/15"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Voir en grand</span>
              </button>
            </div>
            <div className="aspect-video w-full overflow-hidden bg-[#F2ECE1] dark:bg-[#10161D]">
              <img
                src="/assets/ecoute/page-09.jpg"
                alt="Parcours montrant les bénéfices de l’écoute active : moins de disputes, super travail de groupe, amis en or"
                referrerPolicy="no-referrer"
                onClick={() =>
                  onOpenLightbox({
                    src: '/assets/ecoute/page-09.jpg',
                    alt: 'Page 9 : À quoi ça sert dans ta vie de tous les jours ?',
                    caption: 'L’Écoute Active · Page 9 — À quoi ça sert dans ta vie de tous les jours ?',
                  })
                }
                className="h-full w-full cursor-zoom-in object-cover"
              />
            </div>
          </div>
        </section>

        {/* LES 5 SUPER-OUTILS (Mémo visuel Pages 4 à 8) */}
        <section aria-labelledby="cinq-outils-titre" className="space-y-4">
          <div>
            <h2 id="cinq-outils-titre" className="font-display text-2xl font-bold text-[#1F2421] dark:text-[#F5F2EB]">
              Mémo des 5 Super-Outils (Pages 4 à 8)
            </h2>
            <p className="text-sm text-[#545E59] dark:text-[#9CAAB9]">
              Clique sur une planche pour l’agrandir et réviser ton outil secret.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {FIVE_SUPER_TOOLS.map((tool) => (
              <article
                key={tool.number}
                className={`flex flex-col overflow-hidden rounded-2xl border ${TOOL_ACCENTS[tool.accent]}`}
              >
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      src: tool.imageSrc,
                      alt: `Outil #${tool.number} : ${tool.title}`,
                      caption: `L’Écoute Active · Page ${tool.pageNumber} — Outil #${tool.number} : ${tool.title}`,
                    })
                  }
                  className="aspect-video w-full overflow-hidden bg-[#F2ECE1] dark:bg-[#10161D]"
                >
                  <img
                    src={tool.imageSrc}
                    alt={`Illustration Outil #${tool.number} : ${tool.title}`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full cursor-zoom-in object-cover transition-transform duration-200 hover:scale-[1.03]"
                  />
                </button>
                <div className="flex flex-1 flex-col gap-1 p-3.5">
                  <span className="text-xs font-extrabold tracking-wide text-emerald-800 uppercase dark:text-emerald-300">
                    Outil #{tool.number} · Page {tool.pageNumber}
                  </span>
                  <h3 className="font-display text-base font-extrabold text-[#1F2421] dark:text-[#F5F2EB]">
                    {tool.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#3F4944] dark:text-[#C5D0DC]">{tool.tip}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* JEU 1 : PORTE FERMÉE OU PORTE OUVERTE ? (Page 6) */}
        <section
          aria-labelledby="jeu-portes-titre"
          className="space-y-5 rounded-2xl border border-[#E2D8C8] bg-white p-5 shadow-sm sm:p-7 dark:border-[#2D3947] dark:bg-[#1B232D]"
        >
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-amber-700 uppercase dark:text-amber-400">
                <KeyRound className="h-4 w-4" aria-hidden="true" />
                <span>Défi Détective Curieux · Page 6</span>
              </div>
              <h2 id="jeu-portes-titre" className="mt-1 font-display text-2xl font-bold text-[#1F2421] dark:text-[#F5F2EB]">
                Porte Fermée ou Porte Ouverte ? (+15 pts par question)
              </h2>
              <p className="mt-1 text-sm text-[#4E5853] dark:text-[#A9B7C6]">
                Repère les questions Oui/Non (Porte Fermée) et les vraies questions de détective (Porte Ouverte).
              </p>
            </div>
            <span className="text-sm font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
              {portesSolvedCount} / {PORTES_CHALLENGES.length} réussies
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {PORTES_CHALLENGES.map((item) => {
              const solved = quizSolved.includes(item.id);
              const hadError = porteErrors[item.id];
              return (
                <article
                  key={item.id}
                  className={`flex flex-col justify-between gap-4 rounded-xl border p-4 transition-colors ${
                    solved
                      ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-500/40 dark:bg-emerald-500/10'
                      : 'border-[#E7DFD3] bg-[#FAF7F2] dark:border-[#2C3747] dark:bg-[#141B23]'
                  }`}
                >
                  <p className="font-display text-lg font-bold text-[#1F2421] dark:text-[#F5F2EB]">
                    {item.questionText}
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
                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => {
                            if (item.isOpenDoor) {
                              setPorteErrors((prev) => ({ ...prev, [item.id]: false }));
                              onSolveQuiz(item.id);
                            } else {
                              setPorteErrors((prev) => ({ ...prev, [item.id]: true }));
                            }
                          }}
                          className="h-11 rounded-xl border border-emerald-400 bg-white px-3 text-sm font-bold text-emerald-800 transition-colors hover:bg-emerald-50 dark:border-emerald-500/50 dark:bg-[#1B232D] dark:text-emerald-300 dark:hover:bg-emerald-500/15"
                        >
                          Porte Ouverte
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (!item.isOpenDoor) {
                              setPorteErrors((prev) => ({ ...prev, [item.id]: false }));
                              onSolveQuiz(item.id);
                            } else {
                              setPorteErrors((prev) => ({ ...prev, [item.id]: true }));
                            }
                          }}
                          className="h-11 rounded-xl border border-rose-300 bg-white px-3 text-sm font-bold text-rose-800 transition-colors hover:bg-rose-50 dark:border-rose-500/45 dark:bg-[#1B232D] dark:text-rose-300 dark:hover:bg-rose-500/15"
                        >
                          Porte Fermée
                        </button>
                      </div>
                      {hadError && (
                        <p className="flex items-center gap-1.5 text-xs font-semibold text-rose-700 dark:text-rose-300">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          Indice : si on peut répondre juste par « Oui » ou « Non », c’est une Porte Fermée !
                        </p>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        {/* JEU 2 : CHOISIS LA BONNE RÉACTION SUPER-ÉCOUTEUR (Pages 4, 5, 7, 8) */}
        <section
          aria-labelledby="jeu-reactions-titre"
          className="space-y-5 rounded-2xl border border-[#E2D8C8] bg-white p-5 shadow-sm sm:p-7 dark:border-[#2D3947] dark:bg-[#1B232D]"
        >
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-emerald-700 uppercase dark:text-emerald-400">
                <Shield className="h-4 w-4" aria-hidden="true" />
                <span>Défi Miroir, Bouclier &amp; Supporter</span>
              </div>
              <h2
                id="jeu-reactions-titre"
                className="mt-1 font-display text-2xl font-bold text-[#1F2421] dark:text-[#F5F2EB]"
              >
                Quelle est la meilleure réponse de Super-Écouteur ? (+15 pts)
              </h2>
              <p className="mt-1 text-sm text-[#4E5853] dark:text-[#A9B7C6]">
                Utilise les outils du guide pour aider ton ami à se sentir vraiment compris.
              </p>
            </div>
            <span className="text-sm font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
              {scenariosSolvedCount} / {EMPATHY_SCENARIOS.length} réussis
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {EMPATHY_SCENARIOS.map((sc) => {
              const solved = quizSolved.includes(sc.id);
              const wrongIdx = scenarioWrong[sc.id] ?? null;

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
                    <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">{sc.toolLabel}</span>
                    <p className="text-sm font-bold leading-relaxed text-[#1F2421] dark:text-[#F5F2EB]">
                      {sc.friendSays}
                    </p>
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
                              setScenarioWrong((prev) => ({ ...prev, [sc.id]: null }));
                              onSolveQuiz(sc.id);
                            } else {
                              setScenarioWrong((prev) => ({ ...prev, [sc.id]: idx }));
                            }
                          }}
                          className={`min-h-[44px] rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                            showGreen
                              ? 'border-emerald-500 bg-emerald-100/90 text-emerald-950 dark:border-emerald-400 dark:bg-emerald-500/20 dark:text-emerald-100'
                              : showRed
                                ? 'border-rose-400 bg-rose-50 text-rose-950 dark:border-rose-400 dark:bg-rose-500/20 dark:text-rose-100'
                                : 'border-[#DDD3C3] bg-white text-[#232A26] hover:border-emerald-400 hover:bg-emerald-50/60 dark:border-[#324052] dark:bg-[#1B232D] dark:text-[#E6EDF5] dark:hover:border-emerald-400/60'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {wrongIdx !== null && !solved && (
                    <p className="text-xs font-semibold text-rose-700 dark:text-rose-300">
                      Attention : évite de te moquer, de juger ou de parler de toi. Essaie une réponse plus bienveillante !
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

        {/* TA MISSION DU JOUR : CERTIFICAT DU SUPER-ÉCOUTEUR (Page 10) */}
        <section
          aria-labelledby="mission-certificat-titre"
          className="grid grid-cols-1 gap-6 rounded-2xl border border-amber-300 bg-amber-50/65 p-5 shadow-sm sm:p-7 lg:grid-cols-12 lg:items-center dark:border-amber-500/40 dark:bg-[#1B232D]"
        >
          <div className="space-y-4 lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-amber-800 uppercase dark:text-amber-400">
              <Medal className="h-4 w-4" aria-hidden="true" />
              <span>Page 10 · Certificat du Super-Écouteur (+30 pts)</span>
            </div>
            <h2
              id="mission-certificat-titre"
              className="font-display text-2xl font-extrabold text-[#1F2421] sm:text-3xl dark:text-[#F5F2EB]"
            >
              Ta Mission du Jour : À Toi de Jouer !
            </h2>
            <p className="text-sm leading-relaxed text-[#4C5651] dark:text-[#B4C0CC]">
              Coche les 3 cases de ta mission et inscris ton prénom pour valider ton Certificat du Super-Écouteur.
            </p>

            <div className="space-y-2.5">
              {MISSION_DU_JOUR_ITEMS.map((item) => {
                const checked = Boolean(checkedMissions[item.id]);
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    onClick={() => setCheckedMissions((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                    className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-colors ${
                      checked
                        ? 'border-emerald-500 bg-emerald-50/90 dark:border-emerald-400 dark:bg-emerald-500/15'
                        : 'border-[#E2D8C8] bg-white hover:border-amber-400 dark:border-[#324052] dark:bg-[#141B23]'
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
                if (!allMissionsChecked) return;
                onSignCert(studentName);
              }}
              className="flex flex-col gap-3 pt-1 sm:flex-row"
            >
              <label htmlFor="ecoute-cert-name" className="sr-only">
                Ton prénom pour le certificat
              </label>
              <input
                id="ecoute-cert-name"
                type="text"
                maxLength={40}
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Écris ton prénom (ex : Léo, Maya…)"
                className="h-11 flex-1 rounded-xl border border-[#D8CCB8] bg-white px-4 text-sm font-medium text-[#1F2421] placeholder:text-[#7D8782] focus:border-emerald-500 focus:outline-none dark:border-[#324052] dark:bg-[#141B23] dark:text-[#F5F2EB]"
              />
              <button
                type="submit"
                disabled={!allMissionsChecked}
                className={`flex h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold transition-colors ${
                  allMissionsChecked
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-400 dark:text-slate-950 dark:hover:bg-emerald-300'
                    : 'cursor-not-allowed bg-[#DDD5C7] text-[#6B7570] dark:bg-[#263140] dark:text-[#788799]'
                }`}
              >
                <Medal className="h-4 w-4" aria-hidden="true" />
                <span>{certSigned ? 'Mettre à jour mon certificat' : 'Obtenir mon certificat (+30 pts)'}</span>
              </button>
            </form>

            {certSigned && (
              <div className="flex items-center gap-2.5 rounded-xl border border-emerald-400 bg-emerald-100/90 p-3.5 text-sm font-bold text-emerald-950 dark:border-emerald-500/40 dark:bg-emerald-500/20 dark:text-emerald-100">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-300" aria-hidden="true" />
                <span>
                  Certificat du Super-Écouteur décerné à <strong>{certName || 'Super-Écouteur'}</strong> ! Bravo !
                </span>
              </div>
            )}
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#E2D8C8] bg-white shadow-xs lg:col-span-5 dark:border-[#2C3747] dark:bg-[#141B23]">
            <div className="aspect-video w-full overflow-hidden bg-[#F2ECE1] dark:bg-[#10161D]">
              <img
                src="/assets/ecoute/page-10.jpg"
                alt="Certificat du Super-Écouteur et Mission du Jour"
                referrerPolicy="no-referrer"
                onClick={() =>
                  onOpenLightbox({
                    src: '/assets/ecoute/page-10.jpg',
                    alt: 'Page 10 : Certificat du Super-Écouteur',
                    caption: 'L’Écoute Active · Page 10 — Ta Mission du Jour & Certificat du Super-Écouteur',
                  })
                }
                className="h-full w-full cursor-zoom-in object-cover"
              />
            </div>
            <div className="flex items-center justify-between px-4 py-2.5 text-xs font-semibold text-[#545E59] dark:text-[#9CAAB9]">
              <span>Emblème officiel · Page 10</span>
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    src: '/assets/ecoute/page-10.jpg',
                    alt: 'Page 10 : Certificat du Super-Écouteur',
                    caption: 'L’Écoute Active · Page 10 — Ta Mission du Jour & Certificat du Super-Écouteur',
                  })
                }
                className="font-bold text-emerald-700 hover:underline dark:text-emerald-400"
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
          <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
            Mini-site 03 · Magazine Éducatif Spécial Écoute Active (CM1–CM2)
          </p>
          <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#1F2421] sm:text-4xl dark:text-[#F5F2EB]">
            L’Écoute Active : Ton Super-Pouvoir Secret
          </h1>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#4C5651] dark:text-[#B4C0CC]">
            Découvre les 10 planches illustrées pour maîtriser les 5 super-outils de la communication bienveillante.
            Valide le mini-défi de chaque page pour gagner 15 points !
          </p>
        </div>

        <div className="rounded-2xl border border-[#E7DFD3] bg-white p-4 shadow-xs lg:col-span-4 dark:border-[#2A3544] dark:bg-[#1B232D]">
          <div className="flex items-center justify-between text-sm font-semibold">
            <span className="text-[#3C4540] dark:text-[#D5DEE8]">Pages validées</span>
            <span className="tabular-nums text-emerald-700 dark:text-emerald-400">
              {pagesRead.length} / {ECOUTE_PAGES.length} ({progressPercent}%)
            </span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Progression de lecture du guide Écoute Active"
            className="mt-2.5 h-3 w-full overflow-hidden rounded-full bg-[#EFE9DE] dark:bg-[#2A3544]"
          >
            <div
              className="h-full rounded-full bg-emerald-600 transition-all duration-300 dark:bg-emerald-400"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </section>

      {/* Main Two-Zone Illustrated Booklet Stage (7 cols + 5 cols) */}
      <section aria-label="Lecteur du guide Écoute Active" className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <div className="overflow-hidden rounded-2xl border border-[#E2D8C8] bg-white shadow-sm lg:col-span-7 dark:border-[#2D3947] dark:bg-[#1B232D]">
          <div className="flex items-center justify-between border-b border-[#EFE9DE] px-4 py-3 dark:border-[#283342]">
            <div className="flex items-center gap-2 text-sm font-bold text-[#2D3530] dark:text-[#E8EEF5]">
              <span>
                Page {page.pageNumber} / {ECOUTE_PAGES.length}
              </span>
              <span className="text-[#8B948F] dark:text-[#6E7E90]">·</span>
              <span className="truncate font-semibold text-emerald-700 dark:text-emerald-400">{page.shortTitle}</span>
            </div>
            <button
              type="button"
              onClick={() =>
                onOpenLightbox(
                  {
                    src: page.imageSrc,
                    alt: page.imageAlt,
                    caption: `L’Écoute Active · Page ${page.pageNumber} — ${page.title}`,
                  },
                  currentIndex
                )
              }
              className="flex h-10 items-center gap-1.5 rounded-lg border border-[#E2D8C8] bg-[#FAF7F2] px-3 text-xs font-semibold text-[#2D3530] transition-colors hover:border-emerald-400 hover:bg-emerald-50 dark:border-[#324052] dark:bg-[#141B23] dark:text-[#E2E8F0] dark:hover:border-emerald-400/60"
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
                      caption: `L’Écoute Active · Page ${page.pageNumber} — ${page.title}`,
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
              className="flex h-11 items-center justify-center gap-1.5 rounded-xl border border-[#DFD5C5] bg-white px-3 text-sm font-semibold text-[#1F2421] transition-colors hover:border-emerald-400 hover:bg-emerald-50 sm:px-4 dark:border-[#324052] dark:bg-[#1B232D] dark:text-[#F5F2EB] dark:hover:bg-[#232E3B]"
            >
              <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="sm:hidden">Précédente</span>
              <span className="hidden sm:inline">Page précédente</span>
            </button>

            <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
              {ECOUTE_PAGES.map((p, idx) => (
                <button
                  key={p.pageNumber}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Aller à la page ${p.pageNumber}`}
                  className={`h-2.5 rounded-full transition-all ${
                    idx === currentIndex
                      ? 'w-7 bg-emerald-600 dark:bg-emerald-400'
                      : pagesRead.includes(p.pageNumber)
                        ? 'w-2.5 bg-amber-500 dark:bg-amber-400'
                        : 'w-2.5 bg-[#D4C9B8] hover:bg-emerald-300 dark:bg-[#3A485B]'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={goNext}
              className="flex h-11 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 text-sm font-bold text-white shadow-xs transition-colors hover:bg-emerald-700 sm:px-4 dark:bg-emerald-400 dark:text-slate-950 dark:hover:bg-emerald-300"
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
                  <span className="text-xs font-bold tracking-wide text-emerald-700 uppercase dark:text-emerald-400">
                    Planche {page.pageNumber} / 10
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
                      Le secret du Super-Écouteur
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
                  <HelpCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span>Mini-défi Écoute Active (+15 pts)</span>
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
                              : 'border-[#DDD3C3] bg-white text-[#232A26] hover:border-emerald-400 hover:bg-emerald-50/60 dark:border-[#324052] dark:bg-[#1B232D] dark:text-[#E6EDF5] dark:hover:border-emerald-400/60'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {wrongAttempt !== null && (
                  <p className="mt-2.5 text-xs font-semibold text-rose-700 dark:text-rose-300">
                    Presque ! Observe bien la planche et essaie une autre réponse.
                  </p>
                )}

                {(isMastered || selectedOption === page.miniCheck.correctIndex) && (
                  <div className="mt-3 flex items-start gap-2 rounded-lg bg-emerald-100/80 p-3 text-xs font-semibold text-emerald-950 dark:bg-emerald-500/20 dark:text-emerald-100">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-300" aria-hidden="true" />
                    <span>{page.miniCheck.feedback}</span>
                  </div>
                )}
              </div>

              {(page.pageNumber === 6 || page.pageNumber === 10) && (
                <button
                  type="button"
                  onClick={() => onSwitchSubTab('outils')}
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 text-sm font-bold text-white transition hover:bg-emerald-700 dark:bg-emerald-400 dark:text-slate-950"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>Ouvrir les 5 Outils &amp; le Certificat</span>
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
      <section aria-labelledby="galerie-ecoute-titre" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2
              id="galerie-ecoute-titre"
              className="font-display text-2xl font-bold text-[#1F2421] dark:text-[#F5F2EB]"
            >
              Toutes les 10 planches de L’Écoute Active
            </h2>
            <p className="text-sm text-[#545E59] dark:text-[#9CAAB9]">
              Clique sur une illustration pour ouvrir directement la page correspondante.
            </p>
          </div>
          <span className="text-xs font-semibold text-[#5E6963] dark:text-[#9AA8B7]">
            10 illustrations · Super-Pouvoir Secret
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {ECOUTE_PAGES.map((item, idx) => {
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
                className={`group flex flex-col overflow-hidden rounded-xl border text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
                  active
                    ? 'border-emerald-600 bg-emerald-50/70 ring-2 ring-emerald-400/50 dark:border-emerald-400 dark:bg-emerald-500/15'
                    : 'border-[#E2D8C8] bg-white hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-md dark:border-[#2C3747] dark:bg-[#1B232D] dark:hover:border-emerald-400/70'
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
                  <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400">Page {item.pageNumber}</p>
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
