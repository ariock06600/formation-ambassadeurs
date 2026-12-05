import { useState } from 'react';
import {
  Scale,
  Compass,
  Sparkles,
  Ear,
  HeartHandshake,
  CheckCircle2,
  AlertCircle,
  Eye,
  Heart,
  Star,
  Handshake,
  PhoneCall,
  Maximize2,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CHACAL_GIRAFE_QUESTIONS,
  ICEBERG_EMOTIONS,
  ICEBERG_TREASURE_CHOICES,
  SIMULATOR_SITUATIONS,
  LISTENING_CHALLENGES,
  THREE_ENGAGEMENTS,
} from '../data/girafeContent';
import type { ProgressState } from '../utils/rewards';
import type { LightboxImage } from './ImageLightbox';

type WorkshopId = 'chacal' | 'iceberg' | 'simulateur' | 'oreilles' | 'engagements';

interface AtelierViewProps {
  progress: ProgressState;
  onSolveChacal: (id: string) => void;
  onMatchIceberg: (emotionId: string) => void;
  onSolveSimulator: (situationId: string) => void;
  onSolveListening: (challengeId: string) => void;
  onSignPledge: (name: string) => void;
  onOpenLightbox: (image: LightboxImage) => void;
}

const WORKSHOPS: { id: WorkshopId; label: string; short: string; icon: typeof Scale; image: string; pageRef: string }[] = [
  { id: 'chacal', label: 'Chacal ou Girafe ?', short: 'Chacal / Girafe', icon: Scale, image: '/assets/pages/page-03.jpg', pageRef: 'Page 3' },
  { id: 'iceberg', label: 'Iceberg des Trésors', short: 'Iceberg', icon: Compass, image: '/assets/pages/page-05.jpg', pageRef: 'Page 5' },
  { id: 'simulateur', label: 'Simulateur 4 Étapes', short: 'Simulateur', icon: Sparkles, image: '/assets/pages/page-08.jpg', pageRef: 'Pages 6-8' },
  { id: 'oreilles', label: 'Oreilles de Girafe', short: 'Écoute', icon: Ear, image: '/assets/pages/page-09.jpg', pageRef: 'Page 9' },
  { id: 'engagements', label: 'Mes 3 Engagements', short: 'Engagements', icon: HeartHandshake, image: '/assets/pages/page-10.jpg', pageRef: 'Page 10' },
];

