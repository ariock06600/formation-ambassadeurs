export interface ProgressState {
  pagesRead: number[];
  ambassadeurPagesRead: number[];
  ambassadeurRoleQuizSolved: string[];
  ecoutePagesRead: number[];
  ecouteQuizSolved: string[];
  ecouteCertSigned: boolean;
  ecouteCertName: string;
  physiquePagesRead: number[];
  physiqueQuizSolved: string[];
  physiquePledgeSigned: boolean;
  physiquePledgeName: string;
  verbalPagesRead: number[];
  verbalQuizSolved: string[];
  verbalMissionSigned: boolean;
  verbalMissionName: string;
  moralPagesRead: number[];
  moralQuizSolved: string[];
  moralAllianceSigned: boolean;
  moralAllianceName: string;
  cyberPagesRead: number[];
  cyberQuizSolved: string[];
  cyberShieldSigned: boolean;
  cyberShieldName: string;
  chacalQuizSolved: string[];
  icebergMatched: string[];
  simulatorSolved: string[];
  listeningSolved: string[];
  pledgeSigned: boolean;
  pledgeName: string;
  rolePlaysCompleted: string[];
}

export interface GirafeLevel {
  id: string;
  title: string;
  minScore: number;
  nextScore: number | null;
  encouragement: string;
}

export interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
  iconName:
    | 'BookOpen'
    | 'Library'
    | 'Scale'
    | 'Compass'
    | 'Sparkles'
    | 'Ear'
    | 'HeartHandshake'
    | 'Theater'
    | 'ShieldCheck'
    | 'Users'
    | 'Award'
    | 'Shield'
    | 'Headphones'
    | 'KeyRound'
    | 'Medal'
    | 'Radar'
    | 'ShieldAlert'
    | 'FileCheck2'
    | 'MessageSquareOff'
    | 'Megaphone'
    | 'Handshake'
    | 'Search'
    | 'ShieldPlus'
    | 'Heart'
    | 'Globe'
    | 'Zap'
    | 'Laptop';
  accent: 'amber' | 'emerald' | 'sky' | 'rose' | 'violet' | 'teal' | 'indigo';
  requirementText: string;
  check: (state: ProgressState) => { unlocked: boolean; current: number; target: number };
}

export interface EvaluatedBadge {
  id: string;
  title: string;
  description: string;
  iconName: BadgeDefinition['iconName'];
  accent: BadgeDefinition['accent'];
  requirementText: string;
  unlocked: boolean;
  current: number;
  target: number;
  percent: number;
}

export const POINTS = {
  PAGE_READ: 15,
  AMBASSADEUR_PAGE_READ: 15,
  AMBASSADEUR_ROLE_QUIZ: 15,
  ECOUTE_PAGE_READ: 15,
  ECOUTE_QUIZ: 15,
  ECOUTE_CERT_SIGNED: 30,
  PHYSIQUE_PAGE_READ: 15,
  PHYSIQUE_QUIZ: 15,
  PHYSIQUE_PLEDGE_SIGNED: 30,
  VERBAL_PAGE_READ: 15,
  VERBAL_QUIZ: 15,
  VERBAL_MISSION_SIGNED: 30,
  MORAL_PAGE_READ: 15,
  MORAL_QUIZ: 15,
  MORAL_ALLIANCE_SIGNED: 30,
  CYBER_PAGE_READ: 15,
  CYBER_QUIZ: 15,
  CYBER_SHIELD_SIGNED: 30,
  CHACAL_QUIZ: 10,
  ICEBERG_MATCH: 15,
  SIMULATOR_SITUATION: 25,
  LISTENING_CHALLENGE: 20,
  PLEDGE_SIGNED: 30,
  ROLE_PLAY_SCENARIO: 40,
} as const;

export const MAX_POSSIBLE_SCORE =
  10 * POINTS.PAGE_READ +
  10 * POINTS.AMBASSADEUR_PAGE_READ +
  6 * POINTS.AMBASSADEUR_ROLE_QUIZ +
  10 * POINTS.ECOUTE_PAGE_READ +
  8 * POINTS.ECOUTE_QUIZ +
  POINTS.ECOUTE_CERT_SIGNED +
  10 * POINTS.PHYSIQUE_PAGE_READ +
  8 * POINTS.PHYSIQUE_QUIZ +
  POINTS.PHYSIQUE_PLEDGE_SIGNED +
  10 * POINTS.VERBAL_PAGE_READ +
  8 * POINTS.VERBAL_QUIZ +
  POINTS.VERBAL_MISSION_SIGNED +
  10 * POINTS.MORAL_PAGE_READ +
  8 * POINTS.MORAL_QUIZ +
  POINTS.MORAL_ALLIANCE_SIGNED +
  10 * POINTS.CYBER_PAGE_READ +
  8 * POINTS.CYBER_QUIZ +
  POINTS.CYBER_SHIELD_SIGNED +
  6 * POINTS.CHACAL_QUIZ +
  4 * POINTS.ICEBERG_MATCH +
  3 * POINTS.SIMULATOR_SITUATION +
  3 * POINTS.LISTENING_CHALLENGE +
  POINTS.PLEDGE_SIGNED +
  4 * POINTS.ROLE_PLAY_SCENARIO;

