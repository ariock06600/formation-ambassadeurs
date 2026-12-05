export interface PhysiquePage {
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

export interface EmergencyProtocolStep {
  step: number;
  title: string;
  detail: string;
  accent: 'rose' | 'amber' | 'emerald';
}

export interface RadarChallenge {
  id: string;
  situation: string;
  isBullyingAlert: boolean;
  explanation: string;
}

export interface AllyProtocolChallenge {
  id: string;
  contextLabel: string;
  scene: string;
  options: string[];
  correctIndex: number;
  feedback: string;
}

export interface MissionAccepteeItem {
  id: string;
  title: string;
  detail: string;
}

export const PHYSIQUE_PAGES: PhysiquePage[] = [
  {
    pageNumber: 1,
    title: 'Mission : Zéro Harcèlement',
    shortTitle: 'Carnet de Bord',
    subtitle: 'Le Carnet de Bord de l’Élève Ambassadeur contre le harcèlement physique',
    imageSrc: '/assets/physique/page-01.jpg',
    imageAlt:
      'Couverture officielle Mission : Zéro Harcèlement — Le Carnet de Bord de l’Élève Ambassadeur avec l’emblème doré et le tampon Confidentiel.',
    summary:
      'Ouvre ton Carnet de Bord d’Ambassadeur ! Ce mini-site t’apprend à repérer, comprendre et stopper le harcèlement physique à l’école, toujours en sécurité et sans jamais utiliser la violence.',
    keySecret:
      'À l’école, chaque élève a le droit de venir apprendre et jouer sans avoir peur d’être poussé, frappé ou menacé.',
    miniCheck: {
      question: 'Quel est le but de ce Carnet de Bord ?',
      options: [
        'Apprendre à se battre plus fort dans la cour',
        'Apprendre à repérer, comprendre et stopper le harcèlement physique à l’école',
        'Garder les problèmes secrets sans prévenir les adultes',
      ],
      correctIndex: 1,
      feedback: 'Exactement ! Ce carnet te donne les bons réflexes pour protéger ton école en sécurité.',
    },
  },
  {
    pageNumber: 2,
    title: 'Qui es-tu, Élève Ambassadeur ?',
    shortTitle: 'Protecteur, Allié, Guide',
    subtitle: 'Tes 3 missions clés pour une école calme et sûre',
    imageSrc: '/assets/physique/page-02.jpg',
    imageAlt:
      'Illustration des 3 rôles de l’élève ambassadeur : Un Protecteur, Un Allié et Un Guide.',
    summary:
      'En tant qu’Élève Ambassadeur, tu as trois beaux rôles : tu es un Protecteur qui veille au respect, un Allié qui ne laisse personne seul face au danger, et un Guide qui montre l’exemple de la non-violence.',
    keySecret:
      'Être un Guide, c’est montrer chaque jour par ton calme et ta gentillesse qu’on peut tout régler sans violence.',
    miniCheck: {
      question: 'Quels sont les 3 rôles de l’Élève Ambassadeur présentés sur cette page ?',
      options: [
        'Chef, surveillant et punisseur',
        'Protecteur, Allié et Guide',
        'Spectateur, silencieux et solitaire',
      ],
      correctIndex: 1,
      feedback: 'Bravo ! Protecteur, Allié et Guide : trois rôles super utiles pour toute l’école.',
    },
  },
  {
    pageNumber: 3,
    title: 'Identifier la Menace : L’Équation du Harcèlement',
    shortTitle: 'L’Équation',
    subtitle: 'Agressivité + Répétition + Intention = Harcèlement physique',
    imageSrc: '/assets/physique/page-03.jpg',
    imageAlt:
      'Schéma de l’Équation du Harcèlement : Agressivité + Répétition + Intention = Harcèlement Physique.',
    summary:
      'Comment reconnaître un vrai harcèlement physique ? Trois éléments s’additionnent : un geste violent (agressivité), qui arrive plusieurs fois (répétition), avec l’envie de faire peur ou de faire mal (intention).',
    keySecret:
      'Le harcèlement touche souvent les élèves les plus isolés ou fragiles. Ton rôle est de repérer cette équation très tôt pour alerter vite.',
    miniCheck: {
      question: 'Quels sont les 3 éléments de l’Équation du Harcèlement physique ?',
      options: [
        'Agressivité + Répétition + Intention de blesser ou d’intimider',
        'Un petit accident involontaire arrivé une seule fois',
        'Une partie de ballon où deux équipes veulent gagner',
      ],
      correctIndex: 0,
      feedback: 'Parfait ! Quand violence, répétition et envie de nuire se combinent, c’est du harcèlement physique.',
    },
  },
  {
    pageNumber: 4,
    title: 'Le Radar des Comportements',
    shortTitle: 'Le Radar',
    subtitle: 'Les 4 signaux importants à surveiller dans la cour et les couloirs',
    imageSrc: '/assets/physique/page-04.jpg',
    imageAlt:
      'Le Radar des Comportements : Actions Directes, Intimidation & Menaces, Espace Personnel et Force du Nombre.',
    summary:
      'Ton radar surveille 4 comportements : les coups et bousculades (Actions Directes), les gestes ou paroles qui font peur (Intimidation), le vol ou la casse d’affaires (Espace Personnel) et un groupe qui s’attaque à un seul élève (Force du Nombre).',
    keySecret:
      'Même sans toucher quelqu’un, menacer avec un geste agressif ou voler son sac crée de la peur : il faut le signaler !',
    miniCheck: {
      question: 'Si plusieurs élèves encerclent un seul camarade ou volent sa trousse chaque jour, que dit ton Radar ?',
      options: [
        'Ce n’est pas grave tant qu’il n’y a pas de gifle',
        'Ce sont des signaux du Radar (Force du Nombre / Espace Personnel) à signaler',
        'C’est une blague normale de récréation',
      ],
      correctIndex: 1,
      feedback: 'Exactement ! Les menaces, vols d’affaires et agressions en groupe font partie du harcèlement physique.',
    },
  },
  {
    pageNumber: 5,
    title: 'L’Onde de Choc : Les Dégâts du Harcèlement',
    shortTitle: 'L’Onde de Choc',
    subtitle: 'La victime, les témoins et toute l’école sont touchés',
    imageSrc: '/assets/physique/page-05.jpg',
    imageAlt:
      'Cercles concentriques de l’Onde de Choc : La Victime au centre, puis Les Témoins, puis L’École et la Société.',
    summary:
      'Comme une vague dans l’eau, le harcèlement touche tout le monde : la victime a mal dans son corps, les témoins ont peur et se sentent impuissants, et toute l’école perd le calme nécessaire pour bien apprendre.',
    keySecret:
      'Le harcèlement ne blesse pas qu’une seule personne : il abîme l’équilibre et la joie de toute l’école.',
    miniCheck: {
      question: 'Qui subit les conséquences du harcèlement à l’école ?',
      options: [
        'Uniquement la victime',
        'La victime, mais aussi les témoins et toute la vie de l’école',
        'Personne si les adultes ne le voient pas',
      ],
      correctIndex: 1,
      feedback: 'Oui ! En stoppant le harcèlement, on protège la victime, les témoins et toute l’école.',
    },
  },
  {
    pageNumber: 6,
    title: 'Les Blessures Invisibles',
    shortTitle: 'L’Iceberg',
    subtitle: 'Ce que tout le monde voit… et ce qui est caché à l’intérieur',
    imageSrc: '/assets/physique/page-06.jpg',
    imageAlt:
      'Iceberg des Blessures Invisibles : au-dessus les bleus et notes qui baissent ; en dessous la peur, la perte de confiance et l’isolement.',
    summary:
      'Comme un iceberg, les bleus ou les notes qui baissent sont juste la partie visible. À l’intérieur, la victime peut cacher une grande tristesse, une perte de confiance en elle et l’envie de rester isolée par peur.',
    keySecret:
      'Un camarade qui s’isole tout à coup ou qui a peur de venir à l’école cache peut-être une blessure invisible.',
    miniCheck: {
      question: 'Qu’est-ce qui se cache souvent sous la surface de l’iceberg chez une victime ?',
      options: [
        'De la peur, une perte de confiance en soi et de l’isolement',
        'Uniquement une petite égratignure au genou',
        'L’envie de faire plus de sport',
      ],
      correctIndex: 0,
      feedback: 'Bravo ! Savoir repérer ces blessures invisibles t’aide à tendre la main au bon moment.',
    },
  },
  {
    pageNumber: 7,
    title: 'Tes 4 Super-Pouvoirs (Le Kit d’Action)',
    shortTitle: 'Le Kit d’Action',
    subtitle: 'Sensibilisation, Intervention sécurisée, Soutien et Non-Violence',
    imageSrc: '/assets/physique/page-07.jpg',
    imageAlt:
      'Les 4 Super-Pouvoirs du Kit d’Action : La Sensibilisation, L’Intervention, Le Soutien et La Non-Violence.',
    summary:
      'Voici ton Kit d’Action : expliquer le respect autour de toi (Sensibilisation), agir en sécurité sans te mettre en danger (Intervention), offrir ton amitié et guider vers un adulte (Soutien), et choisir le calme (Non-Violence).',
    keySecret:
      'N’oublie jamais : intervenir en sécurité veut dire protéger la victime sans te battre et sans risquer d’être blessé.',
    miniCheck: {
      question: 'Comment utiliser ton super-pouvoir d’Intervention si tu vois une agression ?',
      options: [
        'En te jetant dans la bagarre tout seul',
        'De manière sécurisée, sans te mettre en danger, et en prévenant un adulte',
        'En filmant la scène pour la montrer aux autres',
      ],
      correctIndex: 1,
      feedback: 'Super ! Ta sécurité passe toujours en premier : on protège sans se mettre en danger.',
    },
  },
  {
    pageNumber: 8,
    title: 'Le Protocole d’Urgence : Comment Réagir ?',
    shortTitle: 'Protocole 1-2-3',
    subtitle: 'Les 3 réflexes si tu vois une agression physique',
    imageSrc: '/assets/physique/page-08.jpg',
    imageAlt:
      'Protocole d’Urgence en 3 étapes : 1. Évaluer & Sécuriser, 2. Alerter Immédiatement, 3. Protéger & Accompagner, avec la Règle d’Or.',
    summary:
      'Si tu es témoin d’une agression, suis le protocole 1-2-3 : 1) Évalue et reste en sécurité (ne te bats pas). 2) Cours alerter immédiatement un adulte de confiance. 3) Une fois l’adulte prévenu, reste avec la victime pour la rassurer.',
    keySecret:
      'RÈGLE D’OR : On ne combat jamais la violence par la violence.',
    miniCheck: {
      question: 'Quel est le bon ordre du Protocole d’Urgence si tu vois une agression ?',
      options: [
        'Se battre, partir vite, ne rien dire',
        '1. Évaluer & Sécuriser → 2. Alerter un adulte tout de suite → 3. Protéger & Accompagner la victime',
        'Attendre la fin de la semaine pour voir si ça s’arrête',
      ],
      correctIndex: 1,
      feedback: 'Impeccable ! Tu connais par cœur le Protocole d’Urgence 1-2-3 et sa Règle d’Or.',
    },
  },
  {
    pageNumber: 9,
    title: 'Le Pouvoir du Soutien : Comment être un vrai Allié',
    shortTitle: 'Être un Allié',
    subtitle: 'Les mots qui rassurent et les gestes qui brisent l’isolement',
    imageSrc: '/assets/physique/page-09.jpg',
    imageAlt:
      'Page 9 : Que dire ? (Tu n’es pas seul(e), Ce n’est pas de ta faute, Viens avec moi voir un adulte) et Que faire ? (Briser l’isolement, Écouter, Encourager).',
    summary:
      'Trois phrases changent tout pour un camarade harcelé : « Tu n’es pas seul(e), je suis là », « Ce qui t’arrive n’est pas de ta faute » et « Viens avec moi, on va en parler à un adulte ». Ensuite, invite-le à jouer avec ton groupe et écoute-le sans juger.',
    keySecret:
      'Un simple « Viens jouer avec nous à la récré » peut briser la solitude et redonner le sourire à un camarade !',
    miniCheck: {
      question: 'Quelle phrase est celle d’un vrai Allié envers un élève qui vient d’être embêté ?',
      options: [
        '« C’est un peu de ta faute si tu ne te défends pas. »',
        '« Tu n’es pas seul(e), je suis là. Viens avec moi, on va en parler à un adulte. »',
        '« Laisse tomber, n’en parle à personne. »',
      ],
      correctIndex: 1,
      feedback: 'Magnifique ! Tu rassures ton camarade et tu l’accompagnes vers un adulte de confiance.',
    },
  },
  {
    pageNumber: 10,
    title: 'MISSION ACCEPTÉE !',
    shortTitle: 'Mission Acceptée',
    subtitle: 'Tes 3 engagements officiels dans le Carnet de Bord',
    imageSrc: '/assets/physique/page-10.jpg',
    imageAlt:
      'Page 10 Mission Acceptée : les 3 engagements de l’élève ambassadeur (ouvrir l’œil, tendre la main, ne jamais garder le silence).',
    summary:
      'Stopper le harcèlement physique est un travail d’équipe entre élèves, professeurs et parents… et tout commence avec toi ! Coche tes 3 engagements : ouvrir l’œil, tendre la main à ceux qui sont isolés, et ne jamais garder le silence face à la violence.',
    keySecret:
      'En signant ton Carnet de Bord dans l’onglet « Radar & Protocole », tu valides ta Mission Zéro Harcèlement !',
    miniCheck: {
      question: 'Quel est le 3e grand engagement de la page Mission Acceptée ?',
      options: [
        'Ne jamais garder le silence face à la violence',
        'Tout régler seul sans les professeurs ni les parents',
        'Regarder ailleurs quand un élève est isolé',
      ],
      correctIndex: 0,
      feedback: 'Bravo Ambassadeur ! File signer ton Carnet de Bord dans l’onglet « Radar & Protocole » !',
    },
  },
];

export const EMERGENCY_PROTOCOL_STEPS: EmergencyProtocolStep[] = [
  {
    step: 1,
    title: 'Évaluer & Sécuriser',
    detail: 'Ne te mets jamais en danger physique. N’essaie jamais de te battre contre les agresseurs.',
    accent: 'rose',
  },
  {
    step: 2,
    title: 'Alerter Immédiatement',
    detail: 'Signale l’incident tout de suite. Cours chercher un adulte de confiance (maître, maîtresse, surveillant, directeur).',
    accent: 'amber',
  },
  {
    step: 3,
    title: 'Protéger & Accompagner',
    detail: 'Une fois l’adulte prévenu, reste près de la victime pour la rassurer et ne la laisse pas seule.',
    accent: 'emerald',
  },
];

export const RADAR_CHALLENGES: RadarChallenge[] = [
  {
    id: 'rad-1',
    situation:
      'Trois fois cette semaine, un grand bouscule exprès Léo dans les escaliers en riant pour faire tomber ses cahiers.',
    isBullyingAlert: true,
    explanation:
      'Alerte Radar ! Il y a agressivité physique + répétition + intention de nuire : c’est du harcèlement physique à signaler à un adulte.',
  },
  {
    id: 'rad-2',
    situation:
      'Pendant une partie de foot, Maya court vite et heurte sans faire exprès l’épaule d’Inès. Elle s’arrête aussitôt pour s’excuser et l’aider à se relever.',
    isBullyingAlert: false,
    explanation:
      'Accident isolé ! Il n’y a ni intention de faire mal ni répétition, et Maya répare tout de suite son geste.',
  },
  {
    id: 'rad-3',
    situation:
      'À chaque récréation, un petit groupe encercle Adam près du mur, lui prend sa casquette et menace de le frapper s’il le dit à la maîtresse.',
    isBullyingAlert: true,
    explanation:
      'Alerte Radar ! Force du nombre, vol d’affaires (Espace Personnel) et menaces : il faut prévenir un adulte immédiatement.',
  },
  {
    id: 'rad-4',
    situation:
      'Deux amis se disputent une seule fois sur une règle de billes, puis utilisent le message Girafe pour trouver un accord calme.',
    isBullyingAlert: false,
    explanation:
      'Conflit ponctuel ! C’est un désaccord sans violence ni harcèlement répété, réglé calmement.',
  },
];

export const ALLY_PROTOCOL_CHALLENGES: AllyProtocolChallenge[] = [
  {
    id: 'ally-1',
    contextLabel: 'Protocole d’Urgence · Étapes 1 & 2',
    scene: 'Tu vois deux élèves plus grands pousser violemment un camarade contre le grillage de la cour.',
    options: [
      'Je me jette au milieu pour les repousser avec les poings.',
      'Je reste en sécurité et je cours immédiatement chercher le surveillant ou la maîtresse.',
      'Je fais semblant de ne rien voir pour ne pas avoir d’ennuis.',
    ],
    correctIndex: 1,
    feedback: 'Parfait ! Tu respectes la Règle d’Or (pas de violence) et tu alertes tout de suite un adulte.',
  },
  {
    id: 'ally-2',
    contextLabel: 'Le Pouvoir du Soutien · Que dire ?',
    scene: 'Un camarade vient de se faire prendre sa trousse et pleure tout seul sur un banc.',
    options: [
      '« Pourquoi tu te laisses faire aussi ? »',
      '« Tu n’es pas seul(e), je suis là. Ce qui t’arrive n’est pas de ta faute. »',
      '« Oublie ça, viens plutôt jouer sans rien dire à personne. »',
    ],
    correctIndex: 1,
    feedback: 'Bravo ! Ces deux phrases d’Allié rassurent ton camarade et enlèvent sa culpabilité.',
  },
  {
    id: 'ally-3',
    contextLabel: 'Briser l’isolement · Que faire ?',
    scene: 'Depuis plusieurs jours, une élève victime de moqueries et de bousculades reste cachée seule sous le préau.',
    options: [
      'Je vais la voir gentiment, je l’écoute sans la juger et je lui propose de jouer avec mon groupe.',
      'Je la laisse seule pour ne pas la déranger.',
      'Je dis à tout le monde en classe ce qui lui est arrivé.',
    ],
    correctIndex: 0,
    feedback: 'Super Allié ! Briser l’isolement avec bienveillance redonne force et sécurité à ton camarade.',
  },
  {
    id: 'ally-4',
    contextLabel: 'Protocole d’Urgence · Étape 3',
    scene: 'La directrice vient d’intervenir pour stopper une bousculade répétée. La victime tremble encore un peu.',
    options: [
      'Je pars vite raconter la bagarre à mes copains.',
      'Je reste à côté de la victime pour l’accompagner et la rassurer.',
      'Je vais crier après les agresseurs pour me venger.',
    ],
    correctIndex: 1,
    feedback: 'Excellent ! Après l’alerte, rester avec la victime montre qu’elle peut compter sur ses camarades.',
  },
];

export const MISSION_ACCEPTEE_ITEMS: MissionAccepteeItem[] = [
  {
    id: 'p1',
    title: 'Je m’engage à ouvrir l’œil pour repérer les comportements agressifs.',
    detail: 'Je sais reconnaître les coups, menaces, vols d’affaires et agressions en groupe.',
  },
  {
    id: 'p2',
    title: 'Je m’engage à tendre la main à ceux qui sont isolés.',
    detail: 'J’invite les camarades seuls à rejoindre notre jeu et je les écoute sans les juger.',
  },
  {
    id: 'p3',
    title: 'Je m’engage à ne jamais garder le silence face à la violence.',
    detail: 'Sans jamais me battre, je préviens toujours un adulte de confiance ou le 3018.',
  },
];
