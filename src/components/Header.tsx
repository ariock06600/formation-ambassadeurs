import {
  ArrowLeft,
  Shield,
  ShieldAlert,
  ShieldPlus,
  Heart,
  Headphones,
  Megaphone,
  MessageSquareOff,
  Search,
  Globe,
  Zap,
  BookOpen,
  Sparkles,
  Theater,
  Award,
  CheckSquare,
  KeyRound,
  Radar,
  LayoutGrid,
  Sun,
  Moon,
  Star,
} from 'lucide-react';

export type SpaceId = 'portal' | 'ambassadeur' | 'girafe' | 'ecoute' | 'physique' | 'verbal' | 'moral' | 'cyber';
export type PortalTab = 'accueil' | 'badges';
export type AmbassadeurTab = 'guide' | 'defis' | 'badges';
export type GirafeTab = 'guide' | 'atelier' | 'jeux-de-role' | 'badges';
export type EcouteTab = 'guide' | 'outils' | 'badges';
export type PhysiqueTab = 'guide' | 'protocole' | 'badges';
export type VerbalTab = 'guide' | 'defis' | 'badges';
export type MoralTab = 'guide' | 'pieges' | 'badges';
export type CyberTab = 'guide' | 'pouvoirs' | 'badges';

interface HeaderProps {
  space: SpaceId;
  portalTab: PortalTab;
  ambassadeurTab: AmbassadeurTab;
  girafeTab: GirafeTab;
  ecouteTab: EcouteTab;
  physiqueTab: PhysiqueTab;
  verbalTab: VerbalTab;
  moralTab: MoralTab;
  cyberTab: CyberTab;
  onBackToPortal: () => void;
  onSelectPortalTab: (tab: PortalTab) => void;
  onSelectAmbassadeurTab: (tab: AmbassadeurTab) => void;
  onSelectGirafeTab: (tab: GirafeTab) => void;
  onSelectEcouteTab: (tab: EcouteTab) => void;
  onSelectPhysiqueTab: (tab: PhysiqueTab) => void;
  onSelectVerbalTab: (tab: VerbalTab) => void;
  onSelectMoralTab: (tab: MoralTab) => void;
  onSelectCyberTab: (tab: CyberTab) => void;
  score: number;
  unlockedBadgesCount: number;
  totalBadgesCount: number;
  isDark: boolean;
  onToggleDark: () => void;
}

