import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Header,
  type SpaceId,
  type PortalTab,
  type AmbassadeurTab,
  type GirafeTab,
  type EcouteTab,
  type PhysiqueTab,
  type VerbalTab,
  type MoralTab,
  type CyberTab,
} from './components/Header';
import { LandingView } from './components/LandingView';
import { AmbassadeurView } from './components/AmbassadeurView';
import { EcouteView } from './components/EcouteView';
import { PhysiqueView } from './components/PhysiqueView';
import { VerbalView } from './components/VerbalView';
import { MoralView } from './components/MoralView';
import { CyberView } from './components/CyberView';
import { GuideView } from './components/GuideView';
import { AtelierView } from './components/AtelierView';
import { RolePlayView } from './components/RolePlayView';
import { BadgesView } from './components/BadgesView';
import { IntroSplash } from './components/IntroSplash';
import { ImageLightbox, type LightboxImage } from './components/ImageLightbox';
import { RewardToast, type ToastNotice } from './components/RewardToast';
import { shouldShowIntro } from './utils/intro';
import { GUIDE_PAGES } from './data/girafeContent';
import { AMBASSADEUR_PAGES } from './data/ambassadeurContent';
import { ECOUTE_PAGES } from './data/ecouteContent';
import { PHYSIQUE_PAGES } from './data/physiqueContent';
import { VERBAL_PAGES } from './data/verbalContent';
import { MORAL_PAGES } from './data/moralContent';
import { CYBER_PAGES } from './data/cyberContent';
import {
  type ProgressState,
  createInitialProgress,
  deserializeProgress,
  recordPageRead,
  recordAmbassadeurPageRead,
  recordAmbassadeurRoleQuizSolved,
  recordEcoutePageRead,
  recordEcouteQuizSolved,
  recordEcouteCertSigned,
  recordPhysiquePageRead,
  recordPhysiqueQuizSolved,
  recordPhysiquePledgeSigned,
  recordVerbalPageRead,
  recordVerbalQuizSolved,
  recordVerbalMissionSigned,
  recordMoralPageRead,
  recordMoralQuizSolved,
  recordMoralAllianceSigned,
  recordCyberPageRead,
  recordCyberQuizSolved,
  recordCyberShieldSigned,
  recordChacalQuizSolved,
  recordIcebergMatched,
  recordSimulatorSolved,
  recordListeningSolved,
  recordPledgeSigned,
  recordRolePlayCompleted,
  computeScore,
  evaluateBadges,
  findNewlyUnlockedBadges,
} from './utils/rewards';

const STORAGE_PROGRESS_KEY = 'secret-girafe-progress-v1';
const STORAGE_THEME_KEY = 'secret-girafe-theme-v1';

interface RouteState {
  space: SpaceId;
  portalTab: PortalTab;
  ambassadeurTab: AmbassadeurTab;
  girafeTab: GirafeTab;
  ecouteTab: EcouteTab;
  physiqueTab: PhysiqueTab;
  verbalTab: VerbalTab;
  moralTab: MoralTab;
  cyberTab: CyberTab;
}

interface LightboxState {
  image: LightboxImage;
  gallery: 'girafe' | 'ambassadeur' | 'ecoute' | 'physique' | 'verbal' | 'moral' | 'cyber' | null;
  galleryIndex: number | null;
}

const DEFAULT_ROUTE: RouteState = {
  space: 'portal',
  portalTab: 'accueil',
  ambassadeurTab: 'guide',
  girafeTab: 'guide',
  ecouteTab: 'guide',
  physiqueTab: 'guide',
  verbalTab: 'guide',
  moralTab: 'guide',
  cyberTab: 'guide',
};