export const GIRAFE_LEVELS: GirafeLevel[] = [
  {
    id: 'graine',
    title: 'Graine d’Ambassadeur',
    minScore: 0,
    nextScore: 200,
    encouragement: 'Bienvenue dans la formation ! Explore les mini-sites pour découvrir tes super-pouvoirs.',
  },
  {
    id: 'apprenti',
    title: 'Apprenti Girafe',
    minScore: 200,
    nextScore: 600,
    encouragement: 'Bravo ! Tu connais déjà les bases du respect, de l’écoute et des émotions.',
  },
  {
    id: 'detective',
    title: 'Vigie du Cœur',
    minScore: 600,
    nextScore: 1150,
    encouragement: 'Super travail ! Tu sais écouter sans juger et transformer les mots qui piquent.',
  },
  {
    id: 'champion',
    title: 'Allié de la Cour',
    minScore: 1150,
    nextScore: 1700,
    encouragement: 'Impressionnant ! Tu aides tes camarades à se sentir en sécurité et tu sais alerter.',
  },
  {
    id: 'ambassadeur',
    title: 'Ambassadeur Bouclier',
    minScore: 1700,
    nextScore: null,
    encouragement: 'Félicitations ! Tu maîtrises toute la formation Ambassadeur contre le harcèlement !',
  },
];

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  {
    id: 'pont-confiance',
    title: 'Pont de Confiance',
    description: 'Tu as validé tes 3 premières pages du Guide de l’Ambassadeur.',
    iconName: 'Users',
    accent: 'sky',
    requirementText: 'Valider 3 pages du guide Ambassadeur',
    check: (s) => ({
      unlocked: s.ambassadeurPagesRead.length >= 3,
      current: Math.min(s.ambassadeurPagesRead.length, 3),
      target: 3,
    }),
  },
  {
    id: 'ambassadeur-certifie',
    title: 'Ambassadeur Certifié',
    description: 'Tu as terminé les 10 pages officielles de la Mission Ambassadeur !',
    iconName: 'Award',
    accent: 'amber',
    requirementText: 'Valider les 10 pages Ambassadeur',
    check: (s) => ({
      unlocked: s.ambassadeurPagesRead.length >= 10,
      current: Math.min(s.ambassadeurPagesRead.length, 10),
      target: 10,
    }),
  },
  {
    id: 'bouclier-equipe',
    title: 'Bouclier d’Équipe',
    description: 'Tu distingues parfaitement les vrais rôles des faux rôles de l’ambassadeur.',
    iconName: 'Shield',
    accent: 'emerald',
    requirementText: 'Réussir les 6 défis Vrai ou Faux rôle',
    check: (s) => ({
      unlocked: s.ambassadeurRoleQuizSolved.length >= 6,
      current: Math.min(s.ambassadeurRoleQuizSolved.length, 6),
      target: 6,
    }),
  },
  {
    id: 'lecteur-curieux',
    title: 'Lecteur Curieux',
    description: 'Tu as exploré tes 3 premières pages du Secret de la Girafe.',
    iconName: 'BookOpen',
    accent: 'amber',
    requirementText: 'Valider 3 pages du guide Girafe',
    check: (s) => ({
      unlocked: s.pagesRead.length >= 3,
      current: Math.min(s.pagesRead.length, 3),
      target: 3,
    }),
  },
  {
    id: 'explorateur-livret',
    title: 'Explorateur Girafe',
    description: 'Tu as lu et validé les 10 pages complètes du Secret de la Girafe !',
    iconName: 'Library',
    accent: 'amber',
    requirementText: 'Valider les 10 pages du guide Girafe',
    check: (s) => ({
      unlocked: s.pagesRead.length >= 10,
      current: Math.min(s.pagesRead.length, 10),
      target: 10,
    }),
  },
  {
    id: 'chasseur-chacals',
    title: 'Œil de Lynx',
    description: 'Tu sais repérer tout de suite la différence entre le Chacal et la Girafe.',
    iconName: 'Scale',
    accent: 'emerald',
    requirementText: 'Réussir les 6 phrases Chacal ou Girafe',
    check: (s) => ({
      unlocked: s.chacalQuizSolved.length >= 6,
      current: Math.min(s.chacalQuizSolved.length, 6),
      target: 6,
    }),
  },
  {
    id: 'plongeur-iceberg',
    title: 'Plongeur de l’Iceberg',
    description: 'Tu as trouvé les 4 trésors cachés sous les émotions.',
    iconName: 'Compass',
    accent: 'sky',
    requirementText: 'Associer les 4 émotions à leurs besoins',
    check: (s) => ({
      unlocked: s.icebergMatched.length >= 4,
      current: Math.min(s.icebergMatched.length, 4),
      target: 4,
    }),
  },
  {
    id: 'as-formule',
    title: 'As de la Formule Magique',
    description: 'Tu as réussi les 3 situations du simulateur d’entraînement.',
    iconName: 'Sparkles',
    accent: 'amber',
    requirementText: 'Réussir les 3 situations du simulateur',
    check: (s) => ({
      unlocked: s.simulatorSolved.length >= 3,
      current: Math.min(s.simulatorSolved.length, 3),
      target: 3,
    }),
  },
  {
    id: 'oreilles-or',
    title: 'Oreilles de Girafe',
    description: 'Tu sais écouter sans couper la parole avec le Jeu de l’Écho et le Détective.',
    iconName: 'Ear',
    accent: 'sky',
    requirementText: 'Réussir les 3 défis d’écoute active',
    check: (s) => ({
      unlocked: s.listeningSolved.length >= 3,
      current: Math.min(s.listeningSolved.length, 3),
      target: 3,
    }),
  },
  {
    id: 'signataire-girafe',
    title: 'Cœur Engagé',
    description: 'Tu as signé tes 3 engagements pour une cour de récré apaisée.',
    iconName: 'HeartHandshake',
    accent: 'emerald',
    requirementText: 'Signer la charte des 3 engagements',
    check: (s) => ({
      unlocked: s.pledgeSigned,
      current: s.pledgeSigned ? 1 : 0,
      target: 1,
    }),
  },
  {
    id: 'acteur-courageux',
    title: 'Acteur Courageux',
    description: 'Tu as joué au moins 2 jeux de rôle pour savoir réagir face au harcèlement.',
    iconName: 'Theater',
    accent: 'rose',
    requirementText: 'Jouer 2 scénarios de jeu de rôle',
    check: (s) => ({
      unlocked: s.rolePlaysCompleted.length >= 2,
      current: Math.min(s.rolePlaysCompleted.length, 2),
      target: 2,
    }),
  },
  {
    id: 'gardien-cour',
    title: 'Gardien Anti-Harcèlement',
    description: 'Tu as joué les 4 scénarios et tu sais protéger les autres en cherchant un adulte.',
    iconName: 'ShieldCheck',
    accent: 'rose',
    requirementText: 'Jouer les 4 scénarios contre le harcèlement',
    check: (s) => ({
      unlocked: s.rolePlaysCompleted.length >= 4,
      current: Math.min(s.rolePlaysCompleted.length, 4),
      target: 4,
    }),
  },
  {
    id: 'super-ecouteur-debutant',
    title: 'Oreille Attentive',
    description: 'Tu as validé tes 3 premières pages du mini-site L’Écoute Active.',
    iconName: 'Headphones',
    accent: 'emerald',
    requirementText: 'Valider 3 pages du guide Écoute Active',
    check: (s) => ({
      unlocked: s.ecoutePagesRead.length >= 3,
      current: Math.min(s.ecoutePagesRead.length, 3),
      target: 3,
    }),
  },
  {
    id: 'champion-ecoute',
    title: 'Champion de l’Écoute',
    description: 'Tu as lu et validé les 10 pages du Super-Pouvoir de l’Écoute Active !',
    iconName: 'KeyRound',
    accent: 'emerald',
    requirementText: 'Valider les 10 pages Écoute Active',
    check: (s) => ({
      unlocked: s.ecoutePagesRead.length >= 10,
      current: Math.min(s.ecoutePagesRead.length, 10),
      target: 10,
    }),
  },
  {
    id: 'heros-empathie',
    title: 'Héros de l’Empathie',
    description: 'Tu maîtrises les 5 outils de l’écoute active et tu as signé ton Certificat du Super-Écouteur.',
    iconName: 'Medal',
    accent: 'amber',
    requirementText: 'Réussir les 8 défis + signer le certificat',
    check: (s) => {
      const done = s.ecouteQuizSolved.length + (s.ecouteCertSigned ? 1 : 0);
      return {
        unlocked: done >= 9,
        current: Math.min(done, 9),
        target: 9,
      };
    },
  },
  {
    id: 'vigie-radar',
    title: 'Œil du Radar',
    description: 'Tu as validé tes 3 premières pages du Carnet Mission : Zéro Harcèlement.',
    iconName: 'Radar',
    accent: 'rose',
    requirementText: 'Valider 3 pages Zéro Harcèlement',
    check: (s) => ({
      unlocked: s.physiquePagesRead.length >= 3,
      current: Math.min(s.physiquePagesRead.length, 3),
      target: 3,
    }),
  },
  {
    id: 'protecteur-ecole',
    title: 'Protecteur de l’École',
    description: 'Tu as lu et validé les 10 pages du Carnet contre le harcèlement physique !',
    iconName: 'ShieldAlert',
    accent: 'rose',
    requirementText: 'Valider les 10 pages Zéro Harcèlement',
    check: (s) => ({
      unlocked: s.physiquePagesRead.length >= 10,
      current: Math.min(s.physiquePagesRead.length, 10),
      target: 10,
    }),
  },
  {
    id: 'mission-acceptee',
    title: 'Mission Acceptée',
    description: 'Tu maîtrises le Radar et le Protocole d’Urgence, et tu as signé ton Carnet de Bord.',
    iconName: 'FileCheck2',
    accent: 'amber',
    requirementText: 'Réussir les 8 défis + signer le Carnet',
    check: (s) => {
      const done = s.physiqueQuizSolved.length + (s.physiquePledgeSigned ? 1 : 0);
      return {
        unlocked: done >= 9,
        current: Math.min(done, 9),
        target: 9,
      };
    },
  },
  {
    id: 'detecteur-mots',
    title: 'Détecteur de Mots',
    description: 'Tu as validé tes 3 premières pages du Guide secret contre le harcèlement verbal.',
    iconName: 'MessageSquareOff',
    accent: 'violet',
    requirementText: 'Valider 3 pages Harcèlement Verbal',
    check: (s) => ({
      unlocked: s.verbalPagesRead.length >= 3,
      current: Math.min(s.verbalPagesRead.length, 3),
      target: 3,
    }),
  },
  {
    id: 'briseur-silence',
    title: 'Briseur de Silence',
    description: 'Tu as lu et validé les 10 pages du Guide secret contre le harcèlement verbal !',
    iconName: 'Megaphone',
    accent: 'violet',
    requirementText: 'Valider les 10 pages Harcèlement Verbal',
    check: (s) => ({
      unlocked: s.verbalPagesRead.length >= 10,
      current: Math.min(s.verbalPagesRead.length, 10),
      target: 10,
    }),
  },
  {
    id: 'equipe-respect',
    title: 'Héros du Respect',
    description: 'Tu as réussi les 8 défis Mots & Silence et relevé la mission de l’Équipe Anti-Harcèlement.',
    iconName: 'Handshake',
    accent: 'amber',
    requirementText: 'Réussir les 8 défis + relever la mission',
    check: (s) => {
      const done = s.verbalQuizSolved.length + (s.verbalMissionSigned ? 1 : 0);
      return {
        unlocked: done >= 9,
        current: Math.min(done, 9),
        target: 9,
      };
    },
  },
  {
    id: 'detective-invisible',
    title: 'Détective de l’Invisible',
    description: 'Tu as validé tes 3 premières pages du Guide officiel contre le harcèlement moral.',
    iconName: 'Search',
    accent: 'teal',
    requirementText: 'Valider 3 pages Harcèlement Moral',
    check: (s) => ({
      unlocked: s.moralPagesRead.length >= 3,
      current: Math.min(s.moralPagesRead.length, 3),
      target: 3,
    }),
  },
  {
    id: 'gardien-estime',
    title: 'Gardien du Cœur',
    description: 'Tu as lu et validé les 10 pages du Guide officiel contre le harcèlement moral !',
    iconName: 'ShieldPlus',
    accent: 'teal',
    requirementText: 'Valider les 10 pages Harcèlement Moral',
    check: (s) => ({
      unlocked: s.moralPagesRead.length >= 10,
      current: Math.min(s.moralPagesRead.length, 10),
      target: 10,
    }),
  },
  {
    id: 'alliance-empathie',
    title: 'Pilier de l’Alliance',
    description: 'Tu maîtrises le Code d’Urgence, les Mots qui Guérissent et tu as rejoint l’Alliance !',
    iconName: 'Heart',
    accent: 'amber',
    requirementText: 'Réussir les 8 défis + rejoindre l’Alliance',
    check: (s) => {
      const done = s.moralQuizSolved.length + (s.moralAllianceSigned ? 1 : 0);
      return {
        unlocked: done >= 9,
        current: Math.min(done, 9),
        target: 9,
      };
    },
  },
  {
    id: 'vigie-web',
    title: 'Vigie du Web',
    description: 'Tu as validé tes 3 premières pages du manuel Stop au Cyberharcèlement.',
    iconName: 'Globe',
    accent: 'indigo',
    requirementText: 'Valider 3 pages Cyberharcèlement',
    check: (s) => ({
      unlocked: s.cyberPagesRead.length >= 3,
      current: Math.min(s.cyberPagesRead.length, 3),
      target: 3,
    }),
  },
  {
    id: 'protecteur-web',
    title: 'Protecteur du Web',
    description: 'Tu as lu et validé les 10 pages du manuel Stop au Cyberharcèlement !',
    iconName: 'Zap',
    accent: 'indigo',
    requirementText: 'Valider les 10 pages Cyberharcèlement',
    check: (s) => ({
      unlocked: s.cyberPagesRead.length >= 10,
      current: Math.min(s.cyberPagesRead.length, 10),
      target: 10,
    }),
  },
  {
    id: 'super-ambassadeur-web',
    title: 'Super-Ambassadeur du Web',
    description: 'Tu maîtrises le Radar, tes 4 super-pouvoirs et tu as activé le Bouclier Collectif du Web !',
    iconName: 'Laptop',
    accent: 'amber',
    requirementText: 'Réussir les 8 défis + activer le Bouclier',
    check: (s) => {
      const done = s.cyberQuizSolved.length + (s.cyberShieldSigned ? 1 : 0);
      return {
        unlocked: done >= 9,
        current: Math.min(done, 9),
        target: 9,
      };
    },
  },
];

