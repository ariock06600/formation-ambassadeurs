import { useState } from 'react';
import {
  Theater,
  Users,
  Clock,
  MapPin,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ShieldAlert,
  PhoneCall,
  MessageCircleQuestion,
  Sparkles,
  Maximize2,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BULLYING_SCENARIOS, THEATRE_SAFETY_RULES } from '../data/bullyingScenarios';
import type { LightboxImage } from './ImageLightbox';

interface RolePlayViewProps {
  completedScenarioIds: string[];
  onCompleteScenario: (scenarioId: string) => void;
  onOpenLightbox: (image: LightboxImage) => void;
}

const ROLE_STYLES = {
  sky: 'border-sky-200 bg-sky-50 text-sky-950 dark:border-sky-500/40 dark:bg-sky-500/15 dark:text-sky-100',
  rose: 'border-rose-200 bg-rose-50 text-rose-950 dark:border-rose-500/40 dark:bg-rose-500/15 dark:text-rose-100',
  emerald:
    'border-emerald-200 bg-emerald-50 text-emerald-950 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-100',
  amber:
    'border-amber-200 bg-amber-50 text-amber-950 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-100',
};

export function RolePlayView({ completedScenarioIds, onCompleteScenario, onOpenLightbox }: RolePlayViewProps) {
  const [selectedId, setSelectedId] = useState<string>(BULLYING_SCENARIOS[0].id);
  const [actIndex, setActIndex] = useState(0);
  const [playerNames, setPlayerNames] = useState<Record<string, string>>({});

  const scenario = BULLYING_SCENARIOS.find((s) => s.id === selectedId) ?? BULLYING_SCENARIOS[0];
  const currentAct = scenario.acts[actIndex];
  const isCompleted = completedScenarioIds.includes(scenario.id);

  const handleSelectScenario = (id: string) => {
    setSelectedId(id);
    setActIndex(0);
  };

  return (
    <div className="space-y-8">
      {/* Intro + 3018 Safety Banner */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <p className="text-sm font-semibold text-rose-700 dark:text-rose-400">
            Théâtre en classe · 4 scénarios contre le harcèlement scolaire
          </p>
          <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#1F2421] sm:text-4xl dark:text-[#F5F2EB]">
            Les 4 Jeux de Rôle : Stop au Harcèlement !
          </h1>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#4C5651] dark:text-[#B4C0CC]">
            Jouez ces 4 histoires en vrai par petits groupes de 4 élèves ! Vous apprendrez à dire STOP comme une Girafe,
            à devenir un témoin courageux et à alerter un adulte de confiance.
          </p>
        </div>

        <aside className="rounded-2xl border border-rose-200 bg-rose-50 p-4 shadow-xs lg:col-span-4 dark:border-rose-500/40 dark:bg-rose-500/10">
          <div className="flex items-start gap-3">
            <PhoneCall className="mt-0.5 h-5 w-5 shrink-0 text-rose-700 dark:text-rose-400" aria-hidden="true" />
            <div className="text-sm">
              <p className="font-display font-bold text-rose-950 dark:text-rose-100">
                Règle d’or : on n’affronte pas le harcèlement seul
              </p>
              <p className="mt-1 text-xs leading-relaxed text-rose-900 dark:text-rose-200">
                Parle toujours à un adulte de confiance ou appelle le <strong>3018</strong> (gratuit et anonyme).
              </p>
            </div>
          </div>
        </aside>
      </section>

      {/* CSS Grid Selector for the 4 Scenarios */}
      <section aria-label="Liste des 4 scénarios de jeu de rôle">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BULLYING_SCENARIOS.map((item) => {
            const active = item.id === scenario.id;
            const done = completedScenarioIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectScenario(item.id)}
                aria-current={active ? 'true' : undefined}
                className={`flex flex-col justify-between gap-3 rounded-2xl border p-4 text-left transition-all ${
                  active
                    ? 'border-amber-500 bg-amber-50/80 ring-2 ring-amber-400/50 dark:border-amber-400 dark:bg-amber-500/15'
                    : 'border-[#E2D8C8] bg-white hover:-translate-y-0.5 hover:border-amber-400 hover:shadow-md dark:border-[#2C3747] dark:bg-[#1B232D] dark:hover:border-amber-400/60'
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold tracking-wide text-amber-700 uppercase dark:text-amber-400">
                      Scénario {item.number}
                    </span>
                    {done && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        Joué
                      </span>
                    )}
                  </div>
                  <h2 className="font-display text-lg font-bold leading-snug text-[#1F2421] dark:text-[#F5F2EB]">
                    {item.title}
                  </h2>
                  <p className="text-xs font-medium text-[#5B6660] dark:text-[#9CAAB9]">{item.category}</p>
                </div>

                <div className="flex items-center gap-3 border-t border-[#EFE9DE] pt-2.5 text-xs font-semibold text-[#5B6660] dark:border-[#293444] dark:text-[#9CAAB9]">
                  <span className="inline-flex items-center gap-1">
                    <Users className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.playersCount}
                  </span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.duration}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Scenario Workspace */}
      <AnimatePresence mode="wait">
        <motion.div
          key={scenario.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="space-y-6"
        >
          {/* Context + PDF Illustration + Safety Rules */}
          <section className="grid grid-cols-1 gap-6 rounded-2xl border border-[#E2D8C8] bg-white p-5 shadow-sm sm:p-6 lg:grid-cols-12 dark:border-[#2D3947] dark:bg-[#1B232D]">
            <div className="space-y-4 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold text-[#5A655F] dark:text-[#9AA8B7]">
                <span className="text-amber-700 uppercase dark:text-amber-400">Scénario {scenario.number} / 4</span>
                <span>·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {scenario.place}
                </span>
                <span>·</span>
                <span>{scenario.category}</span>
              </div>

              <h2 className="font-display text-2xl font-extrabold text-[#1F2421] sm:text-3xl dark:text-[#F5F2EB]">
                {scenario.title}
              </h2>

              <p className="text-base leading-relaxed text-[#2D3530] dark:text-[#DCE4EE]">{scenario.summary}</p>

              <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-4 dark:border-amber-500/30 dark:bg-amber-500/10">
                <p className="text-xs font-bold tracking-wide text-amber-800 uppercase dark:text-amber-300">
                  Pourquoi c’est du harcèlement ?
                </p>
                <p className="mt-1 text-sm font-medium leading-relaxed text-amber-950 dark:text-amber-100">
                  {scenario.whyItIsBullying}
                </p>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-[#E7DFD3] bg-[#F2ECE1] dark:border-[#2C3747] dark:bg-[#11171F]">
                <div className="relative aspect-video w-full">
                  <img
                    src={scenario.illustrationPage}
                    alt={scenario.illustrationAlt}
                    referrerPolicy="no-referrer"
                    onClick={() =>
                      onOpenLightbox({
                        src: scenario.illustrationPage,
                        alt: scenario.illustrationAlt,
                        caption: `Illustration associée — ${scenario.title}`,
                      })
                    }
                    className="h-full w-full cursor-zoom-in object-cover"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      onOpenLightbox({
                        src: scenario.illustrationPage,
                        alt: scenario.illustrationAlt,
                        caption: `Illustration associée — ${scenario.title}`,
                      })
                    }
                    aria-label="Agrandir l’illustration"
                    className="absolute right-2.5 bottom-2.5 flex h-9 items-center gap-1.5 rounded-lg bg-slate-950/80 px-2.5 text-xs font-semibold text-white backdrop-blur-xs hover:bg-slate-900"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Agrandir</span>
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-[#E7DFD3] bg-[#FAF7F2] p-4 dark:border-[#2C3747] dark:bg-[#141B23]">
                <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-[#2D3530] uppercase dark:text-[#E2E8F0]">
                  <ShieldAlert className="h-4 w-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                  <span>Règles d’or du jeu de rôle en classe</span>
                </div>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#4C5651] dark:text-[#B4C0CC]">
                  {THEATRE_SAFETY_RULES.map((rule) => (
                    <li key={rule}>• {rule}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Step 1: Role Distribution Cards (CSS Grid 4 columns) */}
          <section className="space-y-4">
            <div>
              <h3 className="font-display text-xl font-bold text-[#1F2421] dark:text-[#F5F2EB]">
                1. Distribuez les 4 rôles dans le groupe
              </h3>
              <p className="text-sm text-[#545E59] dark:text-[#9CAAB9]">
                Vous pouvez écrire le prénom de chaque élève acteur sur sa carte avant de commencer la scène.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {scenario.roles.map((role) => {
                const inputKey = `${scenario.id}-${role.id}`;
                return (
                  <article
                    key={role.id}
                    className={`flex flex-col justify-between gap-3 rounded-2xl border p-4 ${ROLE_STYLES[role.badgeColor]}`}
                  >
                    <div className="space-y-2">
                      <p className="text-xs font-bold tracking-wide uppercase opacity-80">{role.roleType}</p>
                      <h4 className="font-display text-xl font-extrabold">{role.characterName}</h4>
                      <p className="text-sm leading-relaxed">{role.mission}</p>
                      <p className="text-xs font-semibold opacity-85">Conseil : {role.helpfulTip}</p>
                    </div>

                    <div className="pt-2">
                      <label htmlFor={`player-${inputKey}`} className="sr-only">
                        Élève qui joue {role.characterName}
                      </label>
                      <input
                        id={`player-${inputKey}`}
                        type="text"
                        value={playerNames[inputKey] || ''}
                        onChange={(e) => setPlayerNames((prev) => ({ ...prev, [inputKey]: e.target.value }))}
                        placeholder={`Joué par... (prénom)`}
                        maxLength={24}
                        className="h-10 w-full rounded-lg border border-black/15 bg-white/85 px-3 text-xs font-semibold text-[#1F2421] placeholder:text-[#6B746F] focus:border-amber-500 focus:outline-none dark:border-white/15 dark:bg-[#11161C]/80 dark:text-[#F5F2EB] dark:placeholder:text-[#8C9BA9]"
                      />
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Step 2: Live 3-Act Script Guide */}
          <section className="rounded-2xl border border-[#E2D8C8] bg-white p-5 shadow-sm sm:p-6 dark:border-[#2D3947] dark:bg-[#1B232D]">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EFE9DE] pb-4 dark:border-[#283342]">
              <div>
                <h3 className="font-display text-xl font-bold text-[#1F2421] dark:text-[#F5F2EB]">
                  2. À vous de jouer la scène !
                </h3>
                <p className="text-sm text-[#545E59] dark:text-[#9CAAB9]">
                  Suivez les 3 actes un par un. Vous pouvez lire les phrases ou inventer avec vos propres mots.
                </p>
              </div>

              <div className="flex items-center gap-2">
                {scenario.acts.map((act, idx) => (
                  <button
                    key={act.actNumber}
                    type="button"
                    onClick={() => setActIndex(idx)}
                    className={`h-10 rounded-lg px-3.5 text-sm font-bold transition-colors ${
                      actIndex === idx
                        ? 'bg-amber-500 text-white dark:bg-amber-400 dark:text-slate-950'
                        : 'border border-[#DDD3C3] bg-[#FAF7F2] text-[#2D3530] hover:border-amber-400 dark:border-[#324052] dark:bg-[#141B23] dark:text-[#DCE4EE]'
                    }`}
                  >
                    Acte {act.actNumber}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <h4 className="font-display text-lg font-bold text-amber-800 dark:text-amber-300">
                  {currentAct.title}
                </h4>
                <p className="text-sm text-[#4C5651] dark:text-[#B4C0CC]">Objectif : {currentAct.goal}</p>
              </div>

              <div className="space-y-3">
                {currentAct.dialogueGuides.map((line, i) => {
                  const matchingRole = scenario.roles.find((r) => r.characterName === line.speaker);
                  const assignedName = matchingRole ? playerNames[`${scenario.id}-${matchingRole.id}`] : '';
                  return (
                    <div
                      key={`${line.speaker}-${i}`}
                      className="rounded-xl border border-[#E7DFD3] bg-[#FAF7F2] p-4 dark:border-[#2C3747] dark:bg-[#141B23]"
                    >
                      <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                        <span className="text-[#1F2421] dark:text-[#F5F2EB]">
                          {line.speaker}
                          {assignedName ? ` (${assignedName})` : ''}
                        </span>
                        <span className="text-[#7D8782] dark:text-[#6F7E90]">·</span>
                        <span className="text-amber-700 dark:text-amber-400">{line.roleType}</span>
                      </div>
                      <p className="mt-1.5 text-base font-semibold leading-relaxed text-[#1F2421] dark:text-[#F5F2EB]">
                        {line.line}
                      </p>
                      {line.note && (
                        <p className="mt-1 text-xs font-medium text-[#5A655F] dark:text-[#98A6B5]">
                          Indication : {line.note}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  disabled={actIndex === 0}
                  onClick={() => setActIndex((i) => Math.max(0, i - 1))}
                  className="flex h-11 items-center gap-1.5 rounded-xl border border-[#DDD3C3] bg-white px-4 text-sm font-semibold text-[#1F2421] transition hover:border-amber-400 disabled:opacity-40 dark:border-[#324052] dark:bg-[#141B23] dark:text-[#F5F2EB]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Acte précédent</span>
                </button>

                {actIndex < scenario.acts.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setActIndex((i) => Math.min(scenario.acts.length - 1, i + 1))}
                    className="flex h-11 items-center gap-1.5 rounded-xl bg-amber-500 px-5 text-sm font-bold text-white transition hover:bg-amber-600 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
                  >
                    <span>Passer à l’acte {actIndex + 2}</span>
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onCompleteScenario(scenario.id)}
                    className="flex h-11 items-center gap-2 rounded-xl bg-emerald-600 px-5 text-sm font-bold text-white shadow-xs transition hover:bg-emerald-700 dark:bg-emerald-400 dark:text-slate-950 dark:hover:bg-emerald-300"
                  >
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {isCompleted
                        ? 'Scénario déjà validé (+40 pts)'
                        : 'Nous avons joué ce scénario en vrai ! (+40 pts)'}
                    </span>
                  </button>
                )}
              </div>
            </div>
          </section>

          {/* Step 3: Class Debriefing + Takeaway */}
          <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-[#E2D8C8] bg-white p-5 lg:col-span-7 dark:border-[#2D3947] dark:bg-[#1B232D]">
              <div className="flex items-center gap-2 text-lg font-bold text-[#1F2421] dark:text-[#F5F2EB]">
                <MessageCircleQuestion className="h-5 w-5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                <h3 className="font-display">3. Questions pour discuter ensemble après la scène</h3>
              </div>
              <ol className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#353E39] dark:text-[#D5DEE8]">
                {scenario.debriefQuestions.map((q, idx) => (
                  <li key={q} className="rounded-xl bg-[#FAF7F2] p-3 dark:bg-[#141B23]">
                    <span className="font-bold text-amber-700 dark:text-amber-400">{idx + 1}. </span>
                    {q}
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-5 lg:col-span-5 dark:border-emerald-500/35 dark:bg-emerald-500/10">
              <div>
                <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300">
                  <Theater className="h-5 w-5" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold">Ce qu’il faut retenir</h3>
                </div>
                <p className="mt-2 text-sm font-semibold leading-relaxed text-emerald-950 dark:text-emerald-100">
                  {scenario.keyTakeaway}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onCompleteScenario(scenario.id)}
                className={`flex h-12 w-full items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold transition-colors ${
                  isCompleted
                    ? 'border border-emerald-400 bg-white text-emerald-800 dark:border-emerald-500/50 dark:bg-[#14231E] dark:text-emerald-200'
                    : 'bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-400 dark:text-slate-950 dark:hover:bg-emerald-300'
                }`}
              >
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                <span>{isCompleted ? 'Scénario validé ! Bravo les acteurs' : 'Valider ce jeu de rôle (+40 pts)'}</span>
              </button>
            </div>
          </section>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