function parseHashRoute(hash: string): RouteState {
  const clean = hash.replace(/^#\/?/, '').toLowerCase();
  if (clean.startsWith('ambassadeur')) {
    const sub = clean.split('/')[1];
    const ambassadeurTab: AmbassadeurTab =
      sub === 'defis' ? 'defis' : sub === 'badges' ? 'badges' : 'guide';
    return { ...DEFAULT_ROUTE, space: 'ambassadeur', ambassadeurTab };
  }
  if (clean.startsWith('ecoute')) {
    const sub = clean.split('/')[1];
    const ecouteTab: EcouteTab =
      sub === 'outils' ? 'outils' : sub === 'badges' ? 'badges' : 'guide';
    return { ...DEFAULT_ROUTE, space: 'ecoute', ecouteTab };
  }
  if (clean.startsWith('physique')) {
    const sub = clean.split('/')[1];
    const physiqueTab: PhysiqueTab =
      sub === 'protocole' ? 'protocole' : sub === 'badges' ? 'badges' : 'guide';
    return { ...DEFAULT_ROUTE, space: 'physique', physiqueTab };
  }
  if (clean.startsWith('verbal')) {
    const sub = clean.split('/')[1];
    const verbalTab: VerbalTab =
      sub === 'defis' ? 'defis' : sub === 'badges' ? 'badges' : 'guide';
    return { ...DEFAULT_ROUTE, space: 'verbal', verbalTab };
  }
  if (clean.startsWith('moral')) {
    const sub = clean.split('/')[1];
    const moralTab: MoralTab =
      sub === 'pieges' ? 'pieges' : sub === 'badges' ? 'badges' : 'guide';
    return { ...DEFAULT_ROUTE, space: 'moral', moralTab };
  }
  if (clean.startsWith('cyber')) {
    const sub = clean.split('/')[1];
    const cyberTab: CyberTab =
      sub === 'pouvoirs' ? 'pouvoirs' : sub === 'badges' ? 'badges' : 'guide';
    return { ...DEFAULT_ROUTE, space: 'cyber', cyberTab };
  }
  if (clean.startsWith('girafe')) {
    const sub = clean.split('/')[1];
    const girafeTab: GirafeTab =
      sub === 'atelier'
        ? 'atelier'
        : sub === 'jeux-de-role'
          ? 'jeux-de-role'
          : sub === 'badges'
            ? 'badges'
            : 'guide';
    return { ...DEFAULT_ROUTE, space: 'girafe', girafeTab };
  }
  if (clean === 'badges') {
    return { ...DEFAULT_ROUTE, space: 'portal', portalTab: 'badges' };
  }
  return { ...DEFAULT_ROUTE };
}

function toHashRoute(route: RouteState): string {
  if (route.space === 'ambassadeur') {
    return route.ambassadeurTab === 'guide' ? '#/ambassadeur' : `#/ambassadeur/${route.ambassadeurTab}`;
  }
  if (route.space === 'ecoute') {
    return route.ecouteTab === 'guide' ? '#/ecoute' : `#/ecoute/${route.ecouteTab}`;
  }
  if (route.space === 'physique') {
    return route.physiqueTab === 'guide' ? '#/physique' : `#/physique/${route.physiqueTab}`;
  }
  if (route.space === 'verbal') {
    return route.verbalTab === 'guide' ? '#/verbal' : `#/verbal/${route.verbalTab}`;
  }
  if (route.space === 'moral') {
    return route.moralTab === 'guide' ? '#/moral' : `#/moral/${route.moralTab}`;
  }
  if (route.space === 'cyber') {
    return route.cyberTab === 'guide' ? '#/cyber' : `#/cyber/${route.cyberTab}`;
  }
  if (route.space === 'girafe') {
    return route.girafeTab === 'guide' ? '#/girafe' : `#/girafe/${route.girafeTab}`;
  }
  return route.portalTab === 'badges' ? '#/badges' : '#/';
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(() => parseHashRoute(window.location.hash));

  const [showIntro, setShowIntro] = useState<boolean>(() =>
    shouldShowIntro({
      hash: window.location.hash,
      search: window.location.search,
      alreadySeen: false,
    })
  );

  const handleDismissIntro = useCallback(() => {
    setShowIntro(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    setShowIntro(true);
  }, []);

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_THEME_KEY);
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
      return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
    } catch {
      return false;
    }
  });

  const [progress, setProgress] = useState<ProgressState>(() => {
    try {
      return deserializeProgress(window.localStorage.getItem(STORAGE_PROGRESS_KEY));
    } catch {
      return createInitialProgress();
    }
  });

  const [lightboxState, setLightboxState] = useState<LightboxState | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((nextRoute: RouteState) => {
    setRoute(nextRoute);
    const nextHash = toHashRoute(nextRoute);
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.classList.add('dark');
    else root.classList.remove('dark');
    try {
      window.localStorage.setItem(STORAGE_THEME_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage errors
    }
  }, [progress]);

  const showNotice = useCallback((title: string, subtitle: string, kind: 'points' | 'badge') => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), title, subtitle, kind });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 4200);
  }, []);

  const applyUpdate = useCallback(
    (
      updater: (prev: ProgressState) => { next: ProgressState; addedPoints: number },
      successMessage: string
    ) => {
      setProgress((prev) => {
        const { next, addedPoints } = updater(prev);
        const newBadges = findNewlyUnlockedBadges(prev, next);
        if (newBadges.length > 0) {
          showNotice(
            `Nouveau badge : ${newBadges[0].title} !`,
            addedPoints > 0 ? `+${addedPoints} pts · ${newBadges[0].description}` : newBadges[0].description,
            'badge'
          );
        } else if (addedPoints > 0) {
          showNotice(`+${addedPoints} points !`, successMessage, 'points');
        }
        return next;
      });
    },
    [showNotice]
  );

  const score = computeScore(progress);
  const evaluatedBadges = evaluateBadges(progress);
  const unlockedBadgesCount = evaluatedBadges.filter((b) => b.unlocked).length;

  const handleOpenLightbox = (
    image: LightboxImage,
    gallery: 'girafe' | 'ambassadeur' | 'ecoute' | 'physique' | 'verbal' | 'moral' | 'cyber' | null = null,
    galleryIndex: number | null = null
  ) => {
    setLightboxState({ image, gallery, galleryIndex });
  };

  const handleLightboxNav = (direction: -1 | 1) => {
    if (!lightboxState || lightboxState.gallery === null || lightboxState.galleryIndex === null) return;
    const pages =
      lightboxState.gallery === 'ambassadeur'
        ? AMBASSADEUR_PAGES
        : lightboxState.gallery === 'ecoute'
          ? ECOUTE_PAGES
          : lightboxState.gallery === 'physique'
            ? PHYSIQUE_PAGES
            : lightboxState.gallery === 'verbal'
              ? VERBAL_PAGES
              : lightboxState.gallery === 'moral'
                ? MORAL_PAGES
                : lightboxState.gallery === 'cyber'
                  ? CYBER_PAGES
                  : GUIDE_PAGES;
    const prefix =
      lightboxState.gallery === 'ambassadeur'
        ? 'Guide Ambassadeur · '
        : lightboxState.gallery === 'ecoute'
          ? 'L’Écoute Active · '
          : lightboxState.gallery === 'physique'
            ? 'Mission : Zéro Harcèlement · '
            : lightboxState.gallery === 'verbal'
              ? 'Harcèlement Verbal · '
              : lightboxState.gallery === 'moral'
                ? 'Harcèlement Moral · '
                : lightboxState.gallery === 'cyber'
                  ? 'Cyberharcèlement · '
                  : '';
    const nextIdx = (lightboxState.galleryIndex + direction + pages.length) % pages.length;
    const nextPage = pages[nextIdx];
    setLightboxState({
      gallery: lightboxState.gallery,
      galleryIndex: nextIdx,
      image: {
        src: nextPage.imageSrc,
        alt: nextPage.imageAlt,
        caption: `${prefix}Page ${nextPage.pageNumber} — ${nextPage.title}`,
      },
    });
  };

  const viewKey = `${route.space}-${
    route.space === 'portal'
      ? route.portalTab
      : route.space === 'ambassadeur'
        ? route.ambassadeurTab
        : route.space === 'ecoute'
          ? route.ecouteTab
          : route.space === 'physique'
            ? route.physiqueTab
            : route.space === 'verbal'
              ? route.verbalTab
              : route.space === 'moral'
                ? route.moralTab
                : route.space === 'cyber'
                  ? route.cyberTab
                  : route.girafeTab
  }`;

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF7F2] text-[#1F2421] transition-colors duration-200 dark:bg-[#11161C] dark:text-[#F5F2EB]">
      <AnimatePresence>
        {showIntro && <IntroSplash key="groupe-bouclier-intro" onComplete={handleDismissIntro} />}
      </AnimatePresence>

      <Header
        space={route.space}
        portalTab={route.portalTab}
        ambassadeurTab={route.ambassadeurTab}
        girafeTab={route.girafeTab}
        ecouteTab={route.ecouteTab}
        physiqueTab={route.physiqueTab}
        verbalTab={route.verbalTab}
        moralTab={route.moralTab}
        cyberTab={route.cyberTab}
        onBackToPortal={() => navigate({ ...route, space: 'portal', portalTab: 'accueil' })}
        onSelectPortalTab={(portalTab) => navigate({ ...route, space: 'portal', portalTab })}
        onSelectAmbassadeurTab={(ambassadeurTab) => navigate({ ...route, space: 'ambassadeur', ambassadeurTab })}
        onSelectGirafeTab={(girafeTab) => navigate({ ...route, space: 'girafe', girafeTab })}
        onSelectEcouteTab={(ecouteTab) => navigate({ ...route, space: 'ecoute', ecouteTab })}
        onSelectPhysiqueTab={(physiqueTab) => navigate({ ...route, space: 'physique', physiqueTab })}
        onSelectVerbalTab={(verbalTab) => navigate({ ...route, space: 'verbal', verbalTab })}
        onSelectMoralTab={(moralTab) => navigate({ ...route, space: 'moral', moralTab })}
        onSelectCyberTab={(cyberTab) => navigate({ ...route, space: 'cyber', cyberTab })}
        score={score}
        unlockedBadgesCount={unlockedBadgesCount}
        totalBadgesCount={evaluatedBadges.length}
        isDark={isDark}
        onToggleDark={() => setIsDark((prev) => !prev)}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={viewKey}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            {/* PORTAL LANDING PAGE */}
            {route.space === 'portal' && route.portalTab === 'accueil' && (
              <LandingView
                progress={progress}
                onOpenMinisite={(minisite) =>
                  navigate(
                    minisite === 'ambassadeur'
                      ? { ...route, space: 'ambassadeur', ambassadeurTab: 'guide' }
                      : minisite === 'ecoute'
                        ? { ...route, space: 'ecoute', ecouteTab: 'guide' }
                        : minisite === 'physique'
                          ? { ...route, space: 'physique', physiqueTab: 'guide' }
                          : minisite === 'verbal'
                            ? { ...route, space: 'verbal', verbalTab: 'guide' }
                            : minisite === 'moral'
                              ? { ...route, space: 'moral', moralTab: 'guide' }
                              : minisite === 'cyber'
                                ? { ...route, space: 'cyber', cyberTab: 'guide' }
                                : { ...route, space: 'girafe', girafeTab: 'guide' }
                  )
                }
                onOpenBadges={() => navigate({ ...route, space: 'portal', portalTab: 'badges' })}
                onReplayIntro={handleReplayIntro}
              />
            )}

            {route.space === 'portal' && route.portalTab === 'badges' && (
              <BadgesView
                key="badges-all"
                progress={progress}
                initialScope="all"
                onResetProgress={() => {
                  setProgress(createInitialProgress());
                  showNotice('Compteur remis à zéro', 'Bonne nouvelle formation d’Ambassadeur !', 'points');
                }}
              />
            )}

            {/* MINISITE 1 — LE RÔLE DE L'AMBASSADEUR (PDF 1) */}
            {route.space === 'ambassadeur' && (route.ambassadeurTab === 'guide' || route.ambassadeurTab === 'defis') && (
              <AmbassadeurView
                activeSubTab={route.ambassadeurTab}
                pagesRead={progress.ambassadeurPagesRead}
                roleQuizSolved={progress.ambassadeurRoleQuizSolved}
                onValidatePage={(pageNumber) =>
                  applyUpdate(
                    (prev) => recordAmbassadeurPageRead(prev, pageNumber),
                    `Page ${pageNumber} du Guide de l’Ambassadeur validée !`
                  )
                }
                onSolveRoleTruth={(itemId) =>
                  applyUpdate(
                    (prev) => recordAmbassadeurRoleQuizSolved(prev, itemId),
                    'Bravo ! Tu connais parfaitement le vrai rôle de l’Ambassadeur.'
                  )
                }
                onOpenLightbox={(image, pageIndex) =>
                  handleOpenLightbox(
                    image,
                    typeof pageIndex === 'number' ? 'ambassadeur' : null,
                    typeof pageIndex === 'number' ? pageIndex : null
                  )
                }
                onSwitchSubTab={(sub) => navigate({ ...route, space: 'ambassadeur', ambassadeurTab: sub })}
                onBackToPortal={() => navigate({ ...route, space: 'portal', portalTab: 'accueil' })}
              />
            )}

            {route.space === 'ambassadeur' && route.ambassadeurTab === 'badges' && (
              <BadgesView
                key="badges-ambassadeur"
                progress={progress}
                initialScope="ambassadeur"
                onResetProgress={() => {
                  setProgress(createInitialProgress());
                  showNotice('Compteur remis à zéro', 'Bonne nouvelle formation d’Ambassadeur !', 'points');
                }}
              />
            )}

            {/* MINISITE 2 — LE SECRET DE LA GIRAFE (PDF 2) */}
            {route.space === 'girafe' && route.girafeTab === 'guide' && (
              <GuideView
                pagesRead={progress.pagesRead}
                onValidatePage={(pageNumber) =>
                  applyUpdate((prev) => recordPageRead(prev, pageNumber), `Page ${pageNumber} du livret Girafe maîtrisée !`)
                }
                onOpenLightbox={(image, pageIndex) => handleOpenLightbox(image, 'girafe', pageIndex)}
                onGoToAtelier={() => navigate({ ...route, space: 'girafe', girafeTab: 'atelier' })}
                onGoToRolePlay={() => navigate({ ...route, space: 'girafe', girafeTab: 'jeux-de-role' })}
              />
            )}

            {route.space === 'girafe' && route.girafeTab === 'atelier' && (
              <AtelierView
                progress={progress}
                onSolveChacal={(id) =>
                  applyUpdate((prev) => recordChacalQuizSolved(prev, id), 'Tu as reconnu le bon animal totem !')
                }
                onMatchIceberg={(emotionId) =>
                  applyUpdate((prev) => recordIcebergMatched(prev, emotionId), 'Trésor caché découvert sous l’iceberg !')
                }
                onSolveSimulator={(situationId) =>
                  applyUpdate(
                    (prev) => recordSimulatorSolved(prev, situationId),
                    'Formule magique Girafe en 4 étapes réussie !'
                  )
                }
                onSolveListening={(challengeId) =>
                  applyUpdate(
                    (prev) => recordListeningSolved(prev, challengeId),
                    'Super écoute avec tes oreilles de Girafe !'
                  )
                }
                onSignPledge={(name) =>
                  applyUpdate((prev) => recordPledgeSigned(prev, name), 'Tes 3 engagements Girafe sont signés !')
                }
                onOpenLightbox={(image) => handleOpenLightbox(image)}
              />
            )}

            {route.space === 'girafe' && route.girafeTab === 'jeux-de-role' && (
              <RolePlayView
                completedScenarioIds={progress.rolePlaysCompleted}
                onCompleteScenario={(scenarioId) =>
                  applyUpdate(
                    (prev) => recordRolePlayCompleted(prev, scenarioId),
                    'Bravo à tout le groupe pour ce jeu de rôle !'
                  )
                }
                onOpenLightbox={(image) => handleOpenLightbox(image)}
              />
            )}

            {route.space === 'girafe' && route.girafeTab === 'badges' && (
              <BadgesView
                key="badges-girafe"
                progress={progress}
                initialScope="girafe"
                onResetProgress={() => {
                  setProgress(createInitialProgress());
                  showNotice('Compteur remis à zéro', 'Bonne nouvelle formation d’Ambassadeur !', 'points');
                }}
              />
            )}

            {/* MINISITE 3 — L'ÉCOUTE ACTIVE (PDF 3) */}
            {route.space === 'ecoute' && (route.ecouteTab === 'guide' || route.ecouteTab === 'outils') && (
              <EcouteView
                activeSubTab={route.ecouteTab}
                pagesRead={progress.ecoutePagesRead}
                quizSolved={progress.ecouteQuizSolved}
                certSigned={progress.ecouteCertSigned}
                certName={progress.ecouteCertName}
                onValidatePage={(pageNumber) =>
                  applyUpdate(
                    (prev) => recordEcoutePageRead(prev, pageNumber),
                    `Page ${pageNumber} de L’Écoute Active validée !`
                  )
                }
                onSolveQuiz={(itemId) =>
                  applyUpdate(
                    (prev) => recordEcouteQuizSolved(prev, itemId),
                    'Super ! Tu maîtrises les outils du Super-Écouteur !'
                  )
                }
                onSignCert={(studentName) =>
                  applyUpdate(
                    (prev) => recordEcouteCertSigned(prev, studentName),
                    'Bravo ! Ton Certificat du Super-Écouteur est validé !'
                  )
                }
                onOpenLightbox={(image, pageIndex) =>
                  handleOpenLightbox(
                    image,
                    typeof pageIndex === 'number' ? 'ecoute' : null,
                    typeof pageIndex === 'number' ? pageIndex : null
                  )
                }
                onSwitchSubTab={(sub) => navigate({ ...route, space: 'ecoute', ecouteTab: sub })}
                onBackToPortal={() => navigate({ ...route, space: 'portal', portalTab: 'accueil' })}
              />
            )}

            {route.space === 'ecoute' && route.ecouteTab === 'badges' && (
              <BadgesView
                key="badges-ecoute"
                progress={progress}
                initialScope="ecoute"
                onResetProgress={() => {
                  setProgress(createInitialProgress());
                  showNotice('Compteur remis à zéro', 'Bonne nouvelle formation d’Ambassadeur !', 'points');
                }}
              />
            )}

            {/* MINISITE 4 — MISSION : ZÉRO HARCÈLEMENT PHYSIQUE (PDF 4) */}
            {route.space === 'physique' && (route.physiqueTab === 'guide' || route.physiqueTab === 'protocole') && (
              <PhysiqueView
                activeSubTab={route.physiqueTab}
                pagesRead={progress.physiquePagesRead}
                quizSolved={progress.physiqueQuizSolved}
                pledgeSigned={progress.physiquePledgeSigned}
                pledgeName={progress.physiquePledgeName}
                onValidatePage={(pageNumber) =>
                  applyUpdate(
                    (prev) => recordPhysiquePageRead(prev, pageNumber),
                    `Page ${pageNumber} du Carnet Zéro Harcèlement validée !`
                  )
                }
                onSolveQuiz={(itemId) =>
                  applyUpdate(
                    (prev) => recordPhysiqueQuizSolved(prev, itemId),
                    'Bravo ! Tu as le bon réflexe d’Allié Protecteur !'
                  )
                }
                onSignPledge={(studentName) =>
                  applyUpdate(
                    (prev) => recordPhysiquePledgeSigned(prev, studentName),
                    'Mission Acceptée ! Ton Carnet de Bord est signé !'
                  )
                }
                onOpenLightbox={(image, pageIndex) =>
                  handleOpenLightbox(
                    image,
                    typeof pageIndex === 'number' ? 'physique' : null,
                    typeof pageIndex === 'number' ? pageIndex : null
                  )
                }
                onSwitchSubTab={(sub) => navigate({ ...route, space: 'physique', physiqueTab: sub })}
                onBackToPortal={() => navigate({ ...route, space: 'portal', portalTab: 'accueil' })}
              />
            )}

            {route.space === 'physique' && route.physiqueTab === 'badges' && (
              <BadgesView
                key="badges-physique"
                progress={progress}
                initialScope="physique"
                onResetProgress={() => {
                  setProgress(createInitialProgress());
                  showNotice('Compteur remis à zéro', 'Bonne nouvelle formation d’Ambassadeur !', 'points');
                }}
              />
            )}

            {/* MINISITE 5 — HARCÈLEMENT VERBAL (PDF 5) */}
            {route.space === 'verbal' && (route.verbalTab === 'guide' || route.verbalTab === 'defis') && (
              <VerbalView
                activeSubTab={route.verbalTab}
                pagesRead={progress.verbalPagesRead}
                quizSolved={progress.verbalQuizSolved}
                missionSigned={progress.verbalMissionSigned}
                missionName={progress.verbalMissionName}
                onValidatePage={(pageNumber) =>
                  applyUpdate(
                    (prev) => recordVerbalPageRead(prev, pageNumber),
                    `Page ${pageNumber} du Guide Harcèlement Verbal validée !`
                  )
                }
                onSolveQuiz={(itemId) =>
                  applyUpdate(
                    (prev) => recordVerbalQuizSolved(prev, itemId),
                    'Bravo ! Tu sais repérer les mots blessants et briser le silence !'
                  )
                }
                onSignMission={(studentName) =>
                  applyUpdate(
                    (prev) => recordVerbalMissionSigned(prev, studentName),
                    'Mission relevée ! Tu fais partie de l’Équipe Anti-Harcèlement !'
                  )
                }
                onOpenLightbox={(image, pageIndex) =>
                  handleOpenLightbox(
                    image,
                    typeof pageIndex === 'number' ? 'verbal' : null,
                    typeof pageIndex === 'number' ? pageIndex : null
                  )
                }
                onSwitchSubTab={(sub) => navigate({ ...route, space: 'verbal', verbalTab: sub })}
                onBackToPortal={() => navigate({ ...route, space: 'portal', portalTab: 'accueil' })}
              />
            )}

            {route.space === 'verbal' && route.verbalTab === 'badges' && (
              <BadgesView
                key="badges-verbal"
                progress={progress}
                initialScope="verbal"
                onResetProgress={() => {
                  setProgress(createInitialProgress());
                  showNotice('Compteur remis à zéro', 'Bonne nouvelle formation d’Ambassadeur !', 'points');
                }}
              />
            )}

            {/* MINISITE 6 — HARCÈLEMENT MORAL (PDF 6) */}
            {route.space === 'moral' && (route.moralTab === 'guide' || route.moralTab === 'pieges') && (
              <MoralView
                activeSubTab={route.moralTab}
                pagesRead={progress.moralPagesRead}
                quizSolved={progress.moralQuizSolved}
                allianceSigned={progress.moralAllianceSigned}
                allianceName={progress.moralAllianceName}
                onValidatePage={(pageNumber) =>
                  applyUpdate(
                    (prev) => recordMoralPageRead(prev, pageNumber),
                    `Page ${pageNumber} du Guide Harcèlement Moral validée !`
                  )
                }
                onSolveQuiz={(itemId) =>
                  applyUpdate(
                    (prev) => recordMoralQuizSolved(prev, itemId),
                    'Bravo ! Tu sais repérer les pièges et appliquer le Code d’Urgence !'
                  )
                }
                onSignAlliance={(studentName) =>
                  applyUpdate(
                    (prev) => recordMoralAllianceSigned(prev, studentName),
                    'Bienvenue dans l’Alliance ! L’empathie est notre plus grande force !'
                  )
                }
                onOpenLightbox={(image, pageIndex) =>
                  handleOpenLightbox(
                    image,
                    typeof pageIndex === 'number' ? 'moral' : null,
                    typeof pageIndex === 'number' ? pageIndex : null
                  )
                }
                onSwitchSubTab={(sub) => navigate({ ...route, space: 'moral', moralTab: sub })}
                onBackToPortal={() => navigate({ ...route, space: 'portal', portalTab: 'accueil' })}
              />
            )}

            {route.space === 'moral' && route.moralTab === 'badges' && (
              <BadgesView
                key="badges-moral"
                progress={progress}
                initialScope="moral"
                onResetProgress={() => {
                  setProgress(createInitialProgress());
                  showNotice('Compteur remis à zéro', 'Bonne nouvelle formation d’Ambassadeur !', 'points');
                }}
              />
            )}

            {/* MINISITE 7 — CYBERHARCÈLEMENT (PDF 7) */}
            {route.space === 'cyber' && (route.cyberTab === 'guide' || route.cyberTab === 'pouvoirs') && (
              <CyberView
                activeSubTab={route.cyberTab}
                pagesRead={progress.cyberPagesRead}
                quizSolved={progress.cyberQuizSolved}
                shieldSigned={progress.cyberShieldSigned}
                shieldName={progress.cyberShieldName}
                onValidatePage={(pageNumber) =>
                  applyUpdate(
                    (prev) => recordCyberPageRead(prev, pageNumber),
                    `Page ${pageNumber} du Manuel Cyberharcèlement validée !`
                  )
                }
                onSolveQuiz={(itemId) =>
                  applyUpdate(
                    (prev) => recordCyberQuizSolved(prev, itemId),
                    'Bravo ! Tu maîtrises ton Radar et tes Super-Pouvoirs du Web !'
                  )
                }
                onSignShield={(studentName) =>
                  applyUpdate(
                    (prev) => recordCyberShieldSigned(prev, studentName),
                    'Bouclier activé ! Ensemble, le cyberharcèlement s’arrête ici !'
                  )
                }
                onOpenLightbox={(image, pageIndex) =>
                  handleOpenLightbox(
                    image,
                    typeof pageIndex === 'number' ? 'cyber' : null,
                    typeof pageIndex === 'number' ? pageIndex : null
                  )
                }
                onSwitchSubTab={(sub) => navigate({ ...route, space: 'cyber', cyberTab: sub })}
                onBackToPortal={() => navigate({ ...route, space: 'portal', portalTab: 'accueil' })}
              />
            )}

            {route.space === 'cyber' && route.cyberTab === 'badges' && (
              <BadgesView
                key="badges-cyber"
                progress={progress}
                initialScope="cyber"
                onResetProgress={() => {
                  setProgress(createInitialProgress());
                  showNotice('Compteur remis à zéro', 'Bonne nouvelle formation d’Ambassadeur !', 'points');
                }}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="mt-10 border-t border-[#E7DFD3] bg-[#F5EFE6] py-6 text-sm text-[#4C5651] dark:border-[#263140] dark:bg-[#151C24] dark:text-[#9CAAB9]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p className="font-semibold text-[#2A322D] dark:text-[#DCE4EE]">
            {route.space === 'ambassadeur'
              ? 'Mini-site : Le rôle de l’Ambassadeur · Guide officiel Groupe Bouclier (CM1–CM2)'
              : route.space === 'girafe'
                ? 'Mini-site : Le Secret de la Girafe · Communiquer sans crier (CM1–CM2)'
                : route.space === 'ecoute'
                  ? 'Mini-site : L’Écoute Active · Ton Super-Pouvoir Secret (CM1–CM2)'
                  : route.space === 'physique'
                    ? 'Mini-site : Mission Zéro Harcèlement · Stopper le harcèlement physique (CM1–CM2)'
                    : route.space === 'verbal'
                      ? 'Mini-site : Harcèlement Verbal · Vaincre les mots blessants (CM1–CM2)'
                      : route.space === 'moral'
                        ? 'Mini-site : Harcèlement Moral · Protéger, soutenir et agir (CM1–CM2)'
                        : route.space === 'cyber'
                          ? 'Mini-site : Cyberharcèlement · Super-Ambassadeurs du Web (CM1–CM2)'
                          : 'Formation des Élèves Ambassadeurs contre le Harcèlement · Portail CM1–CM2'}
          </p>
          <p className="text-xs font-medium">
            Face au harcèlement ou à la violence : préviens un adulte de confiance ou appelle le{' '}
            <strong className="font-bold text-rose-700 dark:text-rose-400">3018</strong> (gratuit et anonyme).
          </p>
        </div>
      </footer>

      <ImageLightbox
        image={lightboxState?.image ?? null}
        onClose={() => setLightboxState(null)}
        onPrev={lightboxState && lightboxState.gallery !== null ? () => handleLightboxNav(-1) : undefined}
        onNext={lightboxState && lightboxState.gallery !== null ? () => handleLightboxNav(1) : undefined}
      />

      <RewardToast notice={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
```[cite: 13]

3. Clique sur **Commit changes...**, puis sur **Commit changes**[cite: 13].

### Vérifier que ça fonctionne
* Attends que le workflow GitHub Actions passe au **vert** dans l'onglet **Actions**[cite: 13].
* Reviens sur `[https://ariock06600.github.io/formation-ambassadeurs/](https://ariock06600.github.io/formation-ambassadeurs/)`, fais `Ctrl + F5` (ou ferme et rouvre la page) : l'animation d'intro s'affichera à chaque visite[cite: 13].

Si `shouldShowIntro` dans `src/utils/intro.ts` bloque encore l'intro dans certains cas, dis-le-moi et on regardera ce fichier ensemble[cite: 13] !