export function createInitialProgress(): ProgressState {
  return {
    pagesRead: [],
    ambassadeurPagesRead: [],
    ambassadeurRoleQuizSolved: [],
    ecoutePagesRead: [],
    ecouteQuizSolved: [],
    ecouteCertSigned: false,
    ecouteCertName: '',
    physiquePagesRead: [],
    physiqueQuizSolved: [],
    physiquePledgeSigned: false,
    physiquePledgeName: '',
    verbalPagesRead: [],
    verbalQuizSolved: [],
    verbalMissionSigned: false,
    verbalMissionName: '',
    moralPagesRead: [],
    moralQuizSolved: [],
    moralAllianceSigned: false,
    moralAllianceName: '',
    cyberPagesRead: [],
    cyberQuizSolved: [],
    cyberShieldSigned: false,
    cyberShieldName: '',
    chacalQuizSolved: [],
    icebergMatched: [],
    simulatorSolved: [],
    listeningSolved: [],
    pledgeSigned: false,
    pledgeName: '',
    rolePlaysCompleted: [],
  };
}

function addUniqueNumber(list: number[], item: number): number[] {
  if (item < 1 || item > 10 || list.includes(item)) return list;
  return [...list, item].sort((a, b) => a - b);
}

function addUniqueString(list: string[], item: string): string[] {
  if (!item || list.includes(item)) return list;
  return [...list, item];
}