export function AtelierView({
  progress,
  onSolveChacal,
  onMatchIceberg,
  onSolveSimulator,
  onSolveListening,
  onSignPledge,
  onOpenLightbox,
}: AtelierViewProps) {
  const [activeWorkshop, setActiveWorkshop] = useState<WorkshopId>('chacal');

  // State for Chacal vs Girafe feedback
  const [chacalErrors, setChacalErrors] = useState<Record<string, boolean>>({});

  // State for Iceberg
  const [selectedEmotionId, setSelectedEmotionId] = useState<string>('colere');
  const [icebergFeedback, setIcebergFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  // State for Simulator
  const [simIndex, setSimIndex] = useState(0);
  const [simChoices, setSimChoices] = useState<{
    observation: number | null;
    emotion: number | null;
    besoin: number | null;
    demande: number | null;
  }>({ observation: null, emotion: null, besoin: null, demande: null });
  const [simError, setSimError] = useState<string | null>(null);

  // State for Listening
  const [listeningErrors, setListeningErrors] = useState<Record<string, number | null>>({});

  // State for Engagements
  const [checkedEngagements, setCheckedEngagements] = useState<Record<string, boolean>>({
    'eng-1': progress.pledgeSigned,
    'eng-2': progress.pledgeSigned,
    'eng-3': progress.pledgeSigned,
  });
  const [studentName, setStudentName] = useState(progress.pledgeName);

  const currentWorkshopMeta = WORKSHOPS.find((w) => w.id === activeWorkshop) ?? WORKSHOPS[0];
  const currentEmotion = ICEBERG_EMOTIONS.find((e) => e.id === selectedEmotionId) ?? ICEBERG_EMOTIONS[0];
  const currentSim = SIMULATOR_SITUATIONS[simIndex];

  const handleSelectSim = (index: number) => {
    setSimIndex(index);
    setSimChoices({ observation: null, emotion: null, besoin: null, demande: null });
    setSimError(null);
  };

  const handleSimStepPick = (
    stepKey: 'observation' | 'emotion' | 'besoin' | 'demande',
    choiceIdx: number
  ) => {
    const nextChoices = { ...simChoices, [stepKey]: choiceIdx };
    setSimChoices(nextChoices);
    setSimError(null);

    if (
      nextChoices.observation !== null &&
      nextChoices.emotion !== null &&
      nextChoices.besoin !== null &&
      nextChoices.demande !== null
    ) {
      const allCorrect =
        nextChoices.observation === currentSim.steps.observation.correctIndex &&
        nextChoices.emotion === currentSim.steps.emotion.correctIndex &&
        nextChoices.besoin === currentSim.steps.besoin.correctIndex &&
        nextChoices.demande === currentSim.steps.demande.correctIndex;

      if (allCorrect) {
        onSolveSimulator(currentSim.id);
      } else {
        setSimError('Une des 4 marches ressemble encore un peu au Chacal ! Relis et ajuste ton choix.');
      }
    }
  };

  const allThreeChecked = THREE_ENGAGEMENTS.every((e) => checkedEngagements[e.id]);

  return (
    <div className="space-y-8">
      {/* Header + Illustration Banner */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p className="text-sm font-semibold text-amber-700 dark:text-amber-400">
            Entraînement pratique · 5 ateliers amusants
          </p>
          <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#1F2421] sm:text-4xl dark:text-[#F5F2EB]">
            L’Atelier d’Entraînement Girafe
          </h1>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#4C5651] dark:text-[#B4C0CC]">
            Choisis un atelier pour t’exercer au calme ! Chaque défi réussi te rapporte des points et t’aide à débloquer
            de nouveaux badges.
          </p>
        </div>

        {/* Visual PDF Reference Card */}
        <div className="overflow-hidden rounded-2xl border border-[#E2D8C8] bg-white shadow-xs lg:col-span-5 dark:border-[#2C3747] dark:bg-[#1B232D]">
          <div className="flex items-center justify-between border-b border-[#EFE9DE] px-3.5 py-2 dark:border-[#283342]">
            <span className="text-xs font-bold text-[#4B5550] dark:text-[#A9B7C6]">
              Illustration du livret · {currentWorkshopMeta.pageRef}
            </span>
            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  src: currentWorkshopMeta.image,
                  alt: `Illustration ${currentWorkshopMeta.pageRef} — ${currentWorkshopMeta.label}`,
                  caption: `${currentWorkshopMeta.pageRef} — ${currentWorkshopMeta.label}`,
                })
              }
              className="inline-flex h-8 items-center gap-1 rounded-lg px-2 text-xs font-semibold text-amber-700 hover:bg-amber-50 dark:text-amber-400 dark:hover:bg-amber-500/15"
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Voir en grand</span>
            </button>
          </div>
          <div className="aspect-video w-full overflow-hidden bg-[#F2ECE1] dark:bg-[#10161D]">
            <img
              src={currentWorkshopMeta.image}
              alt={`Illustration ${currentWorkshopMeta.pageRef} du Secret de la Girafe`}
              referrerPolicy="no-referrer"
              onClick={() =>
                onOpenLightbox({
                  src: currentWorkshopMeta.image,
                  alt: `Illustration ${currentWorkshopMeta.pageRef} — ${currentWorkshopMeta.label}`,
                  caption: `${currentWorkshopMeta.pageRef} — ${currentWorkshopMeta.label}`,
                })
              }
              className="h-full w-full cursor-zoom-in object-cover"
            />
          </div>
        </div>
      </section>

      {/* CSS Grid Workshop Picker */}
      <nav aria-label="Choix de l’atelier" className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {WORKSHOPS.map((w) => {
          const Icon = w.icon;
          const isActive = activeWorkshop === w.id;
          let countLabel = '';
          if (w.id === 'chacal') countLabel = `${progress.chacalQuizSolved.length}/6`;
          if (w.id === 'iceberg') countLabel = `${progress.icebergMatched.length}/4`;
          if (w.id === 'simulateur') countLabel = `${progress.simulatorSolved.length}/3`;
          if (w.id === 'oreilles') countLabel = `${progress.listeningSolved.length}/3`;
          if (w.id === 'engagements') countLabel = progress.pledgeSigned ? 'Signé' : '0/1';

          return (
            <button
              key={w.id}
              type="button"
              onClick={() => setActiveWorkshop(w.id)}
              aria-current={isActive ? 'true' : undefined}
              className={`flex min-h-[68px] flex-col justify-between rounded-xl border p-3.5 text-left transition-all ${
                isActive
                  ? 'border-amber-500 bg-amber-50 text-amber-950 shadow-xs dark:border-amber-400 dark:bg-amber-500/20 dark:text-amber-100'
                  : 'border-[#E2D8C8] bg-white text-[#2A322D] hover:border-amber-400 hover:bg-[#FAF7F2] dark:border-[#2C3747] dark:bg-[#1B232D] dark:text-[#DCE4EE] dark:hover:border-amber-400/60'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <Icon className="h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                <span className="text-xs font-bold tabular-nums opacity-75">{countLabel}</span>
              </div>
              <span className="mt-2 font-display text-sm font-bold leading-tight">{w.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Active Workshop Area */}
      <AnimatePresence mode="wait">
        <motion.section
          key={activeWorkshop}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="rounded-2xl border border-[#E2D8C8] bg-white p-5 shadow-sm sm:p-7 dark:border-[#2D3947] dark:bg-[#1B232D]"
        >
          {/* 1. CHACAL OU GIRAFE */}
          {activeWorkshop === 'chacal' && (
            <div className="space-y-5">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#1F2421] dark:text-[#F5F2EB]">
                  Chacal ou Girafe ? (+10 pts par phrase)
                </h2>
                <p className="mt-1 text-sm text-[#4E5853] dark:text-[#A9B7C6]">
                  Lis chaque phrase de la cour de récréation et devine quel animal totem est en train de parler.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {CHACAL_GIRAFE_QUESTIONS.map((item) => {
                  const solved = progress.chacalQuizSolved.includes(item.id);
                  const hadError = chacalErrors[item.id];
                  return (
                    <article
                      key={item.id}
                      className={`flex flex-col justify-between gap-4 rounded-xl border p-4 transition-colors ${
                        solved
                          ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-500/40 dark:bg-emerald-500/10'
                          : 'border-[#E7DFD3] bg-[#FAF7F2] dark:border-[#2C3747] dark:bg-[#141B23]'
                      }`}
                    >
                      <div>
                        <p className="text-xs font-semibold text-[#64706A] dark:text-[#98A6B5]">{item.context}</p>
                        <p className="mt-1.5 font-display text-lg font-bold text-[#1F2421] dark:text-[#F5F2EB]">
                          {item.phrase}
                        </p>
                      </div>

                      {solved ? (
                        <div className="flex items-start gap-2 rounded-lg bg-emerald-100/90 p-3 text-xs font-semibold text-emerald-950 dark:bg-emerald-500/20 dark:text-emerald-100">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-300" aria-hidden="true" />
                          <span>{item.explanation}</span>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <div className="grid grid-cols-2 gap-2.5">
                            <button
                              type="button"
                              onClick={() => {
                                if (item.answer === 'chacal') {
                                  setChacalErrors((prev) => ({ ...prev, [item.id]: false }));
                                  onSolveChacal(item.id);
                                } else {
                                  setChacalErrors((prev) => ({ ...prev, [item.id]: true }));
                                }
                              }}
                              className="h-11 rounded-xl border border-rose-300 bg-white px-3 text-sm font-bold text-rose-800 transition-colors hover:bg-rose-50 dark:border-rose-500/40 dark:bg-[#1B232D] dark:text-rose-300 dark:hover:bg-rose-500/15"
                            >
                              C’est un Chacal
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                if (item.answer === 'girafe') {
                                  setChacalErrors((prev) => ({ ...prev, [item.id]: false }));
                                  onSolveChacal(item.id);
                                } else {
                                  setChacalErrors((prev) => ({ ...prev, [item.id]: true }));
                                }
                              }}
                              className="h-11 rounded-xl border border-amber-400 bg-white px-3 text-sm font-bold text-amber-800 transition-colors hover:bg-amber-50 dark:border-amber-500/50 dark:bg-[#1B232D] dark:text-amber-300 dark:hover:bg-amber-500/15"
                            >
                              C’est une Girafe
                            </button>
                          </div>
                          {hadError && (
                            <p className="flex items-center gap-1.5 text-xs font-semibold text-rose-700 dark:text-rose-300">
                              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              Essaie encore : cherche s’il y a une accusation ou un besoin exprimé calmement.
                            </p>
                          )}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {/* 2. ICEBERG DES TRÉSORS */}
          {activeWorkshop === 'iceberg' && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#1F2421] dark:text-[#F5F2EB]">
                  L’Iceberg des Trésors (+15 pts par émotion)
                </h2>
                <p className="mt-1 text-sm text-[#4E5853] dark:text-[#A9B7C6]">
                  Choisis une émotion visible à la surface, puis plonge sous l’eau pour trouver le trésor (le besoin) caché
                  dessous !
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Emotions selector */}
                <div className="grid grid-cols-2 gap-3 lg:col-span-5">
                  {ICEBERG_EMOTIONS.map((em) => {
                    const matched = progress.icebergMatched.includes(em.id);
                    const selected = selectedEmotionId === em.id;
                    return (
                      <button
                        key={em.id}
                        type="button"
                        onClick={() => {
                          setSelectedEmotionId(em.id);
                          setIcebergFeedback(null);
                        }}
                        className={`flex flex-col justify-between rounded-xl border p-4 text-left transition-all ${
                          selected
                            ? 'border-sky-500 bg-sky-50 text-sky-950 ring-2 ring-sky-400/50 dark:border-sky-400 dark:bg-sky-500/20 dark:text-sky-100'
                            : 'border-[#E2D8C8] bg-[#FAF7F2] text-[#1F2421] hover:border-sky-400 dark:border-[#2C3747] dark:bg-[#141B23] dark:text-[#E6EDF5]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-lg font-bold">{em.emotion}</span>
                          {matched && (
                            <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                          )}
                        </div>
                        <p className="mt-2 text-xs leading-relaxed opacity-80">{em.surfaceClue}</p>
                      </button>
                    );
                  })}
                </div>

                {/* Underwater Treasure Chooser */}
                <div className="flex flex-col justify-between gap-4 rounded-2xl border border-sky-200 bg-gradient-to-b from-sky-50 to-cyan-50/70 p-5 lg:col-span-7 dark:border-sky-500/30 dark:from-[#122233] dark:to-[#0F1A27]">
                  <div>
                    <p className="text-xs font-bold tracking-wide text-sky-800 uppercase dark:text-sky-300">
                      Sous la surface · Émotion choisie : {currentEmotion.emotion}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold text-[#1F2421] dark:text-[#F5F2EB]">
                      Quel trésor se cache sous « {currentEmotion.emotion} » ?
                    </h3>
                    <p className="mt-1 text-sm text-[#425364] dark:text-[#AFC3D7]">
                      Indices du corps : {currentEmotion.surfaceClue}.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {ICEBERG_TREASURE_CHOICES.map((treasure) => {
                      const isMatchedHere =
                        progress.icebergMatched.includes(currentEmotion.id) &&
                        treasure === currentEmotion.correctTreasure;
                      return (
                        <button
                          key={treasure}
                          type="button"
                          onClick={() => {
                            if (treasure === currentEmotion.correctTreasure) {
                              onMatchIceberg(currentEmotion.id);
                              setIcebergFeedback({ ok: true, text: currentEmotion.explanation });
                            } else {
                              setIcebergFeedback({
                                ok: false,
                                text: `Pas tout à fait ! Quand on ressent « ${currentEmotion.emotion} », pense à ce qui apaise vraiment ce sentiment.`,
                              });
                            }
                          }}
                          className={`min-h-[48px] rounded-xl border px-4 py-3 text-left text-sm font-bold transition-colors ${
                            isMatchedHere
                              ? 'border-emerald-500 bg-emerald-100 text-emerald-950 dark:border-emerald-400 dark:bg-emerald-500/25 dark:text-emerald-100'
                              : 'border-sky-200 bg-white text-[#1F2421] hover:border-sky-500 hover:bg-sky-50 dark:border-[#2C3F55] dark:bg-[#182534] dark:text-[#EEF4FA] dark:hover:border-sky-400'
                          }`}
                        >
                          {treasure}
                        </button>
                      );
                    })}
                  </div>

                  {(icebergFeedback || progress.icebergMatched.includes(currentEmotion.id)) && (
                    <div
                      className={`flex items-start gap-2.5 rounded-xl p-3.5 text-sm font-semibold ${
                        icebergFeedback && !icebergFeedback.ok
                          ? 'bg-rose-100 text-rose-950 dark:bg-rose-500/20 dark:text-rose-100'
                          : 'bg-emerald-100 text-emerald-950 dark:bg-emerald-500/20 dark:text-emerald-100'
                      }`}
                    >
                      {icebergFeedback && !icebergFeedback.ok ? (
                        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                      ) : (
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                      )}
                      <span>{icebergFeedback ? icebergFeedback.text : currentEmotion.explanation}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* 3. SIMULATEUR 4 ÉTAPES (Page 8) */}
          {activeWorkshop === 'simulateur' && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#1F2421] dark:text-[#F5F2EB]">
                  Le Simulateur Girafe en 4 étapes (+25 pts par situation)
                </h2>
                <p className="mt-1 text-sm text-[#4E5853] dark:text-[#A9B7C6]">
                  Transforme les 3 situations de la page 8 en phrases Girafe ! Choisis la bonne pièce pour chaque marche.
                </p>
              </div>

              {/* 3 Situations Tabs */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {SIMULATOR_SITUATIONS.map((sit, idx) => {
                  const solved = progress.simulatorSolved.includes(sit.id);
                  const active = simIndex === idx;
                  return (
                    <button
                      key={sit.id}
                      type="button"
                      onClick={() => handleSelectSim(idx)}
                      className={`flex items-center justify-between gap-2 rounded-xl border p-3.5 text-left text-sm font-bold transition-colors ${
                        active
                          ? 'border-amber-500 bg-amber-50 text-amber-950 dark:border-amber-400 dark:bg-amber-500/20 dark:text-amber-100'
                          : 'border-[#E2D8C8] bg-[#FAF7F2] text-[#2A322D] hover:border-amber-400 dark:border-[#2C3747] dark:bg-[#141B23] dark:text-[#DCE4EE]'
                      }`}
                    >
                      <span className="line-clamp-1">{sit.title}</span>
                      {solved && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Active Situation Header */}
              <div className="grid grid-cols-1 gap-4 rounded-xl border border-[#E7DFD3] bg-[#FAF7F2] p-4 md:grid-cols-2 dark:border-[#2C3747] dark:bg-[#141B23]">
                <div>
                  <p className="text-xs font-bold text-amber-700 uppercase dark:text-amber-400">Ce qui se passe</p>
                  <p className="mt-1 text-sm font-semibold text-[#1F2421] dark:text-[#F5F2EB]">{currentSim.scene}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-rose-700 uppercase dark:text-rose-400">
                    Réaction Chacal à transformer
                  </p>
                  <p className="mt-1 text-sm font-semibold text-rose-900 line-through decoration-rose-500 dark:text-rose-200">
                    {currentSim.chacalPhrase}
                  </p>
                </div>
              </div>

              {/* 4 Puzzle Steps */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {(
                  [
                    { key: 'observation', num: '1', label: 'Quand tu... (Les faits)', icon: Eye, color: 'text-sky-600 dark:text-sky-400' },
                    { key: 'emotion', num: '2', label: 'Je me sens... (Mon émotion)', icon: Heart, color: 'text-rose-600 dark:text-rose-400' },
                    { key: 'besoin', num: '3', label: 'Parce que j’ai besoin de... (Mon trésor)', icon: Star, color: 'text-amber-600 dark:text-amber-400' },
                    { key: 'demande', num: '4', label: 'Peux-tu... ? (Ma demande)', icon: Handshake, color: 'text-emerald-600 dark:text-emerald-400' },
                  ] as const
                ).map((step) => {
                  const Icon = step.icon;
                  const stepData = currentSim.steps[step.key];
                  const picked = simChoices[step.key];
                  const alreadySolved = progress.simulatorSolved.includes(currentSim.id);

                  return (
                    <div
                      key={step.key}
                      className="rounded-xl border border-[#E2D8C8] bg-white p-4 dark:border-[#2C3747] dark:bg-[#171F28]"
                    >
                      <div className="flex items-center gap-2 text-sm font-bold text-[#1F2421] dark:text-[#F5F2EB]">
                        <Icon className={`h-4 w-4 ${step.color}`} aria-hidden="true" />
                        <span>
                          Étape {step.num} : {step.label}
                        </span>
                      </div>
                      <div className="mt-3 grid grid-cols-1 gap-2">
                        {stepData.options.map((opt, optIdx) => {
                          const isSelected = picked === optIdx || (alreadySolved && optIdx === stepData.correctIndex);
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => handleSimStepPick(step.key, optIdx)}
                              className={`min-h-[44px] rounded-lg border px-3 py-2 text-left text-sm font-medium transition-colors ${
                                isSelected
                                  ? 'border-amber-500 bg-amber-50 text-amber-950 dark:border-amber-400 dark:bg-amber-500/20 dark:text-amber-100'
                                  : 'border-[#E2D8C8] bg-[#FAF7F2] text-[#28302B] hover:border-amber-400 dark:border-[#324052] dark:bg-[#1D2631] dark:text-[#DCE4EE]'
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Live Sentence Builder Preview */}
              {!progress.simulatorSolved.includes(currentSim.id) &&
                (simChoices.observation !== null ||
                  simChoices.emotion !== null ||
                  simChoices.besoin !== null ||
                  simChoices.demande !== null) && (
                  <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-500/35 dark:bg-amber-500/10">
                    <p className="text-xs font-bold tracking-wide text-amber-800 uppercase dark:text-amber-300">
                      Ta phrase en construction :
                    </p>
                    <p className="mt-1.5 font-display text-base font-bold leading-relaxed text-[#1F2421] dark:text-[#F5F2EB]">
                      «{' '}
                      {simChoices.observation !== null
                        ? currentSim.steps.observation.options[simChoices.observation]
                        : '1. Quand tu...'}{' '}
                      {simChoices.emotion !== null
                        ? currentSim.steps.emotion.options[simChoices.emotion]
                        : '2. je me sens...'}{' '}
                      {simChoices.besoin !== null
                        ? currentSim.steps.besoin.options[simChoices.besoin]
                        : '3. parce que j’ai besoin de...'}{' '}
                      {simChoices.demande !== null
                        ? currentSim.steps.demande.options[simChoices.demande]
                        : '4. Peux-tu... ?'}{' '}
                      »
                    </p>
                  </div>
                )}

              {/* Built Girafe Sentence Preview */}
              {simError && (
                <div className="flex items-center gap-2.5 rounded-xl border border-rose-300 bg-rose-50 p-4 text-sm font-semibold text-rose-900 dark:border-rose-500/40 dark:bg-rose-500/15 dark:text-rose-100">
                  <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{simError}</span>
                </div>
              )}

              {progress.simulatorSolved.includes(currentSim.id) && (
                <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-4 dark:border-emerald-500/40 dark:bg-emerald-500/15">
                  <div className="flex items-center gap-2 text-sm font-bold text-emerald-900 dark:text-emerald-200">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    <span>Ta phrase Girafe réussie (+25 pts) :</span>
                  </div>
                  <p className="mt-2 font-display text-lg font-bold text-emerald-950 dark:text-emerald-50">
                    « {currentSim.steps.observation.options[currentSim.steps.observation.correctIndex]}{' '}
                    {currentSim.steps.emotion.options[currentSim.steps.emotion.correctIndex]}{' '}
                    {currentSim.steps.besoin.options[currentSim.steps.besoin.correctIndex]}{' '}
                    {currentSim.steps.demande.options[currentSim.steps.demande.correctIndex]} »
                  </p>
                  <p className="mt-1 text-sm text-emerald-800 dark:text-emerald-200">{currentSim.finalPraise}</p>
                </div>
              )}
            </div>
          )}

          {/* 4. OREILLES DE GIRAFE (Page 9) */}
          {activeWorkshop === 'oreilles' && (
            <div className="space-y-5">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#1F2421] dark:text-[#F5F2EB]">
                  Le niveau bonus : Oreilles de Girafe (+20 pts par défi)
                </h2>
                <p className="mt-1 text-sm text-[#4E5853] dark:text-[#A9B7C6]">
                  Écouter sans couper la parole, c’est la moitié de la magie ! Entraîne-toi avec le Jeu de l’Écho et le
                  Détective.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5">
                {LISTENING_CHALLENGES.map((ch) => {
                  const solved = progress.listeningSolved.includes(ch.id);
                  const wrongIdx = listeningErrors[ch.id];
                  return (
                    <article
                      key={ch.id}
                      className="rounded-xl border border-[#E7DFD3] bg-[#FAF7F2] p-5 dark:border-[#2C3747] dark:bg-[#141B23]"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold tracking-wide text-sky-700 uppercase dark:text-sky-400">
                          {ch.modeLabel}
                        </span>
                        {solved && (
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                            Réussi (+20 pts)
                          </span>
                        )}
                      </div>

                      <p className="mt-2 font-display text-lg font-bold text-[#1F2421] dark:text-[#F5F2EB]">
                        Ton camarade dit : {ch.friendSays}
                      </p>
                      <p className="mt-1 text-sm font-medium text-[#4C5651] dark:text-[#A9B7C6]">{ch.question}</p>

                      <div className="mt-3 grid grid-cols-1 gap-2.5">
                        {ch.options.map((opt, idx) => {
                          const isCorrectShown = solved && idx === ch.correctIndex;
                          const isWrong = wrongIdx === idx;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => {
                                if (idx === ch.correctIndex) {
                                  setListeningErrors((prev) => ({ ...prev, [ch.id]: null }));
                                  onSolveListening(ch.id);
                                } else {
                                  setListeningErrors((prev) => ({ ...prev, [ch.id]: idx }));
                                }
                              }}
                              className={`min-h-[44px] rounded-xl border px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                                isCorrectShown
                                  ? 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-400 dark:bg-emerald-500/20 dark:text-emerald-100'
                                  : isWrong
                                    ? 'border-rose-400 bg-rose-50 text-rose-950 dark:border-rose-400 dark:bg-rose-500/20 dark:text-rose-100'
                                    : 'border-[#DDD3C3] bg-white text-[#232A26] hover:border-sky-400 dark:border-[#324052] dark:bg-[#1B232D] dark:text-[#E6EDF5]'
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>

                      {wrongIdx !== null && wrongIdx !== undefined && (
                        <p className="mt-2.5 text-xs font-semibold text-rose-700 dark:text-rose-300">
                          Cherche la réponse qui montre que tu écoutes sans juger ni te moquer.
                        </p>
                      )}

                      {solved && (
                        <p className="mt-3 rounded-lg bg-emerald-100/80 p-3 text-xs font-semibold text-emerald-950 dark:bg-emerald-500/20 dark:text-emerald-100">
                          {ch.explanation}
                        </p>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {/* 5. MES 3 ENGAGEMENTS (Page 10) */}
          {activeWorkshop === 'engagements' && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-7">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#1F2421] dark:text-[#F5F2EB]">
                    Nos 3 Engagements Girafe (+30 pts)
                  </h2>
                  <p className="mt-1 text-sm text-[#4E5853] dark:text-[#A9B7C6]">
                    Coche les 3 engagements de la page 10 et écris ton prénom pour signer ta charte pour une cour de
                    récré apaisée.
                  </p>
                </div>

                <div className="space-y-3">
                  {THREE_ENGAGEMENTS.map((eng) => {
                    const checked = Boolean(checkedEngagements[eng.id]);
                    return (
                      <label
                        key={eng.id}
                        className={`flex cursor-pointer items-start gap-3.5 rounded-xl border p-4 transition-colors ${
                          checked
                            ? 'border-emerald-400 bg-emerald-50/70 dark:border-emerald-500/50 dark:bg-emerald-500/15'
                            : 'border-[#E2D8C8] bg-[#FAF7F2] hover:border-amber-400 dark:border-[#2C3747] dark:bg-[#141B23]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) =>
                            setCheckedEngagements((prev) => ({ ...prev, [eng.id]: e.target.checked }))
                          }
                          className="mt-1 h-5 w-5 rounded border-slate-300 accent-emerald-600"
                        />
                        <div>
                          <p className="font-display text-base font-bold text-[#1F2421] dark:text-[#F5F2EB]">
                            {eng.number}. {eng.text}
                          </p>
                          <p className="mt-0.5 text-sm text-[#4E5853] dark:text-[#A9B7C6]">{eng.detail}</p>
                        </div>
                      </label>
                    );
                  })}
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <label className="sr-only" htmlFor="girafe-student-name">
                    Ton prénom (facultatif)
                  </label>
                  <input
                    id="girafe-student-name"
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Ton prénom (ex. Lina, Noah...)"
                    maxLength={40}
                    className="h-12 flex-1 rounded-xl border border-[#DDD3C3] bg-white px-4 text-sm font-medium text-[#1F2421] placeholder:text-[#7B8580] focus:border-amber-500 focus:outline-none dark:border-[#324052] dark:bg-[#141B23] dark:text-[#F5F2EB] dark:placeholder:text-[#7D8C9E]"
                  />
                  <button
                    type="button"
                    disabled={!allThreeChecked}
                    onClick={() => onSignPledge(studentName)}
                    className="h-12 rounded-xl bg-emerald-600 px-6 text-sm font-bold text-white transition-colors hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-45 dark:bg-emerald-400 dark:text-slate-950 dark:hover:bg-emerald-300"
                  >
                    {progress.pledgeSigned ? 'Mettre à jour ma signature' : 'Je signe mes 3 engagements'}
                  </button>
                </div>

                {progress.pledgeSigned && (
                  <div className="flex items-center gap-3 rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-emerald-950 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-100">
                    <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    <p className="text-sm font-semibold">
                      Bravo <strong>{progress.pledgeName}</strong> ! Ta charte Girafe est officiellement signée !
                    </p>
                  </div>
                )}
              </div>

              {/* Essential 3018 Anti-Bullying Rule from Page 10 */}
              <aside className="flex flex-col justify-between gap-4 rounded-2xl border border-rose-200 bg-rose-50 p-5 lg:col-span-5 dark:border-rose-500/40 dark:bg-rose-500/10">
                <div className="space-y-3">
                  <div className="flex items-center gap-2.5 text-rose-800 dark:text-rose-300">
                    <PhoneCall className="h-6 w-6 shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-xl font-bold">Attention : règle essentielle</h3>
                  </div>
                  <p className="text-sm font-semibold leading-relaxed text-rose-950 dark:text-rose-100">
                    La méthode Girafe ne remplace pas les adultes !
                  </p>
                  <p className="text-sm leading-relaxed text-rose-900 dark:text-rose-200">
                    Face au harcèlement répété ou à la violence, la Girafe va toujours chercher de l’aide. Parles-en à
                    un adulte de confiance (maîtresse, maître, directeur, parents, animateur) ou appelle le{' '}
                    <strong className="font-extrabold">3018</strong>.
                  </p>
                </div>

                <div className="rounded-xl bg-white/90 p-4 text-center dark:bg-[#19151B]">
                  <p className="text-xs font-bold tracking-wide text-rose-700 uppercase dark:text-rose-300">
                    Numéro national contre le harcèlement
                  </p>
                  <p className="mt-1 font-display text-3xl font-extrabold tracking-wider text-rose-700 dark:text-rose-400">
                    3018
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#4D5651] dark:text-[#B4C0CC]">
                    Gratuit · Anonyme · Confidentiel · Tu n’es jamais seul.
                  </p>
                </div>
              </aside>
            </div>
          )}
        </motion.section>
      </AnimatePresence>
    </div>
  );
}
