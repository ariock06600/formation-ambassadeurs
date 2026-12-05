import { useState } from 'react';
import {
  BookOpen,
  Library,
  Scale,
  Compass,
  Sparkles,
  Ear,
  HeartHandshake,
  Theater,
  ShieldCheck,
  Users,
  Award,
  Shield,
  Headphones,
  KeyRound,
  Medal,
  Radar,
  ShieldAlert,
  FileCheck2,
  MessageSquareOff,
  Megaphone,
  Handshake,
  Search,
  ShieldPlus,
  Heart,
  Globe,
  Zap,
  Laptop,
  Lock,
  Trophy,
  RotateCcw,
} from 'lucide-react';
import {
  type ProgressState,
  MAX_POSSIBLE_SCORE,
  computeScore,
  getCurrentLevel,
  getLevelProgressPercent,
  evaluateBadges,
  type EvaluatedBadge,
} from '../utils/rewards';

export type BadgesScope = 'all' | 'ambassadeur' | 'girafe' | 'ecoute' | 'physique' | 'verbal' | 'moral' | 'cyber';

interface BadgesViewProps {
  progress: ProgressState;
  initialScope?: BadgesScope;
  onResetProgress: () => void;
}

const AMBASSADEUR_BADGE_IDS = new Set(['pont-confiance', 'ambassadeur-certifie', 'bouclier-equipe']);
const ECOUTE_BADGE_IDS = new Set(['super-ecouteur-debutant', 'champion-ecoute', 'heros-empathie']);
const PHYSIQUE_BADGE_IDS = new Set(['vigie-radar', 'protecteur-ecole', 'mission-acceptee']);
const VERBAL_BADGE_IDS = new Set(['detecteur-mots', 'briseur-silence', 'equipe-respect']);
const MORAL_BADGE_IDS = new Set(['detective-invisible', 'gardien-estime', 'alliance-empathie']);
const CYBER_BADGE_IDS = new Set(['vigie-web', 'protecteur-web', 'super-ambassadeur-web']);

const ICON_MAP: Record<EvaluatedBadge['iconName'], typeof BookOpen> = {
  BookOpen,
  Library,
  Scale,
  Compass,
  Sparkles,
  Ear,
  HeartHandshake,
  Theater,
  ShieldCheck,
  Users,
  Award,
  Shield,
  Headphones,
  KeyRound,
  Medal,
  Radar,
  ShieldAlert,
  FileCheck2,
  MessageSquareOff,
  Megaphone,
  Handshake,
  Search,
  ShieldPlus,
  Heart,
  Globe,
  Zap,
  Laptop,
};

const ACCENT_UNLOCKED: Record<EvaluatedBadge['accent'], string> = {
  amber: 'border-amber-300 bg-amber-50/80 dark:border-amber-500/50 dark:bg-amber-500/15',
  emerald: 'border-emerald-300 bg-emerald-50/80 dark:border-emerald-500/50 dark:bg-emerald-500/15',
  sky: 'border-sky-300 bg-sky-50/80 dark:border-sky-500/50 dark:bg-sky-500/15',
  rose: 'border-rose-300 bg-rose-50/80 dark:border-rose-500/50 dark:bg-rose-500/15',
  violet: 'border-violet-300 bg-violet-50/80 dark:border-violet-500/50 dark:bg-violet-500/15',
  teal: 'border-teal-300 bg-teal-50/80 dark:border-teal-500/50 dark:bg-teal-500/15',
  indigo: 'border-indigo-300 bg-indigo-50/80 dark:border-indigo-500/50 dark:bg-indigo-500/15',
};

const ICON_BOX_UNLOCKED: Record<EvaluatedBadge['accent'], string> = {
  amber: 'bg-amber-500 text-white dark:bg-amber-400 dark:text-slate-950',
  emerald: 'bg-emerald-600 text-white dark:bg-emerald-400 dark:text-slate-950',
  sky: 'bg-sky-600 text-white dark:bg-sky-400 dark:text-slate-950',
  rose: 'bg-rose-600 text-white dark:bg-rose-400 dark:text-slate-950',
  violet: 'bg-violet-600 text-white dark:bg-violet-400 dark:text-slate-950',
  teal: 'bg-teal-700 text-white dark:bg-teal-400 dark:text-slate-950',
  indigo: 'bg-indigo-700 text-white dark:bg-indigo-400 dark:text-slate-950',
};