export function recordPageRead(state: ProgressState, pageNumber: number): { next: ProgressState; addedPoints: number } {
  const nextList = addUniqueNumber(state.pagesRead, pageNumber);
  if (nextList === state.pagesRead) {
    return { next: state, addedPoints: 0 };
  }
  return {
    next: { ...state, pagesRead: nextList },
    addedPoints: POINTS.PAGE_READ,
  };
}

export function recordAmbassadeurPageRead(
  state: ProgressState,
  pageNumber: number
): { next: ProgressState; addedPoints: number } {
  const nextList = addUniqueNumber(state.ambassadeurPagesRead, pageNumber);
  if (nextList === state.ambassadeurPagesRead) {
    return { next: state, addedPoints: 0 };
  }
  return {
    next: { ...state, ambassadeurPagesRead: nextList },
    addedPoints: POINTS.AMBASSADEUR_PAGE_READ,
  };
}

export function recordAmbassadeurRoleQuizSolved(
  state: ProgressState,
  itemId: string
): { next: ProgressState; addedPoints: number } {
  const nextList = addUniqueString(state.ambassadeurRoleQuizSolved, itemId);
  if (nextList === state.ambassadeurRoleQuizSolved) {
    return { next: state, addedPoints: 0 };
  }
  return {
    next: { ...state, ambassadeurRoleQuizSolved: nextList },
    addedPoints: POINTS.AMBASSADEUR_ROLE_QUIZ,
  };
}

