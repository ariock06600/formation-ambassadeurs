export interface MoralPage {
  pageNumber: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  summary: string;
  keySecret: string;
  miniCheck: {
    question: string;
    options: string[];
    correctIndex: number;
    feedback: string;
  };
}

export interface MoralTrapQuad {
  id: string;
  visibility: 'Évident (Visible)' | 'Discret (Caché)';
  channel: 'Les Mots' | 'Les Actions';
  title: string;
  description: string;
  accent: 'rose' | 'amber' | 'violet' | 'teal';
}

export interface TrapDetectorChallenge {
  id: string;
  situation: string;
  isDiscreet: boolean;
  explanation: string;
}

export interface EmergencyCodeChallenge {
  id: string;
  contextLabel: string;
  scene: string;
  options: string[];
  correctIndex: number;
  feedback: string;
}

export interface AlliancePledgeItem {
  id: string;
  title: string;
  detail: string;
}

export const MORAL_PAGES: MoralPage[] = [
  {
    pageNumber: 1,
    title: 'Mission : Zéro Harcèlement Moral',
    shortTitle: 'Guide Officiel',
    subtitle: 'Le guide officiel de l’Élève Ambassadeur pour protéger, soutenir et agir',
    imageSrc: '/assets/moral/page-01.jpg',
    imageAlt:
      'Page 1 : Mission Zéro Harcèlement — Le guide officiel de l’Élève Ambassadeur pour protéger, soutenir et agir (CM1 et CM2)',
    summary:
      'Bienvenue dans ce 6e guide réservé aux élèves de CM1 et CM2 prêts à faire la différence ! Tu vas apprendre à démasquer le harcèlement moral, à stopper l’onde de choc et à utiliser les mots qui guérissent.',
    keySecret:
      'Même sans coups, la méchanceté répétée blesse profondément. Ton rôle d’Ambassadeur : protéger, soutenir et agir en sécurité.',
    miniCheck: {
      question: 'Quels sont les 3 verbes d’action inscrits sur la couverture du guide ?',
      options: [
        'Protéger, soutenir et agir',
        'Ignorer, crier et punir',
        'Observer, se taire et partir',
      ],
      correctIndex: 0,
      feedback: 'Bravo ! Protéger, soutenir et agir sont les 3 piliers de l’Élève Ambassadeur.',
    },
  },
  {
    pageNumber: 2,
    title: 'La Violence Invisible',
    shortTitle: 'Violence Invisible',
    subtitle: 'S’attaquer à la tête et au cœur pour détruire l’estime de soi',
    imageSrc: '/assets/moral/page-02.jpg',
    imageAlt:
      'Page 2 : La Violence Invisible — L’idée reçue que ce sont seulement des coups, face au harcèlement moral (insultes, isolement, rumeurs, moqueries) et ses 2 règles : répétition et intention',
    summary:
      'Beaucoup croient que le harcèlement, ce sont seulement des coups. Faux ! Le harcèlement moral s’attaque à la tête et au cœur (insultes, moqueries, rumeurs, isolement) pour abîmer la confiance en soi.',
    keySecret:
      'Les 2 règles du harcèlement moral : 1) La répétition (ça recommence tout le temps) + 2) L’intention (le but est de faire mal à l’intérieur).',
    miniCheck: {
      question: 'Quelles sont les 2 règles qui définissent le harcèlement moral ?',
      options: [
        'Un accident d’une seule fois et une dispute rapide',
        'La répétition et l’intention de faire mal à l’intérieur',
        'Uniquement quand il y a une bagarre physique',
      ],
      correctIndex: 1,
      feedback: 'Exact ! Quand des gestes ou des mots ciblés se répètent pour blesser à l’intérieur, c’est du harcèlement moral.',
    },
  },
  {
    pageNumber: 3,
    title: 'Apprends à Détecter les Pièges',
    shortTitle: '4 Pièges',
    subtitle: 'Certaines attaques sont évidentes, d’autres sont discrètes : allume ton radar !',
    imageSrc: '/assets/moral/page-03.jpg',
    imageAlt:
      'Page 3 : Matrice des 4 pièges du harcèlement moral — Insultes et Menaces, Critiques Constantes, La Manipulation et L’Isolation Sociale',
    summary:
      'Il existe 4 grands pièges : les Insultes & Menaces et les Critiques Constantes (faciles à voir), mais aussi la Manipulation (faire culpabiliser, chantage) et l’Isolation Sociale (couper quelqu’un des autres), qui sont plus cachés.',
    keySecret:
      'Allume ton radar autant sur ce qu’on dit (mots) que sur ce qu’on fait (actions), même quand c’est discret !',
    miniCheck: {
      question: 'Faire du chantage à un ami (« Si tu ne fais pas ça, je ne te parle plus »), c’est quel piège ?',
      options: [
        'La Manipulation (un piège discret par les mots)',
        'Un compliment gentil',
        'Un jeu de récréation normal',
      ],
      correctIndex: 0,
      feedback: 'Bien repéré ! Faire culpabiliser ou faire du chantage émotionnel, c’est de la manipulation.',
    },
  },
  {
    pageNumber: 4,
    title: 'Ce qu’on ne fait pas blesse aussi',
    shortTitle: 'Isolation Sociale',
    subtitle: 'Le silence, l’ignorance et le rejet font aussi très mal',
    imageSrc: '/assets/moral/page-04.jpg',
    imageAlt:
      'Page 4 : Le pire harcèlement c’est parfois ce qu’on ne fait pas — Trois enfants qui jouent d’un côté d’un mur rouge, un enfant triste et seul sur un banc de l’autre côté (Isolation Sociale)',
    summary:
      'Le harcèlement moral n’est pas toujours bruyant. Refuser qu’un élève joue, l’ignorer volontairement ou faire comme s’il n’existait pas construit un mur invisible : c’est l’isolation sociale.',
    keySecret:
      'Couper un élève des autres le prive de copains et de soutien. Ouvrir son jeu à un camarade seul casse ce mur !',
    miniCheck: {
      question: 'Pourquoi refuser tout le temps qu’un camarade joue et l’ignorer est-il grave ?',
      options: [
        'Ce n’est pas grave tant qu’on ne dit pas de gros mots',
        'Parce que le silence et l’isolation sociale font aussi très mal',
        'Parce que la récréation est trop courte',
      ],
      correctIndex: 1,
      feedback: 'Bravo ! L’exclusion volontaire et répétée est une vraie forme de harcèlement moral.',
    },
  },
  {
    pageNumber: 5,
    title: 'L’Onde de Choc du Harcèlement',
    shortTitle: 'Onde de Choc',
    subtitle: 'Victime, témoins et école entière : tout le monde est touché',
    imageSrc: '/assets/moral/page-05.jpg',
    imageAlt:
      'Page 5 : Cercles concentriques de l’Onde de Choc — La Victime au centre, Les Témoins au milieu (peur et tristesse), L’École entière à l’extérieur (la Normalisation)',
    summary:
      'Comme une vague dans l’eau, le harcèlement moral touche 3 cercles : la Victime (blessures invisibles, perte de confiance), les Témoins (peur, tristesse, impuissance) et l’École entière (la normalisation).',
    keySecret:
      'Le plus grand danger, c’est la normalisation : quand personne ne réagit, la méchanceté semble devenir normale.',
    miniCheck: {
      question: 'Quel est le plus grand danger pour l’école entière si on ignore le harcèlement ?',
      options: [
        'La normalisation : la méchanceté devient acceptée et l’école n’est plus sûre',
        'Les récréations deviennent plus longues',
        'Les élèves ont plus de devoirs',
      ],
      correctIndex: 0,
      feedback: 'Exact ! Refuser la normalisation garde l’école sûre et agréable pour tout le monde.',
    },
  },
  {
    pageNumber: 6,
    title: 'À TOI d’entrer en jeu !',
    shortTitle: 'Gardien Bienveillance',
    subtitle: 'Tu n’es plus un simple témoin : tu stoppes l’onde de choc',
    imageSrc: '/assets/moral/page-06.jpg',
    imageAlt:
      'Page 6 : Badge d’étoile d’Ambassadeur — L’école a besoin de gardiens de la bienveillance, tu n’es plus un simple témoin, tu vas stopper l’onde de choc',
    summary:
      'L’école a besoin de gardiens de la bienveillance ! Grâce à ta formation d’Élève Ambassadeur, tu n’es plus un témoin impuissant : tu sais comment stopper l’onde de choc avec calme et courage.',
    keySecret:
      'Un seul élève bienveillant qui refuse de laisser faire peut redonner du courage à toute la classe !',
    miniCheck: {
      question: 'Quel est ton nouveau rôle en tant qu’Élève Ambassadeur ?',
      options: [
        'Rester un simple témoin qui détourne le regard',
        'Être un gardien de la bienveillance qui aide à stopper l’onde de choc',
        'Remplacer le directeur de l’école',
      ],
      correctIndex: 1,
      feedback: 'Super ! Tu es un gardien de la bienveillance qui protège le climat de l’école.',
    },
  },
  {
    pageNumber: 7,
    title: 'Le Bouclier de l’Ambassadeur',
    shortTitle: 'Le Bouclier (4)',
    subtitle: 'Tes 4 missions : Sensibiliser, Intervenir, Soutenir et Promouvoir',
    imageSrc: '/assets/moral/page-07.jpg',
    imageAlt:
      'Page 7 : Le Bouclier de l’Ambassadeur divisé en 4 missions — Sensibiliser (mégaphone), Intervenir (main stop), Soutenir (cœur avec pansement), Promouvoir (poignée de main)',
    summary:
      'Ton bouclier a 4 super-pouvoirs : SENSIBILISER (expliquer les vraies formes du harcèlement), INTERVENIR (protéger en sécurité et signaler), SOUTENIR (offrir ton amitié) et PROMOUVOIR (respect et tolérance dans la cour).',
    keySecret:
      'Ces 4 missions travaillent ensemble comme un vrai bouclier pour rendre la cour plus douce pour tous.',
    miniCheck: {
      question: 'Quelle mission du Bouclier consiste à offrir ton amitié et encourager la victime à parler à un adulte ?',
      options: ['SOUTENIR', 'IGNORES', 'CRITIQUER'],
      correctIndex: 0,
      feedback: 'Bravo ! Le cœur avec un pansement sur le bouclier représente la mission SOUTENIR.',
    },
  },
  {
    pageNumber: 8,
    title: 'Code d’Urgence : Agir en Sécurité',
    shortTitle: 'Code d’Urgence',
    subtitle: 'Risqué → ALERTER · Sûr → STOPPER · Dans tous les cas → PROTÉGER',
    imageSrc: '/assets/moral/page-08.jpg',
    imageAlt:
      'Page 8 : Schéma Code d’Urgence — Est-ce dangereux ? OUI -> ALERTER un adulte immédiatement. NON -> STOPPER en disant STOP ce n’est pas drôle ! Dans tous les cas : PROTÉGER la victime et l’accompagner vers un adulte',
    summary:
      'Quand tu vois du harcèlement moral, pose-toi une question : est-ce risqué ? Si OUI → va vite ALERTER un adulte. Si NON (c’est sûr) → dis « STOP, ce n’est pas drôle ! ». Et dans TOUS les cas → PROTÈGE la victime juste après.',
    keySecret:
      'Dans tous les cas, va voir la victime après : dis-lui « Tu n’es pas seul(e) » et accompagne-la vers un adulte !',
    miniCheck: {
      question: 'Si la situation est risquée ou tendue, que dois-tu faire tout de suite d’après le Code d’Urgence ?',
      options: [
        'ALERTER immédiatement un adulte de confiance (maître, maîtresse, surveillant)',
        'Te disputer tout seul avec le groupe',
        'Attendre la fin de la semaine sans rien dire',
      ],
      correctIndex: 0,
      feedback: 'Parfait ! Quand c’est risqué, le bon réflexe est toujours d’ALERTER un adulte immédiatement.',
    },
  },
  {
    pageNumber: 9,
    title: 'Les Mots qui Guérissent',
    shortTitle: 'Mots qui Guérissent',
    subtitle: 'L’amitié est le meilleur remède pour casser l’isolement',
    imageSrc: '/assets/moral/page-09.jpg',
    imageAlt:
      'Page 9 : Les Mots qui Guérissent — Post-its avec des phrases d’amitié et de soutien pour réparer l’estime de soi, sans jamais forcer quelqu’un à parler',
    summary:
      'Des phrases simples peuvent réparer un cœur blessé : « Viens jouer avec nous à la récré », « Moi je te trouve super », ou « Je peux t’accompagner voir le maître, on ira à deux ». Mais ne force jamais quelqu’un à parler !',
    keySecret:
      'Attention : ne force jamais un camarade à tout raconter. Montre-lui simplement que la porte de ton amitié est ouverte.',
    miniCheck: {
      question: 'Quelle règle importante faut-il respecter quand on soutient un camarade blessé ?',
      options: [
        'L’obliger à tout raconter devant toute la classe',
        'Ne jamais le forcer à parler et lui montrer que la porte de ton amitié est ouverte',
        'Lui dire qu’il exagère',
      ],
      correctIndex: 1,
      feedback: 'Bravo ! Respecter son rythme tout en montrant ton amitié l’aide à retrouver confiance.',
    },
  },
  {
    pageNumber: 10,
    title: 'L’Alliance : Ensemble pour le Respect',
    shortTitle: 'L’Alliance (4)',
    subtitle: 'L’empathie est notre plus grande force !',
    imageSrc: '/assets/moral/page-10.jpg',
    imageAlt:
      'Page 10 : Puzzle à 4 pièces de L’Alliance — Les Élèves (Toi !), Le Personnel Enseignant, Les Parents et La Communauté — L’empathie est notre plus grande force',
    summary:
      'Le harcèlement n’est pas une fatalité : c’est un travail d’équipe ! L’Alliance réunit 4 pièces du puzzle : Les Élèves (Toi !), Le Personnel Enseignant, Les Parents et La Communauté.',
    keySecret:
      'L’empathie est notre plus grande force : en nous mettant à la place des autres, nous créons une école respectueuse !',
    miniCheck: {
      question: 'Quelle est « notre plus grande force » selon la dernière page du guide ?',
      options: ['L’empathie', 'La peur', 'Le silence'],
      correctIndex: 0,
      feedback: 'Félicitations ! L’empathie et l’Alliance à 4 pièces font de ton école un endroit sûr et joyeux.',
    },
  },
];