export function BadgesView({ progress, initialScope = 'all', onResetProgress }: BadgesViewProps) {
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [scope, setScope] = useState<BadgesScope>(initialScope);

  const score = computeScore(progress);
  const level = getCurrentLevel(score);
  const levelPercent = getLevelProgressPercent(score);
  const allBadges = evaluateBadges(progress);
  const unlockedCount = allBadges.filter((b) => b.unlocked).length;

  const visibleBadges = allBadges.filter((b) => {
    if (scope === 'ambassadeur') return AMBASSADEUR_BADGE_IDS.has(b.id);
    if (scope === 'ecoute') return ECOUTE_BADGE_IDS.has(b.id);
    if (scope === 'physique') return PHYSIQUE_BADGE_IDS.has(b.id);
    if (scope === 'verbal') return VERBAL_BADGE_IDS.has(b.id);
    if (scope === 'moral') return MORAL_BADGE_IDS.has(b.id);
    if (scope === 'cyber') return CYBER_BADGE_IDS.has(b.id);
    if (scope === 'girafe') {
      return (
        !AMBASSADEUR_BADGE_IDS.has(b.id) &&
        !ECOUTE_BADGE_IDS.has(b.id) &&
        !PHYSIQUE_BADGE_IDS.has(b.id) &&
        !VERBAL_BADGE_IDS.has(b.id) &&
        !MORAL_BADGE_IDS.has(b.id) &&
        !CYBER_BADGE_IDS.has(b.id)
      );
    }
    return true;
  });

  return (
    <div className="space-y-8">
      {/* Level & Score Hero Card */}
      <section className="grid grid-cols-1 gap-6 rounded-2xl border border-[#E2D8C8] bg-white p-6 shadow-sm lg:grid-cols-12 lg:items-center dark:border-[#2D3947] dark:bg-[#1B232D]">
        <div className="space-y-3 lg:col-span-7">
          <p className="text-sm font-semibold text-amber-700 dark:text-amber-400">
            Ton tableau de récompenses · Niveau actuel
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500 text-white dark:bg-amber-400 dark:text-slate-950">
              <Trophy className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <h1 className="font-display text-3xl font-extrabold text-[#1F2421] dark:text-[#F5F2EB]">
                {level.title}
              </h1>
              {progress.pledgeSigned && progress.pledgeName && (
                <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                  Charte Girafe signée par {progress.pledgeName}
                </p>
              )}
              {progress.ecouteCertSigned && progress.ecouteCertName && (
                <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                  Certificat du Super-Écouteur décerné à {progress.ecouteCertName}
                </p>
              )}
              {progress.physiquePledgeSigned && progress.physiquePledgeName && (
                <p className="text-sm font-semibold text-rose-700 dark:text-rose-400">
                  Carnet Zéro Harcèlement signé par {progress.physiquePledgeName}
                </p>
              )}
              {progress.verbalMissionSigned && progress.verbalMissionName && (
                <p className="text-sm font-semibold text-violet-700 dark:text-violet-400">
                  Mission Harcèlement Verbal relevée par {progress.verbalMissionName}
                </p>
              )}
              {progress.moralAllianceSigned && progress.moralAllianceName && (
                <p className="text-sm font-semibold text-teal-700 dark:text-teal-400">
                  Alliance Harcèlement Moral rejointe par {progress.moralAllianceName}
                </p>
              )}
              {progress.cyberShieldSigned && progress.cyberShieldName && (
                <p className="text-sm font-semibold text-indigo-700 dark:text-indigo-400">
                  Bouclier du Web activé par {progress.cyberShieldName}
                </p>
              )}
            </div>
          </div>
          <p className="max-w-xl text-base leading-relaxed text-[#4C5651] dark:text-[#B4C0CC]">
            {level.encouragement}
          </p>
        </div>

        <div className="space-y-4 rounded-xl border border-[#E7DFD3] bg-[#FAF7F2] p-5 lg:col-span-5 dark:border-[#2C3747] dark:bg-[#141B23]">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-bold tracking-wide text-[#5E6963] uppercase dark:text-[#98A6B5]">Score total</p>
              <p className="mt-1 font-display text-3xl font-extrabold tabular-nums text-amber-700 dark:text-amber-400">
                {score} <span className="text-base font-bold text-[#6C7771] dark:text-[#8E9CAC]">/ {MAX_POSSIBLE_SCORE}</span>
              </p>
            </div>
            <div>
              <p className="text-xs font-bold tracking-wide text-[#5E6963] uppercase dark:text-[#98A6B5]">
                Badges gagnés
              </p>
              <p className="mt-1 font-display text-3xl font-extrabold tabular-nums text-emerald-700 dark:text-emerald-400">
                {unlockedCount} <span className="text-base font-bold text-[#6C7771] dark:text-[#8E9CAC]">/ {allBadges.length}</span>
              </p>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-bold text-[#4C5651] dark:text-[#AFC0D1]">
              <span>
                {level.nextScore !== null
                  ? `Encore ${Math.max(0, level.nextScore - score)} pts avant le niveau suivant`
                  : 'Niveau maximum atteint !'}
              </span>
              <span className="tabular-nums">{levelPercent}%</span>
            </div>
            <div
              role="progressbar"
              aria-valuenow={levelPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Progression vers le niveau suivant"
              className="mt-2 h-3 w-full overflow-hidden rounded-full bg-[#E5DDD0] dark:bg-[#283342]"
            >
              <div
                className="h-full rounded-full bg-amber-500 transition-all duration-300 dark:bg-amber-400"
                style={{ width: `${levelPercent}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filterable Badge Collection */}
      <section aria-labelledby="collection-badges-titre" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="collection-badges-titre" className="font-display text-2xl font-bold text-[#1F2421] dark:text-[#F5F2EB]">
              Collection de badges ({visibleBadges.filter((b) => b.unlocked).length}/{visibleBadges.length})
            </h2>
            <p className="text-sm text-[#545E59] dark:text-[#9CAAB9]">
              Filtre par mini-site de formation ou affiche toute ta collection.
            </p>
          </div>

          <div role="tablist" aria-label="Filtrer les badges par mini-site" className="flex flex-wrap gap-2">
            {(
              [
                { id: 'all', label: `Tous (${allBadges.length})` },
                { id: 'ambassadeur', label: 'Mini-site Ambassadeur (3)' },
                { id: 'girafe', label: 'Mini-site Girafe (9)' },
                { id: 'ecoute', label: 'Mini-site Écoute Active (3)' },
                { id: 'physique', label: 'Mini-site Zéro Harcèlement (3)' },
                { id: 'verbal', label: 'Mini-site Harcèlement Verbal (3)' },
                { id: 'moral', label: 'Mini-site Harcèlement Moral (3)' },
                { id: 'cyber', label: 'Mini-site Cyberharcèlement (3)' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={scope === opt.id}
                onClick={() => setScope(opt.id)}
                className={`h-10 rounded-xl px-3.5 text-xs font-bold transition-colors ${
                  scope === opt.id
                    ? 'bg-amber-500 text-white dark:bg-amber-400 dark:text-slate-950'
                    : 'border border-[#DDD3C3] bg-white text-[#2D3530] hover:border-amber-400 dark:border-[#324052] dark:bg-[#1B232D] dark:text-[#DCE4EE]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleBadges.map((badge) => {
            const Icon = ICON_MAP[badge.iconName];
            return (
              <article
                key={badge.id}
                className={`flex flex-col justify-between gap-4 rounded-2xl border p-5 transition-all ${
                  badge.unlocked
                    ? ACCENT_UNLOCKED[badge.accent]
                    : 'border-[#E2D8C8] bg-white opacity-90 dark:border-[#2C3747] dark:bg-[#1B232D]'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                      badge.unlocked
                        ? ICON_BOX_UNLOCKED[badge.accent]
                        : 'bg-[#EFE9DE] text-[#7D8782] dark:bg-[#25303F] dark:text-[#78889A]'
                    }`}
                  >
                    {badge.unlocked ? (
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    ) : (
                      <Lock className="h-5 w-5" aria-hidden="true" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-lg font-bold text-[#1F2421] dark:text-[#F5F2EB]">{badge.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#4C5651] dark:text-[#B4C0CC]">
                      {badge.description}
                    </p>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-[#545E59] dark:text-[#9CAAB9]">{badge.requirementText}</span>
                    <span
                      className={`tabular-nums ${
                        badge.unlocked
                          ? 'text-emerald-700 dark:text-emerald-300'
                          : 'text-[#5E6963] dark:text-[#98A6B5]'
                      }`}
                    >
                      {badge.unlocked ? 'Débloqué !' : `${badge.current}/${badge.target}`}
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        badge.unlocked ? 'bg-emerald-500 dark:bg-emerald-400' : 'bg-amber-500/75 dark:bg-amber-400/75'
                      }`}
                      style={{ width: `${badge.percent}%` }}
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Safe Inline Reset Progress Panel */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E7DFD3] bg-[#FAF7F2] p-5 dark:border-[#2C3747] dark:bg-[#151C24]">
        <div>
          <h3 className="font-display text-base font-bold text-[#1F2421] dark:text-[#F5F2EB]">
            Un autre élève veut jouer sur cet appareil ?
          </h3>
          <p className="text-sm text-[#545E59] dark:text-[#9CAAB9]">
            Tu peux remettre le score et les badges à zéro pour recommencer une nouvelle partie.
          </p>
        </div>

        {!confirmingReset ? (
          <button
            type="button"
            onClick={() => setConfirmingReset(true)}
            className="flex h-11 items-center gap-2 rounded-xl border border-[#DDD3C3] bg-white px-4 text-sm font-semibold text-[#2E3631] transition hover:border-rose-400 hover:text-rose-700 dark:border-[#324052] dark:bg-[#1B232D] dark:text-[#DCE4EE] dark:hover:border-rose-400 dark:hover:text-rose-300"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Recommencer à zéro</span>
          </button>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold text-rose-800 dark:text-rose-300">Confirmer la remise à zéro ?</span>
            <button
              type="button"
              onClick={() => {
                onResetProgress();
                setConfirmingReset(false);
              }}
              className="h-10 rounded-lg bg-rose-600 px-4 text-sm font-bold text-white hover:bg-rose-700 dark:bg-rose-500"
            >
              Oui, effacer
            </button>
            <button
              type="button"
              onClick={() => setConfirmingReset(false)}
              className="h-10 rounded-lg border border-[#DDD3C3] bg-white px-4 text-sm font-semibold text-[#2E3631] dark:border-[#324052] dark:bg-[#1B232D] dark:text-[#DCE4EE]"
            >
              Annuler
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