export function recordEcoutePageRead(
  state: ProgressState,
  pageNumber: number
): { next: ProgressState; addedPoints: number } {
  const nextList = addUniqueNumber(state.ecoutePagesRead, pageNumber);
  if (nextList === state.ecoutePagesRead) {
    return { next: state, addedPoints: 0 };
  }
  return {
    next: { ...state, ecoutePagesRead: nextList },
    addedPoints: POINTS.ECOUTE_PAGE_READ,
  };
}

export function recordEcouteQuizSolved(
  state: ProgressState,
  itemId: string
): { next: ProgressState; addedPoints: number } {
  const nextList = addUniqueString(state.ecouteQuizSolved, itemId);
  if (nextList === state.ecouteQuizSolved) {
    return { next: state, addedPoints: 0 };
  }
  return {
    next: { ...state, ecouteQuizSolved: nextList },
    addedPoints: POINTS.ECOUTE_QUIZ,
  };
}

export function recordEcouteCertSigned(
  state: ProgressState,
  studentName: string
): { next: ProgressState; addedPoints: number } {
  const trimmed = studentName.trim().slice(0, 40);
  const addedPoints = state.ecouteCertSigned ? 0 : POINTS.ECOUTE_CERT_SIGNED;
  return {
    next: {
      ...state,
      ecouteCertSigned: true,
      ecouteCertName: trimmed || state.ecouteCertName || 'Super-Écouteur',
    },
    addedPoints,
  };
}

export function recordPhysiquePageRead(
  state: ProgressState,
  pageNumber: number
): { next: ProgressState; addedPoints: number } {
  const nextList = addUniqueNumber(state.physiquePagesRead, pageNumber);
  if (nextList === state.physiquePagesRead) {
    return { next: state, addedPoints: 0 };
  }
  return {
    next: { ...state, physiquePagesRead: nextList },
    addedPoints: POINTS.PHYSIQUE_PAGE_READ,
  };
}