export function Header({
  space,
  portalTab,
  ambassadeurTab,
  girafeTab,
  ecouteTab,
  physiqueTab,
  verbalTab,
  moralTab,
  cyberTab,
  onBackToPortal,
  onSelectPortalTab,
  onSelectAmbassadeurTab,
  onSelectGirafeTab,
  onSelectEcouteTab,
  onSelectPhysiqueTab,
  onSelectVerbalTab,
  onSelectMoralTab,
  onSelectCyberTab,
  score,
  unlockedBadgesCount,
  totalBadgesCount,
  isDark,
  onToggleDark,
}: HeaderProps) {
  const isPortal = space === 'portal';
  const isAmbassadeur = space === 'ambassadeur';
  const isGirafe = space === 'girafe';
  const isEcoute = space === 'ecoute';
  const isPhysique = space === 'physique';
  const isVerbal = space === 'verbal';
  const isMoral = space === 'moral';
  const isCyber = space === 'cyber';

  const navItems = isPortal
    ? [
        { id: 'accueil', label: 'Formations', short: 'Formations', icon: LayoutGrid, active: portalTab === 'accueil', onClick: () => onSelectPortalTab('accueil') },
        { id: 'badges', label: 'Mes Badges', short: 'Badges', icon: Award, active: portalTab === 'badges', onClick: () => onSelectPortalTab('badges') },
      ]
    : isAmbassadeur
      ? [
          { id: 'guide', label: 'Guide (10 pages)', short: 'Guide', icon: BookOpen, active: ambassadeurTab === 'guide', onClick: () => onSelectAmbassadeurTab('guide') },
          { id: 'defis', label: 'Chaîne & Quiz', short: 'Défis', icon: CheckSquare, active: ambassadeurTab === 'defis', onClick: () => onSelectAmbassadeurTab('defis') },
          { id: 'badges', label: 'Badges', short: 'Badges', icon: Award, active: ambassadeurTab === 'badges', onClick: () => onSelectAmbassadeurTab('badges') },
        ]
      : isEcoute
        ? [
            { id: 'guide', label: 'Guide (10 pages)', short: 'Guide', icon: BookOpen, active: ecouteTab === 'guide', onClick: () => onSelectEcouteTab('guide') },
            { id: 'outils', label: '5 Outils & Mission', short: '5 Outils', icon: KeyRound, active: ecouteTab === 'outils', onClick: () => onSelectEcouteTab('outils') },
            { id: 'badges', label: 'Badges', short: 'Badges', icon: Award, active: ecouteTab === 'badges', onClick: () => onSelectEcouteTab('badges') },
          ]
        : isPhysique
          ? [
              { id: 'guide', label: 'Guide (10 pages)', short: 'Guide', icon: BookOpen, active: physiqueTab === 'guide', onClick: () => onSelectPhysiqueTab('guide') },
              { id: 'protocole', label: 'Radar & Protocole', short: 'Radar', icon: Radar, active: physiqueTab === 'protocole', onClick: () => onSelectPhysiqueTab('protocole') },
              { id: 'badges', label: 'Badges', short: 'Badges', icon: Award, active: physiqueTab === 'badges', onClick: () => onSelectPhysiqueTab('badges') },
            ]
          : isVerbal
            ? [
                { id: 'guide', label: 'Guide (10 pages)', short: 'Guide', icon: BookOpen, active: verbalTab === 'guide', onClick: () => onSelectVerbalTab('guide') },
                { id: 'defis', label: 'Mots & Mission', short: 'Mots', icon: MessageSquareOff, active: verbalTab === 'defis', onClick: () => onSelectVerbalTab('defis') },
                { id: 'badges', label: 'Badges', short: 'Badges', icon: Award, active: verbalTab === 'badges', onClick: () => onSelectVerbalTab('badges') },
              ]
            : isMoral
              ? [
                  { id: 'guide', label: 'Guide (10 pages)', short: 'Guide', icon: BookOpen, active: moralTab === 'guide', onClick: () => onSelectMoralTab('guide') },
                  { id: 'pieges', label: 'Pièges & Urgence', short: 'Pièges', icon: Search, active: moralTab === 'pieges', onClick: () => onSelectMoralTab('pieges') },
                  { id: 'badges', label: 'Badges', short: 'Badges', icon: Award, active: moralTab === 'badges', onClick: () => onSelectMoralTab('badges') },
                ]
              : isCyber
                ? [
                    { id: 'guide', label: 'Manuel (10 pages)', short: 'Manuel', icon: BookOpen, active: cyberTab === 'guide', onClick: () => onSelectCyberTab('guide') },
                    { id: 'pouvoirs', label: 'Pouvoirs & Radar', short: 'Pouvoirs', icon: Zap, active: cyberTab === 'pouvoirs', onClick: () => onSelectCyberTab('pouvoirs') },
                    { id: 'badges', label: 'Badges', short: 'Badges', icon: Award, active: cyberTab === 'badges', onClick: () => onSelectCyberTab('badges') },
                  ]
                : [
                    { id: 'guide', label: 'Guide (10 pages)', short: 'Guide', icon: BookOpen, active: girafeTab === 'guide', onClick: () => onSelectGirafeTab('guide') },
                    { id: 'atelier', label: 'Atelier Girafe', short: 'Atelier', icon: Sparkles, active: girafeTab === 'atelier', onClick: () => onSelectGirafeTab('atelier') },
                    { id: 'jeux-de-role', label: 'Jeux de Rôle', short: 'Théâtre', icon: Theater, active: girafeTab === 'jeux-de-role', onClick: () => onSelectGirafeTab('jeux-de-role') },
                    { id: 'badges', label: 'Badges', short: 'Badges', icon: Award, active: girafeTab === 'badges', onClick: () => onSelectGirafeTab('badges') },
                  ];

  const handleOpenBadges = () => {
    if (isPortal) onSelectPortalTab('badges');
    else if (isAmbassadeur) onSelectAmbassadeurTab('badges');
    else if (isEcoute) onSelectEcouteTab('badges');
    else if (isPhysique) onSelectPhysiqueTab('badges');
    else if (isVerbal) onSelectVerbalTab('badges');
    else if (isMoral) onSelectMoralTab('badges');
    else if (isCyber) onSelectCyberTab('badges');
    else onSelectGirafeTab('badges');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E7DFD3] bg-[#FAF7F2]/95 backdrop-blur-md transition-colors duration-200 dark:border-[#2A3544] dark:bg-[#11161C]/95">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand or Minisite Back + Identity */}
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          {!isPortal && (
            <button
              type="button"
              onClick={onBackToPortal}
              aria-label="Retour à la page des formations"
              className="flex h-10 shrink-0 items-center gap-1.5 rounded-lg border border-[#E2D8C8] bg-white px-2.5 text-xs font-bold text-[#2A322D] transition-colors hover:border-amber-400 hover:bg-amber-50 sm:px-3 sm:text-sm dark:border-[#2D3947] dark:bg-[#1B232D] dark:text-[#E2E8F0] dark:hover:border-amber-400/60"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Formations</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              if (isPortal) onSelectPortalTab('accueil');
              else if (isAmbassadeur) onSelectAmbassadeurTab('guide');
              else if (isEcoute) onSelectEcouteTab('guide');
              else if (isPhysique) onSelectPhysiqueTab('guide');
              else if (isVerbal) onSelectVerbalTab('guide');
              else if (isMoral) onSelectMoralTab('guide');
              else if (isCyber) onSelectCyberTab('guide');
              else onSelectGirafeTab('guide');
            }}
            className="flex min-w-0 items-center gap-2 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-600"
          >
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white shadow-xs sm:h-10 sm:w-10 ${
                isAmbassadeur
                  ? 'bg-sky-700 dark:bg-sky-400 dark:text-slate-950'
                  : isEcoute
                    ? 'bg-emerald-600 dark:bg-emerald-400 dark:text-slate-950'
                    : isPhysique
                      ? 'bg-rose-600 dark:bg-rose-400 dark:text-slate-950'
                      : isVerbal
                        ? 'bg-violet-600 dark:bg-violet-400 dark:text-slate-950'
                        : isMoral
                          ? 'bg-teal-700 dark:bg-teal-400 dark:text-slate-950'
                          : isCyber
                            ? 'bg-indigo-700 dark:bg-indigo-400 dark:text-slate-950'
                            : 'bg-amber-500 dark:bg-amber-400 dark:text-slate-950'
              }`}
            >
              {isGirafe ? (
                <Heart className="h-4 w-4 fill-current sm:h-5 sm:w-5" aria-hidden="true" />
              ) : isEcoute ? (
                <Headphones className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
              ) : isPhysique ? (
                <ShieldAlert className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
              ) : isVerbal ? (
                <Megaphone className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
              ) : isMoral ? (
                <ShieldPlus className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
              ) : isCyber ? (
                <Globe className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
              ) : (
                <Shield className="h-4 w-4 fill-current sm:h-5 sm:w-5" aria-hidden="true" />
              )}
            </span>
            <span className="truncate font-display text-[15px] font-bold tracking-tight text-[#1F2421] sm:text-lg dark:text-[#F5F2EB]">
              {isPortal
                ? 'Formation Ambassadeur'
                : isAmbassadeur
                  ? 'Le rôle de l’Ambassadeur'
                  : isEcoute
                    ? 'L’Écoute Active'
                    : isPhysique
                      ? 'Mission : Zéro Harcèlement'
                      : isVerbal
                        ? 'Harcèlement Verbal'
                        : isMoral
                          ? 'Harcèlement Moral'
                          : isCyber
                            ? 'Cyberharcèlement'
                            : 'Le Secret de la Girafe'}
            </span>
          </button>
        </div>

        {/* Zone 2: Space-Specific Single-Line Navigation */}
        <nav
          aria-label={isPortal ? 'Navigation du portail' : 'Navigation du mini-site'}
          className="hidden items-center gap-1 md:flex"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={item.onClick}
                aria-current={item.active ? 'page' : undefined}
                className={`flex h-11 items-center gap-2 rounded-lg px-3.5 text-sm font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
                  item.active
                    ? isAmbassadeur
                      ? 'bg-sky-100 text-sky-950 dark:bg-sky-500/20 dark:text-sky-200'
                      : isEcoute
                        ? 'bg-emerald-100 text-emerald-950 dark:bg-emerald-500/20 dark:text-emerald-200'
                        : isPhysique
                          ? 'bg-rose-100 text-rose-950 dark:bg-rose-500/20 dark:text-rose-200'
                          : isVerbal
                            ? 'bg-violet-100 text-violet-950 dark:bg-violet-500/20 dark:text-violet-200'
                            : isMoral
                              ? 'bg-teal-100 text-teal-950 dark:bg-teal-500/20 dark:text-teal-200'
                              : isCyber
                                ? 'bg-indigo-100 text-indigo-950 dark:bg-indigo-500/20 dark:text-indigo-200'
                                : 'bg-amber-100/90 text-amber-950 dark:bg-amber-500/20 dark:text-amber-200'
                    : 'text-[#4B5550] hover:bg-[#EFE9DE] hover:text-[#1F2421] dark:text-[#B4C0CC] dark:hover:bg-[#1E2733] dark:hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Score + Dark Mode Toggle */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={handleOpenBadges}
            aria-label={`Ton score : ${score} points et ${unlockedBadgesCount} badges sur ${totalBadgesCount}`}
            className="flex h-10 items-center gap-1.5 rounded-lg border border-[#E2D8C8] bg-white px-2.5 text-sm font-bold text-[#1F2421] transition-colors hover:border-amber-400 hover:bg-amber-50/70 sm:h-11 sm:gap-2 sm:px-3 dark:border-[#2D3947] dark:bg-[#1B232D] dark:text-[#F5F2EB] dark:hover:border-amber-500/60"
          >
            <Star className="h-4 w-4 fill-amber-500 text-amber-500 dark:fill-amber-400 dark:text-amber-400" aria-hidden="true" />
            <span className="tabular-nums">{score} pts</span>
            <span className="hidden text-xs font-medium text-[#636E68] sm:inline dark:text-[#98A6B5]">
              · {unlockedBadgesCount}/{totalBadgesCount}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleDark}
            aria-label={isDark ? 'Passer en mode clair' : 'Passer en mode sombre'}
            title={isDark ? 'Mode clair' : 'Mode sombre'}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2D8C8] bg-white text-[#353D38] transition-colors hover:border-amber-400 hover:bg-amber-50 sm:h-11 sm:w-11 dark:border-[#2D3947] dark:bg-[#1B232D] dark:text-amber-300 dark:hover:border-amber-500/60"
          >
            {isDark ? <Sun className="h-5 w-5" aria-hidden="true" /> : <Moon className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Sub-Navigation matching current space */}
      <nav
        aria-label="Navigation mobile"
        className={`grid border-t border-[#E7DFD3] bg-[#F5EFE6] px-2 py-1.5 md:hidden dark:border-[#263140] dark:bg-[#161D26] ${
          navItems.length === 2
            ? 'grid-cols-2'
            : navItems.length === 3
              ? 'grid-cols-3'
              : 'grid-cols-4'
        }`}
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={item.onClick}
              aria-current={item.active ? 'page' : undefined}
              className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-lg px-1 py-1.5 text-xs font-semibold transition-colors ${
                item.active
                  ? isAmbassadeur
                    ? 'bg-sky-700 text-white dark:bg-sky-400 dark:text-slate-950'
                    : isEcoute
                      ? 'bg-emerald-600 text-white dark:bg-emerald-400 dark:text-slate-950'
                      : isPhysique
                        ? 'bg-rose-600 text-white dark:bg-rose-400 dark:text-slate-950'
                        : isVerbal
                          ? 'bg-violet-600 text-white dark:bg-violet-400 dark:text-slate-950'
                          : isMoral
                            ? 'bg-teal-700 text-white dark:bg-teal-400 dark:text-slate-950'
                            : isCyber
                              ? 'bg-indigo-700 text-white dark:bg-indigo-400 dark:text-slate-950'
                              : 'bg-amber-500 text-white dark:bg-amber-400 dark:text-slate-950'
                  : 'text-[#4B5550] hover:bg-[#EAE1D3] dark:text-[#B4C0CC] dark:hover:bg-[#222C38]'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{item.short}</span>
            </button>
          );
        })}
      </nav>
    </header>
  );
}