export const MORAL_TRAP_QUADS: MoralTrapQuad[] = [
  {
    id: 'insultes-menaces',
    visibility: 'Évident (Visible)',
    channel: 'Les Mots',
    title: 'Insultes & Menaces',
    description: 'Mots méprisants, moqueries en face ou menaces pour faire peur et contrôler.',
    accent: 'rose',
  },
  {
    id: 'critiques-constantes',
    visibility: 'Évident (Visible)',
    channel: 'Les Actions',
    title: 'Critiques Constantes',
    description: 'Remarques négatives répétées sur l’apparence, les habits ou les réussites.',
    accent: 'amber',
  },
  {
    id: 'manipulation',
    visibility: 'Discret (Caché)',
    channel: 'Les Mots',
    title: 'La Manipulation',
    description: 'Faire culpabiliser, minimiser la peine (« tu fais exprès ») ou faire du chantage.',
    accent: 'violet',
  },
  {
    id: 'isolation-sociale',
    visibility: 'Discret (Caché)',
    channel: 'Les Actions',
    title: 'L’Isolation Sociale',
    description: 'Ignorer quelqu’un, refuser qu’il joue et le couper de ses camarades.',
    accent: 'teal',
  },
];

export const TRAP_DETECTOR_CHALLENGES: TrapDetectorChallenge[] = [
  {
    id: 'mtd-1',
    situation: 'Chaque midi, un groupe tourne le dos à Emma quand elle s’approche et interdit aux autres de jouer avec elle.',
    isDiscreet: true,
    explanation: 'Piège Discret (Caché) ! C’est de l’Isolation Sociale : même sans crier, rejeter quelqu’un fait très mal.',
  },
  {
    id: 'mtd-2',
    situation: 'Dans la cour, un élève insulte Tom devant tout le monde et critique chacun de ses dessins à haute voix.',
    isDiscreet: false,
    explanation: 'Piège Évident (Visible) ! Ce sont des Insultes et des Critiques Constantes faciles à repérer.',
  },
  {
    id: 'mtd-3',
    situation: 'Un camarade dit tout bas à Yanis : « Si tu ne me donnes pas tes billes, je dirai à tout le monde que tu as triché ! »',
    isDiscreet: true,
    explanation: 'Piège Discret (Caché) ! C’est de la Manipulation (chantage émotionnel) pour contrôler Yanis.',
  },
  {
    id: 'mtd-4',
    situation: 'Devant la porte de la classe, un élève menace Chloé pour la faire peur et lui lance des remarques méprisantes.',
    isDiscreet: false,
    explanation: 'Piège Évident (Visible) ! Les menaces et les commentaires méprisants attaquent directement son estime de soi.',
  },
];