export function recordPhysiqueQuizSolved(
  state: ProgressState,
  itemId: string
): { next: ProgressState; addedPoints: number } {
  const nextList = addUniqueString(state.physiqueQuizSolved, itemId);
  if (nextList === state.physiqueQuizSolved) {
    return { next: state, addedPoints: 0 };
  }
  return {
    next: { ...state, physiqueQuizSolved: nextList },
    addedPoints: POINTS.PHYSIQUE_QUIZ,
  };
}

export function recordPhysiquePledgeSigned(
  state: ProgressState,
  studentName: string
): { next: ProgressState; addedPoints: number } {
  const trimmed = studentName.trim().slice(0, 40);
  const addedPoints = state.physiquePledgeSigned ? 0 : POINTS.PHYSIQUE_PLEDGE_SIGNED;
  return {
    next: {
      ...state,
      physiquePledgeSigned: true,
      physiquePledgeName: trimmed || state.physiquePledgeName || 'Ambassadeur Protecteur',
    },
    addedPoints,
  };
}

export function recordVerbalPageRead(
  state: ProgressState,
  pageNumber: number
): { next: ProgressState; addedPoints: number } {
  const nextList = addUniqueNumber(state.verbalPagesRead, pageNumber);
  if (nextList === state.verbalPagesRead) {
    return { next: state, addedPoints: 0 };
  }
  return {
    next: { ...state, verbalPagesRead: nextList },
    addedPoints: POINTS.VERBAL_PAGE_READ,
  };
}

export function recordVerbalQuizSolved(
  state: ProgressState,
  itemId: string
): { next: ProgressState; addedPoints: number } {
  const nextList = addUniqueString(state.verbalQuizSolved, itemId);
  if (nextList === state.verbalQuizSolved) {
    return { next: state, addedPoints: 0 };
  }
  return {
    next: { ...state, verbalQuizSolved: nextList },
    addedPoints: POINTS.VERBAL_QUIZ,
  };
}

export function recordVerbalMissionSigned(
  state: ProgressState,
  studentName: string
): { next: ProgressState; addedPoints: number } {
  const trimmed = studentName.trim().slice(0, 40);
  const addedPoints = state.verbalMissionSigned ? 0 : POINTS.VERBAL_MISSION_SIGNED;
  return {
    next: {
      ...state,
      verbalMissionSigned: true,
      verbalMissionName: trimmed || state.verbalMissionName || 'Héros du Respect',
    },
    addedPoints,
  };
}

export function recordMoralPageRead(
  state: ProgressState,
  pageNumber: number
): { next: ProgressState; addedPoints: number } {
  const nextList = addUniqueNumber(state.moralPagesRead, pageNumber);
  if (nextList === state.moralPagesRead) {
    return { next: state, addedPoints: 0 };
  }
  return {
    next: { ...state, moralPagesRead: nextList },
    addedPoints: POINTS.MORAL_PAGE_READ,
  };
}

export function recordMoralQuizSolved(
  state: ProgressState,
  itemId: string
): { next: ProgressState; addedPoints: number } {
  const nextList = addUniqueString(state.moralQuizSolved, itemId);
  if (nextList === state.moralQuizSolved) {
    return { next: state, addedPoints: 0 };
  }
  return {
    next: { ...state, moralQuizSolved: nextList },
    addedPoints: POINTS.MORAL_QUIZ,
  };
}

export function recordMoralAllianceSigned(
  state: ProgressState,
  studentName: string
): { next: ProgressState; addedPoints: number } {
  const trimmed = studentName.trim().slice(0, 40);
  const addedPoints = state.moralAllianceSigned ? 0 : POINTS.MORAL_ALLIANCE_SIGNED;
  return {
    next: {
      ...state,
      moralAllianceSigned: true,
      moralAllianceName: trimmed || state.moralAllianceName || 'Pilier de l’Alliance',
    },
    addedPoints,
  };
}

export function recordCyberPageRead(
  state: ProgressState,
  pageNumber: number
): { next: ProgressState; addedPoints: number } {
  const nextList = addUniqueNumber(state.cyberPagesRead, pageNumber);
  if (nextList === state.cyberPagesRead) {
    return { next: state, addedPoints: 0 };
  }
  return {
    next: { ...state, cyberPagesRead: nextList },
    addedPoints: POINTS.CYBER_PAGE_READ,
  };
}

export function recordCyberQuizSolved(
  state: ProgressState,
  itemId: string
): { next: ProgressState; addedPoints: number } {
  const nextList = addUniqueString(state.cyberQuizSolved, itemId);
  if (nextList === state.cyberQuizSolved) {
    return { next: state, addedPoints: 0 };
  }
  return {
    next: { ...state, cyberQuizSolved: nextList },
    addedPoints: POINTS.CYBER_QUIZ,
  };
}

