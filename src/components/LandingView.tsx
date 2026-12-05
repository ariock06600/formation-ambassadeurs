import { ArrowRight, Award, PhoneCall, PlusCircle, Shield, ShieldAlert, ShieldPlus, Heart, Headphones, Megaphone, Globe, CheckCircle2, Play } from 'lucide-react';
import {
  type ProgressState,
  MAX_POSSIBLE_SCORE,
  computeScore,
  getCurrentLevel,
  evaluateBadges,
} from '../utils/rewards';

interface LandingViewProps {
  progress: ProgressState;
  onOpenMinisite: (minisite: 'ambassadeur' | 'girafe' | 'ecoute' | 'physique' | 'verbal' | 'moral' | 'cyber') => void;
  onOpenBadges: () => void;
  onReplayIntro: () => void;
}

export function LandingView({ progress, onOpenMinisite, onOpenBadges, onReplayIntro }: LandingViewProps) {
  const score = computeScore(progress);
  const level = getCurrentLevel(score);
  const badges = evaluateBadges(progress);
  const unlockedBadges = badges.filter((b) => b.unlocked).length;

  // Progress calculations per standalone PDF minisite
  const ambassadeurStepsDone = progress.ambassadeurPagesRead.length + progress.ambassadeurRoleQuizSolved.length;
  const ambassadeurStepsTotal = 16; // 10 pages + 6 role quiz
  const ambassadeurPercent = Math.round((ambassadeurStepsDone / ambassadeurStepsTotal) * 100);

  const girafeStepsDone =
    progress.pagesRead.length +
    progress.chacalQuizSolved.length +
    progress.icebergMatched.length +
    progress.simulatorSolved.length +
    progress.listeningSolved.length +
    (progress.pledgeSigned ? 1 : 0) +
    progress.rolePlaysCompleted.length;
  const girafeStepsTotal = 31; // 10 pages + 17 atelier + 4 roleplays
  const girafePercent = Math.round((girafeStepsDone / girafeStepsTotal) * 100);

  const ecouteStepsDone =
    progress.ecoutePagesRead.length + progress.ecouteQuizSolved.length + (progress.ecouteCertSigned ? 1 : 0);
  const ecouteStepsTotal = 19; // 10 pages + 8 défis + 1 certificat
  const ecoutePercent = Math.round((ecouteStepsDone / ecouteStepsTotal) * 100);

  const physiqueStepsDone =
    progress.physiquePagesRead.length + progress.physiqueQuizSolved.length + (progress.physiquePledgeSigned ? 1 : 0);
  const physiqueStepsTotal = 19; // 10 pages + 8 défis + 1 carnet signé
  const physiquePercent = Math.round((physiqueStepsDone / physiqueStepsTotal) * 100);

  const verbalStepsDone =
    progress.verbalPagesRead.length + progress.verbalQuizSolved.length + (progress.verbalMissionSigned ? 1 : 0);
  const verbalStepsTotal = 19; // 10 pages + 8 défis + 1 mission relevée
  const verbalPercent = Math.round((verbalStepsDone / verbalStepsTotal) * 100);

  const moralStepsDone =
    progress.moralPagesRead.length + progress.moralQuizSolved.length + (progress.moralAllianceSigned ? 1 : 0);
  const moralStepsTotal = 19; // 10 pages + 8 défis + 1 alliance signée
  const moralPercent = Math.round((moralStepsDone / moralStepsTotal) * 100);

  const cyberStepsDone =
    progress.cyberPagesRead.length + progress.cyberQuizSolved.length + (progress.cyberShieldSigned ? 1 : 0);
  const cyberStepsTotal = 19; // 10 pages + 8 défis + 1 bouclier activé
  const cyberPercent = Math.round((cyberStepsDone / cyberStepsTotal) * 100);

  return (
    <div className="space-y-10">
      {/* 1. CLEAN PORTAL HERO */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
        <div className="space-y-3 lg:col-span-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <p className="text-sm font-bold text-amber-700 dark:text-amber-400">
              Portail de formation CM1–CM2 · Groupe Bouclier Notre-Dame de la Tramontane
            </p>
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-1 rounded-lg border border-amber-300/80 bg-amber-50/90 px-2.5 py-1 text-xs font-bold text-amber-900 transition-colors hover:bg-amber-100 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-200 dark:hover:bg-amber-500/25"
            >
              <Play className="h-3 w-3 fill-current" aria-hidden="true" />
              <span>Revoir l’intro</span>
            </button>
          </div>
          <h1 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-[1.08] tracking-tight text-[#1F2421] dark:text-[#F5F2EB]">
            Formation des Élèves Ambassadeurs contre le Harcèlement
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-[#46504B] sm:text-lg dark:text-[#B8C4D0]">
            Choisis une miniature ci-dessous pour ouvrir son mini-site de formation. Chaque guide illustré propose ses
            propres activités, défis et badges à débloquer.
          </p>
        </div>

        {/* Live Student Summary Card */}
        <div className="rounded-2xl border border-[#E2D8C8] bg-white p-4 shadow-xs lg:col-span-4 dark:border-[#2D3947] dark:bg-[#1B232D]">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-xs font-bold tracking-wide text-[#5E6963] uppercase dark:text-[#98A6B5]">
                Ton grade actuel
              </p>
              <p className="font-display text-lg font-extrabold text-[#1F2421] dark:text-[#F5F2EB]">{level.title}</p>
            </div>
            <button
              type="button"
              onClick={onOpenBadges}
              className="flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-amber-100/90 px-3 text-xs font-bold whitespace-nowrap text-amber-950 transition hover:bg-amber-200/80 dark:bg-amber-500/20 dark:text-amber-200 dark:hover:bg-amber-500/30"
            >
              <Award className="h-4 w-4" aria-hidden="true" />
              <span>{unlockedBadges}/{badges.length} badges</span>
            </button>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs font-semibold text-[#545E59] dark:text-[#9CAAB9]">
            <span>Score global de la formation</span>
            <span className="font-bold tabular-nums text-amber-700 dark:text-amber-400">
              {score} / {MAX_POSSIBLE_SCORE} pts
            </span>
          </div>
        </div>
      </section>

      {/* 2. MINIATURES DES FORMATIONS (1 PDF = 1 Mini-site séparé) */}
      <section aria-labelledby="miniatures-formations-titre" className="space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2
              id="miniatures-formations-titre"
              className="font-display text-2xl font-extrabold text-[#1F2421] sm:text-3xl dark:text-[#F5F2EB]"
            >
              Choisis ta formation
            </h2>
            <p className="text-sm text-[#545E59] dark:text-[#9CAAB9]">
              Clique sur une miniature pour entrer dans son mini-site interactif dédié.
            </p>
          </div>
          <span className="text-xs font-bold text-[#5E6963] dark:text-[#98A6B5]">
            7 mini-sites disponibles · Parcours évolutif
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* MINIATURE 1 — PDF : Guide de l'élève Ambassadeur */}
          <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2D8C8] bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-sky-500 hover:shadow-lg dark:border-[#2D3947] dark:bg-[#1B232D] dark:hover:border-sky-400">
            <button
              type="button"
              onClick={() => onOpenMinisite('ambassadeur')}
              className="relative aspect-video w-full overflow-hidden bg-[#F2ECE1] text-left focus-visible:outline-2 focus-visible:outline-sky-600 dark:bg-[#10161D]"
            >
              <img
                src="/assets/ambassadeur/page-01.jpg"
                alt="Miniature de la formation : Le rôle de l’Ambassadeur — Mission Ambassadeur, le guide officiel"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              {ambassadeurPercent === 100 && (
                <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-bold text-white shadow-sm">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Terminé
                </span>
              )}
            </button>

            <div className="flex flex-1 flex-col justify-between gap-5 p-5">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-sky-700 dark:text-sky-400">
                  <Shield className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>MINI-SITE 01 · 10 PAGES + QUIZ</span>
                </div>
                <h3 className="font-display text-2xl font-extrabold leading-snug text-[#1F2421] dark:text-[#F5F2EB]">
                  Le rôle de l’Ambassadeur
                </h3>
                <p className="text-sm leading-relaxed text-[#4C5651] dark:text-[#B4C0CC]">
                  Découvre le guide officiel du Groupe Bouclier : devenir un pont entre élèves et adultes, suivre la
                  Chaîne de l’Entraide et éviter les faux rôles.
                </p>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between text-xs font-bold text-[#545E59] dark:text-[#9CAAB9]">
                    <span>Avancement</span>
                    <span className="tabular-nums text-sky-700 dark:text-sky-400">{ambassadeurPercent}%</span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#EFE9DE] dark:bg-[#283342]">
                    <div
                      className="h-full rounded-full bg-sky-600 transition-all duration-300 dark:bg-sky-400"
                      style={{ width: `${ambassadeurPercent}%` }}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenMinisite('ambassadeur')}
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-sky-700 px-4 text-sm font-bold text-white transition-colors hover:bg-sky-800 dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300"
                >
                  <span>Ouvrir la formation Ambassadeur</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>

          {/* MINIATURE 2 — PDF : Le Secret de la Girafe */}
          <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2D8C8] bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-amber-500 hover:shadow-lg dark:border-[#2D3947] dark:bg-[#1B232D] dark:hover:border-amber-400">
            <button
              type="button"
              onClick={() => onOpenMinisite('girafe')}
              className="relative aspect-video w-full overflow-hidden bg-[#F2ECE1] text-left focus-visible:outline-2 focus-visible:outline-amber-600 dark:bg-[#10161D]"
            >
              <img
                src="/assets/pages/page-01.jpg"
                alt="Miniature de la formation : Le Secret de la Girafe — Ton guide pour te faire comprendre sans crier"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              {girafePercent === 100 && (
                <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-bold text-white shadow-sm">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Terminé
                </span>
              )}
            </button>

            <div className="flex flex-1 flex-col justify-between gap-5 p-5">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-amber-700 dark:text-amber-400">
                  <Heart className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>MINI-SITE 02 · GUIDE, ATELIER &amp; THÉÂTRE</span>
                </div>
                <h3 className="font-display text-2xl font-extrabold leading-snug text-[#1F2421] dark:text-[#F5F2EB]">
                  Le Secret de la Girafe
                </h3>
                <p className="text-sm leading-relaxed text-[#4C5651] dark:text-[#B4C0CC]">
                  Apprends à te faire comprendre sans crier : 10 pages illustrées, 5 ateliers d’entraînement et 4 jeux de
                  rôle contre le harcèlement à jouer en classe.
                </p>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between text-xs font-bold text-[#545E59] dark:text-[#9CAAB9]">
                    <span>Avancement</span>
                    <span className="tabular-nums text-amber-700 dark:text-amber-400">{girafePercent}%</span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#EFE9DE] dark:bg-[#283342]">
                    <div
                      className="h-full rounded-full bg-amber-500 transition-all duration-300 dark:bg-amber-400"
                      style={{ width: `${girafePercent}%` }}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenMinisite('girafe')}
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 text-sm font-bold text-white transition-colors hover:bg-amber-600 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
                >
                  <span>Ouvrir la formation Girafe</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>

          {/* MINIATURE 3 — PDF : Le Super-Pouvoir de l'Écoute Active */}
          <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2D8C8] bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-emerald-500 hover:shadow-lg dark:border-[#2D3947] dark:bg-[#1B232D] dark:hover:border-emerald-400">
            <button
              type="button"
              onClick={() => onOpenMinisite('ecoute')}
              className="relative aspect-video w-full overflow-hidden bg-[#F2ECE1] text-left focus-visible:outline-2 focus-visible:outline-emerald-600 dark:bg-[#10161D]"
            >
              <img
                src="/assets/ecoute/page-01.jpg"
                alt="Miniature de la formation : L’Écoute Active — Ton Super-Pouvoir Secret !"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              {ecoutePercent === 100 && (
                <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-bold text-white shadow-sm">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Terminé
                </span>
              )}
            </button>

            <div className="flex flex-1 flex-col justify-between gap-5 p-5">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                  <Headphones className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>MINI-SITE 03 · 5 OUTILS &amp; CERTIFICAT</span>
                </div>
                <h3 className="font-display text-2xl font-extrabold leading-snug text-[#1F2421] dark:text-[#F5F2EB]">
                  L’Écoute Active
                </h3>
                <p className="text-sm leading-relaxed text-[#4C5651] dark:text-[#B4C0CC]">
                  Maîtrise ton super-pouvoir secret : 10 planches illustrées, les 5 outils du Super-Écouteur, le défi
                  des Portes Ouvertes et ton certificat à signer.
                </p>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between text-xs font-bold text-[#545E59] dark:text-[#9CAAB9]">
                    <span>Avancement</span>
                    <span className="tabular-nums text-emerald-700 dark:text-emerald-400">{ecoutePercent}%</span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#EFE9DE] dark:bg-[#283342]">
                    <div
                      className="h-full rounded-full bg-emerald-600 transition-all duration-300 dark:bg-emerald-400"
                      style={{ width: `${ecoutePercent}%` }}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenMinisite('ecoute')}
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 text-sm font-bold text-white transition-colors hover:bg-emerald-700 dark:bg-emerald-400 dark:text-slate-950 dark:hover:bg-emerald-300"
                >
                  <span>Ouvrir la formation Écoute Active</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>

          {/* MINIATURE 4 — PDF : Mission Zéro Harcèlement (Harcèlement Physique) */}
          <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2D8C8] bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-rose-500 hover:shadow-lg dark:border-[#2D3947] dark:bg-[#1B232D] dark:hover:border-rose-400">
            <button
              type="button"
              onClick={() => onOpenMinisite('physique')}
              className="relative aspect-video w-full overflow-hidden bg-[#0E182B] text-left focus-visible:outline-2 focus-visible:outline-rose-600"
            >
              <img
                src="/assets/physique/page-01.jpg"
                alt="Miniature de la formation : Mission Zéro Harcèlement — Le Carnet de Bord contre le harcèlement physique"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              {physiquePercent === 100 && (
                <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-bold text-white shadow-sm">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Terminé
                </span>
              )}
            </button>

            <div className="flex flex-1 flex-col justify-between gap-5 p-5">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-rose-700 dark:text-rose-400">
                  <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>MINI-SITE 04 · RADAR &amp; PROTOCOLE D’URGENCE</span>
                </div>
                <h3 className="font-display text-2xl font-extrabold leading-snug text-[#1F2421] dark:text-[#F5F2EB]">
                  Mission : Zéro Harcèlement
                </h3>
                <p className="text-sm leading-relaxed text-[#4C5651] dark:text-[#B4C0CC]">
                  Repère, comprends et stoppe le harcèlement physique : 10 pages du Carnet de Bord, le Radar des
                  comportements, le Protocole 1-2-3 et tes 3 engagements.
                </p>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between text-xs font-bold text-[#545E59] dark:text-[#9CAAB9]">
                    <span>Avancement</span>
                    <span className="tabular-nums text-rose-700 dark:text-rose-400">{physiquePercent}%</span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#EFE9DE] dark:bg-[#283342]">
                    <div
                      className="h-full rounded-full bg-rose-600 transition-all duration-300 dark:bg-rose-400"
                      style={{ width: `${physiquePercent}%` }}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenMinisite('physique')}
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-rose-600 px-4 text-sm font-bold text-white transition-colors hover:bg-rose-700 dark:bg-rose-400 dark:text-slate-950 dark:hover:bg-rose-300"
                >
                  <span>Ouvrir la formation Zéro Harcèlement</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>

          {/* MINIATURE 5 — PDF : Harcèlement Verbal */}
          <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2D8C8] bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-violet-500 hover:shadow-lg dark:border-[#2D3947] dark:bg-[#1B232D] dark:hover:border-violet-400">
            <button
              type="button"
              onClick={() => onOpenMinisite('verbal')}
              className="relative aspect-video w-full overflow-hidden bg-[#F2ECE1] text-left focus-visible:outline-2 focus-visible:outline-violet-600 dark:bg-[#10161D]"
            >
              <img
                src="/assets/verbal/page-01.jpg"
                alt="Miniature de la formation : Vaincre le Harcèlement Verbal — Mission Ambassadeur, ton guide secret"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              {verbalPercent === 100 && (
                <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-bold text-white shadow-sm">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Terminé
                </span>
              )}
            </button>

            <div className="flex flex-1 flex-col justify-between gap-5 p-5">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-violet-700 dark:text-violet-400">
                  <Megaphone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>MINI-SITE 05 · RADAR DES MOTS &amp; MISSION</span>
                </div>
                <h3 className="font-display text-2xl font-extrabold leading-snug text-[#1F2421] dark:text-[#F5F2EB]">
                  Harcèlement Verbal
                </h3>
                <p className="text-sm leading-relaxed text-[#4C5651] dark:text-[#B4C0CC]">
                  Repère les 5 mots blessants, déjoue le piège du silence, soutiens tes camarades et relève la mission
                  avec toute l’équipe de l’école.
                </p>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between text-xs font-bold text-[#545E59] dark:text-[#9CAAB9]">
                    <span>Avancement</span>
                    <span className="tabular-nums text-violet-700 dark:text-violet-400">{verbalPercent}%</span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#EFE9DE] dark:bg-[#283342]">
                    <div
                      className="h-full rounded-full bg-violet-600 transition-all duration-300 dark:bg-violet-400"
                      style={{ width: `${verbalPercent}%` }}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenMinisite('verbal')}
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 text-sm font-bold text-white transition-colors hover:bg-violet-700 dark:bg-violet-400 dark:text-slate-950 dark:hover:bg-violet-300"
                >
                  <span>Ouvrir la formation Harcèlement Verbal</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>

          {/* MINIATURE 6 — PDF : Harcèlement Moral */}
          <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2D8C8] bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-teal-500 hover:shadow-lg dark:border-[#2D3947] dark:bg-[#1B232D] dark:hover:border-teal-400">
            <button
              type="button"
              onClick={() => onOpenMinisite('moral')}
              className="relative aspect-video w-full overflow-hidden bg-[#F2ECE1] text-left focus-visible:outline-2 focus-visible:outline-teal-600 dark:bg-[#10161D]"
            >
              <img
                src="/assets/moral/page-01.jpg"
                alt="Miniature de la formation : Harcèlement Moral — Mission Zéro Harcèlement, le guide officiel pour protéger, soutenir et agir"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              {moralPercent === 100 && (
                <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-bold text-white shadow-sm">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Terminé
                </span>
              )}
            </button>

            <div className="flex flex-1 flex-col justify-between gap-5 p-5">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-teal-700 dark:text-teal-400">
                  <ShieldPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>MINI-SITE 06 · PIÈGES, URGENCE &amp; ALLIANCE</span>
                </div>
                <h3 className="font-display text-2xl font-extrabold leading-snug text-[#1F2421] dark:text-[#F5F2EB]">
                  Harcèlement Moral
                </h3>
                <p className="text-sm leading-relaxed text-[#4C5651] dark:text-[#B4C0CC]">
                  Démasque la violence invisible et les 4 pièges, applique le Code d’Urgence en sécurité et utilise les
                  Mots qui Guérissent.
                </p>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between text-xs font-bold text-[#545E59] dark:text-[#9CAAB9]">
                    <span>Avancement</span>
                    <span className="tabular-nums text-teal-700 dark:text-teal-400">{moralPercent}%</span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#EFE9DE] dark:bg-[#283342]">
                    <div
                      className="h-full rounded-full bg-teal-600 transition-all duration-300 dark:bg-teal-400"
                      style={{ width: `${moralPercent}%` }}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenMinisite('moral')}
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 text-sm font-bold text-white transition-colors hover:bg-teal-800 dark:bg-teal-400 dark:text-slate-950 dark:hover:bg-teal-300"
                >
                  <span>Ouvrir la formation Harcèlement Moral</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>

          {/* MINIATURE 7 — PDF : Mission Stop au Cyberharcèlement */}
          <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2D8C8] bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-indigo-500 hover:shadow-lg dark:border-[#2D3947] dark:bg-[#1B232D] dark:hover:border-indigo-400">
            <button
              type="button"
              onClick={() => onOpenMinisite('cyber')}
              className="relative aspect-video w-full overflow-hidden bg-[#F2ECE1] text-left focus-visible:outline-2 focus-visible:outline-indigo-600 dark:bg-[#10161D]"
            >
              <img
                src="/assets/cyber/page-01.jpg"
                alt="Miniature de la formation : Mission Stop au Cyberharcèlement — Le manuel officiel d’entraînement pour les Super-Ambassadeurs du Web"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              {cyberPercent === 100 && (
                <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-bold text-white shadow-sm">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Terminé
                </span>
              )}
            </button>

            <div className="flex flex-1 flex-col justify-between gap-5 p-5">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-indigo-700 dark:text-indigo-400">
                  <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>MINI-SITE 07 · RADAR &amp; 4 SUPER-POUVOIRS</span>
                </div>
                <h3 className="font-display text-2xl font-extrabold leading-snug text-[#1F2421] dark:text-[#F5F2EB]">
                  Cyberharcèlement
                </h3>
                <p className="text-sm leading-relaxed text-[#4C5651] dark:text-[#B4C0CC]">
                  Deviens Protecteur du Web : repère les dangers évidents et invisibles derrière les écrans et active
                  tes 4 super-pouvoirs en ligne.
                </p>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between text-xs font-bold text-[#545E59] dark:text-[#9CAAB9]">
                    <span>Avancement</span>
                    <span className="tabular-nums text-indigo-700 dark:text-indigo-400">{cyberPercent}%</span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#EFE9DE] dark:bg-[#283342]">
                    <div
                      className="h-full rounded-full bg-indigo-600 transition-all duration-300 dark:bg-indigo-400"
                      style={{ width: `${cyberPercent}%` }}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenMinisite('cyber')}
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-indigo-700 px-4 text-sm font-bold text-white transition-colors hover:bg-indigo-800 dark:bg-indigo-400 dark:text-slate-950 dark:hover:bg-indigo-300"
                >
                  <span>Ouvrir la formation Cyberharcèlement</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>

          {/* Balanced Evolutive Companion Card filling Row 3 on Tablet (1 col) & Desktop (2 cols) */}
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-dashed border-[#D3C6B2] bg-[#F5EFE6]/70 p-6 md:col-span-1 lg:col-span-2 dark:border-[#344356] dark:bg-[#151C24]">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-amber-700 uppercase dark:text-amber-400">
                <PlusCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Parcours évolutif · 70 planches prêtes</span>
              </div>
              <h3 className="font-display text-2xl font-extrabold text-[#1F2421] dark:text-[#F5F2EB]">
                Une formation complète qui grandit avec la classe
              </h3>
              <p className="max-w-2xl text-sm leading-relaxed text-[#46504B] dark:text-[#B4C0CC]">
                7 mini-sites indépendants sont déjà ouverts (rôle d’Ambassadeur, Secret de la Girafe, Écoute Active,
                harcèlement physique, verbal, moral et cyberharcèlement). Chaque nouveau livret PDF s’ajoutera ici en
                miniature avec ses propres défis et badges.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-[#E2D8C8] bg-white px-4 py-3 dark:border-[#2C3747] dark:bg-[#1B232D]">
                <p className="font-display text-2xl font-extrabold tabular-nums text-[#1F2421] dark:text-[#F5F2EB]">
                  70
                </p>
                <p className="text-xs font-semibold text-[#5E6963] dark:text-[#98A6B5]">Planches illustrées</p>
              </div>
              <div className="rounded-xl border border-[#E2D8C8] bg-white px-4 py-3 dark:border-[#2C3747] dark:bg-[#1B232D]">
                <p className="font-display text-2xl font-extrabold tabular-nums text-amber-700 dark:text-amber-400">
                  {badges.length}
                </p>
                <p className="text-xs font-semibold text-[#5E6963] dark:text-[#98A6B5]">Badges à gagner</p>
              </div>
              <div className="rounded-xl border border-[#E2D8C8] bg-white px-4 py-3 dark:border-[#2C3747] dark:bg-[#1B232D]">
                <p className="font-display text-2xl font-extrabold tabular-nums text-emerald-700 dark:text-emerald-400">
                  {MAX_POSSIBLE_SCORE}
                </p>
                <p className="text-xs font-semibold text-[#5E6963] dark:text-[#98A6B5]">Points max</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. RAPPEL SÉCURITÉ 3018 & GROUPE BOUCLIER */}
      <aside className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-rose-200 bg-rose-50 p-5 sm:flex-row sm:items-center dark:border-rose-500/40 dark:bg-rose-500/10">
        <div className="flex items-start gap-3.5">
          <PhoneCall className="mt-0.5 h-6 w-6 shrink-0 text-rose-700 dark:text-rose-400" aria-hidden="true" />
          <div>
            <p className="font-display text-lg font-bold text-rose-950 dark:text-rose-100">
              Règle d’or de toute la formation : tu n’es jamais seul
            </p>
            <p className="mt-0.5 text-sm leading-relaxed text-rose-900 dark:text-rose-200">
              Face au harcèlement ou à la violence, préviens toujours un adulte du Groupe Bouclier (directeur, maîtresse,
              maître, parents) ou appelle le <strong>3018</strong> (gratuit, anonyme et confidentiel).
            </p>
          </div>
        </div>
        <span className="shrink-0 font-display text-3xl font-extrabold tracking-wide text-rose-700 dark:text-rose-400">
          3018
        </span>
      </aside>
    </div>
  );
}