export const EMERGENCY_CODE_CHALLENGES: EmergencyCodeChallenge[] = [
  {
    id: 'mec-1',
    contextLabel: 'Code d’Urgence · Situation risquée (Page 8)',
    scene: 'Plusieurs grands encerclent un élève derrière le préau en le menaçant et en le traitant de tous les noms. C’est tendu.',
    options: [
      'J’applique OUI (C’est risqué) → J’ALERTE immédiatement un adulte de confiance (maître, maîtresse, surveillant)',
      'Je me glisse au milieu du groupe tout seul pour les repousser',
      'Je fais semblant de ne rien voir pour éviter les ennuis',
    ],
    correctIndex: 0,
    feedback: 'Bravo ! Quand la situation est risquée, on ne se met pas en danger : on ALERTE un adulte immédiatement.',
  },
  {
    id: 'mec-2',
    contextLabel: 'Code d’Urgence · Situation sûre (Page 8)',
    scene: 'Dans la file de la cantine, un camarade de ta classe se moque méchamment de la coupe de cheveux de Léa. Il n’y a aucun danger physique.',
    options: [
      'Je ris doucement pour ne pas me faire remarquer',
      'J’applique NON (C’est sûr) → Je dis clairement « STOP, ce n’est pas drôle ! » et je reste avec Léa',
      'Je critique sa coupe de cheveux à lui aussi',
    ],
    correctIndex: 1,
    feedback: 'Super ! Quand c’est sûr, dire « STOP, ce n’est pas drôle ! » d’une voix ferme casse la situation.',
  },
  {
    id: 'mec-3',
    contextLabel: 'Mots qui Guérissent · Réparer l’estime (Page 9)',
    scene: 'Après avoir été rejeté d’un jeu, Bilal est triste sur un banc et murmure : « De toute façon, je suis nul. »',
    options: [
      '« Ce qu’ils t’ont dit est totalement faux. Moi, je te trouve super. Viens jouer avec nous ! »',
      '« Arrête de pleurer, ce n’est rien du tout ! »',
      '« Tu dois absolument me raconter chaque détail maintenant ! »',
    ],
    correctIndex: 0,
    feedback: 'Magnifique ! Tes mots réparent son estime de soi et cassent son isolement avec douceur.',
  },
  {
    id: 'mec-4',
    contextLabel: 'Mots qui Guérissent · Accompagner sans forcer (Pages 8 & 9)',
    scene: 'Tu vois qu’Inès n’ose pas aller voir la maîtresse toute seule pour parler des rumeurs qui la blessent.',
    options: [
      'Je lui dis : « Débrouille-toi, tu es assez grande ! »',
      'Je lui propose : « Si tu veux en parler à la maîtresse, je peux t’accompagner, on ira à deux. »',
      'Je crie l’histoire dans toute la cour pour que tout le monde l’entende',
    ],
    correctIndex: 1,
    feedback: 'C’est le geste parfait de l’Ambassadeur : proposer d’y aller à deux donne beaucoup de courage !',
  },
];

export const ALLIANCE_PLEDGE_ITEMS: AlliancePledgeItem[] = [
  {
    id: 'ma1',
    title: 'Je repère les pièges évidents ET discrets',
    detail: 'Je fais attention aux insultes, aux critiques, à la manipulation et à l’isolation sociale.',
  },
  {
    id: 'ma2',
    title: 'J’applique le Code d’Urgence en sécurité',
    detail: 'Risqué → j’alerte un adulte. Sûr → je dis « STOP, ce n’est pas drôle ! ». Dans tous les cas → je protège.',
  },
  {
    id: 'ma3',
    title: 'J’utilise les mots qui guérissent et l’empathie',
    detail: 'Je garde la porte de mon amitié ouverte et je forme l’Alliance avec les enseignants, parents et la communauté.',
  },
];