export function recordCyberShieldSigned(
  state: ProgressState,
  studentName: string
): { next: ProgressState; addedPoints: number } {
  const trimmed = studentName.trim().slice(0, 40);
  const addedPoints = state.cyberShieldSigned ? 0 : POINTS.CYBER_SHIELD_SIGNED;
  return {
    next: {
      ...state,
      cyberShieldSigned: true,
      cyberShieldName: trimmed || state.cyberShieldName || 'Super-Ambassadeur du Web',
    },
    addedPoints,
  };
}

export function recordChacalQuizSolved(state: ProgressState, itemId: string): { next: ProgressState; addedPoints: number } {
  const nextList = addUniqueString(state.chacalQuizSolved, itemId);
  if (nextList === state.chacalQuizSolved) {
    return { next: state, addedPoints: 0 };
  }
  return {
    next: { ...state, chacalQuizSolved: nextList },
    addedPoints: POINTS.CHACAL_QUIZ,
  };
}

export function recordIcebergMatched(state: ProgressState, emotionId: string): { next: ProgressState; addedPoints: number } {
  const nextList = addUniqueString(state.icebergMatched, emotionId);
  if (nextList === state.icebergMatched) {
    return { next: state, addedPoints: 0 };
  }
  return {
    next: { ...state, icebergMatched: nextList },
    addedPoints: POINTS.ICEBERG_MATCH,
  };
}

export function recordSimulatorSolved(state: ProgressState, situationId: string): { next: ProgressState; addedPoints: number } {
  const nextList = addUniqueString(state.simulatorSolved, situationId);
  if (nextList === state.simulatorSolved) {
    return { next: state, addedPoints: 0 };
  }
  return {
    next: { ...state, simulatorSolved: nextList },
    addedPoints: POINTS.SIMULATOR_SITUATION,
  };
}

export function recordListeningSolved(state: ProgressState, challengeId: string): { next: ProgressState; addedPoints: number } {
  const nextList = addUniqueString(state.listeningSolved, challengeId);
  if (nextList === state.listeningSolved) {
    return { next: state, addedPoints: 0 };
  }
  return {
    next: { ...state, listeningSolved: nextList },
    addedPoints: POINTS.LISTENING_CHALLENGE,
  };
}

export function recordPledgeSigned(state: ProgressState, studentName: string): { next: ProgressState; addedPoints: number } {
  const trimmed = studentName.trim().slice(0, 40);
  const addedPoints = state.pledgeSigned ? 0 : POINTS.PLEDGE_SIGNED;
  return {
    next: {
      ...state,
      pledgeSigned: true,
      pledgeName: trimmed || state.pledgeName || 'Super Ambassadeur',
    },
    addedPoints,
  };
}

export function recordRolePlayCompleted(state: ProgressState, scenarioId: string): { next: ProgressState; addedPoints: number } {
  const nextList = addUniqueString(state.rolePlaysCompleted, scenarioId);
  if (nextList === state.rolePlaysCompleted) {
    return { next: state, addedPoints: 0 };
  }
  return {
    next: { ...state, rolePlaysCompleted: nextList },
    addedPoints: POINTS.ROLE_PLAY_SCENARIO,
  };
}

export function computeScore(state: ProgressState): number {
  return (
    state.pagesRead.length * POINTS.PAGE_READ +
    state.ambassadeurPagesRead.length * POINTS.AMBASSADEUR_PAGE_READ +
    state.ambassadeurRoleQuizSolved.length * POINTS.AMBASSADEUR_ROLE_QUIZ +
    state.ecoutePagesRead.length * POINTS.ECOUTE_PAGE_READ +
    state.ecouteQuizSolved.length * POINTS.ECOUTE_QUIZ +
    (state.ecouteCertSigned ? POINTS.ECOUTE_CERT_SIGNED : 0) +
    state.physiquePagesRead.length * POINTS.PHYSIQUE_PAGE_READ +
    state.physiqueQuizSolved.length * POINTS.PHYSIQUE_QUIZ +
    (state.physiquePledgeSigned ? POINTS.PHYSIQUE_PLEDGE_SIGNED : 0) +
    state.verbalPagesRead.length * POINTS.VERBAL_PAGE_READ +
    state.verbalQuizSolved.length * POINTS.VERBAL_QUIZ +
    (state.verbalMissionSigned ? POINTS.VERBAL_MISSION_SIGNED : 0) +
    state.moralPagesRead.length * POINTS.MORAL_PAGE_READ +
    state.moralQuizSolved.length * POINTS.MORAL_QUIZ +
    (state.moralAllianceSigned ? POINTS.MORAL_ALLIANCE_SIGNED : 0) +
    state.cyberPagesRead.length * POINTS.CYBER_PAGE_READ +
    state.cyberQuizSolved.length * POINTS.CYBER_QUIZ +
    (state.cyberShieldSigned ? POINTS.CYBER_SHIELD_SIGNED : 0) +
    state.chacalQuizSolved.length * POINTS.CHACAL_QUIZ +
    state.icebergMatched.length * POINTS.ICEBERG_MATCH +
    state.simulatorSolved.length * POINTS.SIMULATOR_SITUATION +
    state.listeningSolved.length * POINTS.LISTENING_CHALLENGE +
    (state.pledgeSigned ? POINTS.PLEDGE_SIGNED : 0) +
    state.rolePlaysCompleted.length * POINTS.ROLE_PLAY_SCENARIO
  );
}

export function getCurrentLevel(score: number): GirafeLevel {
  let current = GIRAFE_LEVELS[0];
  for (const level of GIRAFE_LEVELS) {
    if (score >= level.minScore) {
      current = level;
    }
  }
  return current;
}

export function getLevelProgressPercent(score: number): number {
  const level = getCurrentLevel(score);
  if (level.nextScore === null) return 100;
  const span = level.nextScore - level.minScore;
  if (span <= 0) return 100;
  return Math.max(0, Math.min(100, Math.round(((score - level.minScore) / span) * 100)));
}

export function evaluateBadges(state: ProgressState): EvaluatedBadge[] {
  return BADGE_DEFINITIONS.map((def) => {
    const result = def.check(state);
    const percent = Math.round((result.current / result.target) * 100);
    return {
      id: def.id,
      title: def.title,
      description: def.description,
      iconName: def.iconName,
      accent: def.accent,
      requirementText: def.requirementText,
      unlocked: result.unlocked,
      current: result.current,
      target: result.target,
      percent,
    };
  });
}

export function findNewlyUnlockedBadges(before: ProgressState, after: ProgressState): EvaluatedBadge[] {
  const beforeMap = new Map(evaluateBadges(before).map((b) => [b.id, b.unlocked]));
  return evaluateBadges(after).filter((b) => b.unlocked && !beforeMap.get(b.id));
}

export function deserializeProgress(raw: string | null): ProgressState {
  const fallback = createInitialProgress();
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    const safePages = (val: unknown): number[] =>
      Array.isArray(val)
        ? Array.from(new Set(val.filter((n): n is number => typeof n === 'number' && n >= 1 && n <= 10))).sort(
            (a, b) => a - b
          )
        : [];
    const safeStrings = (val: unknown): string[] =>
      Array.isArray(val) ? Array.from(new Set(val.filter((s): s is string => typeof s === 'string' && s.length > 0))) : [];

    return {
      pagesRead: safePages(parsed.pagesRead),
      ambassadeurPagesRead: safePages(parsed.ambassadeurPagesRead),
      ambassadeurRoleQuizSolved: safeStrings(parsed.ambassadeurRoleQuizSolved),
      ecoutePagesRead: safePages(parsed.ecoutePagesRead),
      ecouteQuizSolved: safeStrings(parsed.ecouteQuizSolved),
      ecouteCertSigned: Boolean(parsed.ecouteCertSigned),
      ecouteCertName: typeof parsed.ecouteCertName === 'string' ? parsed.ecouteCertName.slice(0, 40) : '',
      physiquePagesRead: safePages(parsed.physiquePagesRead),
      physiqueQuizSolved: safeStrings(parsed.physiqueQuizSolved),
      physiquePledgeSigned: Boolean(parsed.physiquePledgeSigned),
      physiquePledgeName: typeof parsed.physiquePledgeName === 'string' ? parsed.physiquePledgeName.slice(0, 40) : '',
      verbalPagesRead: safePages(parsed.verbalPagesRead),
      verbalQuizSolved: safeStrings(parsed.verbalQuizSolved),
      verbalMissionSigned: Boolean(parsed.verbalMissionSigned),
      verbalMissionName: typeof parsed.verbalMissionName === 'string' ? parsed.verbalMissionName.slice(0, 40) : '',
      moralPagesRead: safePages(parsed.moralPagesRead),
      moralQuizSolved: safeStrings(parsed.moralQuizSolved),
      moralAllianceSigned: Boolean(parsed.moralAllianceSigned),
      moralAllianceName: typeof parsed.moralAllianceName === 'string' ? parsed.moralAllianceName.slice(0, 40) : '',
      cyberPagesRead: safePages(parsed.cyberPagesRead),
      cyberQuizSolved: safeStrings(parsed.cyberQuizSolved),
      cyberShieldSigned: Boolean(parsed.cyberShieldSigned),
      cyberShieldName: typeof parsed.cyberShieldName === 'string' ? parsed.cyberShieldName.slice(0, 40) : '',
      chacalQuizSolved: safeStrings(parsed.chacalQuizSolved),
      icebergMatched: safeStrings(parsed.icebergMatched),
      simulatorSolved: safeStrings(parsed.simulatorSolved),
      listeningSolved: safeStrings(parsed.listeningSolved),
      pledgeSigned: Boolean(parsed.pledgeSigned),
      pledgeName: typeof parsed.pledgeName === 'string' ? parsed.pledgeName.slice(0, 40) : '',
      rolePlaysCompleted: safeStrings(parsed.rolePlaysCompleted),
    };
  } catch {
    return fallback;
  }
}
