export interface VerbalPage {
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

export interface RadarWordType {
  id: string;
  title: string;
  mode: 'En face' | 'Dans le dos';
  description: string;
  accent: 'violet' | 'rose' | 'amber' | 'sky' | 'emerald';
}

export interface FaceOrBackChallenge {
  id: string;
  situation: string;
  isDirect: boolean;
  explanation: string;
}

export interface SilenceBreakerChallenge {
  id: string;
  contextLabel: string;
  scene: string;
  options: string[];
  correctIndex: number;
  feedback: string;
}

export interface TeamMissionItem {
  id: string;
  title: string;
  detail: string;
}

export const VERBAL_PAGES: VerbalPage[] = [
  {
    pageNumber: 1,
    title: 'Mission : Ambassadeur !',
    shortTitle: 'Guide Secret',
    subtitle: 'Ton guide secret pour vaincre le harcèlement verbal à l’école',
    imageSrc: '/assets/verbal/page-01.jpg',
    imageAlt:
      'Page 1 : Couverture Mission Ambassadeur — Ton guide secret pour vaincre le harcèlement verbal à l’école (CM1/CM2)',
    summary:
      'Bienvenue dans ta 5e mission secrète ! Ce guide t’apprend à repérer les mots qui blessent, à briser le piège du silence et à soutenir tes camarades avec toute l’équipe de l’école.',
    keySecret:
      'Les mots peuvent réparer ou faire très mal. En tant qu’Ambassadeur, tu deviens le gardien du respect dans la cour et en classe.',
    miniCheck: {
      question: 'Quel est l’objectif principal de ce guide secret ?',
      options: [
        'Apprendre à repérer et vaincre le harcèlement verbal à l’école',
        'Répondre aux insultes par des mots encore plus méchants',
        'Interdire aux élèves de discuter pendant la récréation',
      ],
      correctIndex: 0,
      feedback: 'Exactement ! Ce guide te donne des outils simples pour stopper les mots blessants.',
    },
  },
  {
    pageNumber: 2,
    title: 'Qu’est-ce que le harcèlement verbal ?',
    shortTitle: 'Mots = Armes',
    subtitle: 'Invisible sur la peau, mais tout aussi grave que les coups !',
    imageSrc: '/assets/verbal/page-02.jpg',
    imageAlt:
      'Page 2 : Balance comparant le mal physique et le mal verbal, avec les 3 critères : mots utilisés comme armes, comportements répétés, intention de faire mal',
    summary:
      'Sur la balance, le mal verbal pèse aussi lourd que le mal physique ! Même sans bleu ni bosse, on parle de harcèlement verbal quand des mots servent d’armes, se répètent et cherchent à faire mal.',
    keySecret:
      'Les 3 signes du harcèlement verbal : des mots utilisés comme des armes + des gestes ou paroles répétés + l’envie de blesser.',
    miniCheck: {
      question: 'Pourquoi le mal verbal est-il aussi grave que le mal physique ?',
      options: [
        'Parce qu’il ne dure jamais plus d’une minute',
        'Parce que même invisible, il blesse profondément le cœur quand il se répète',
        'Parce qu’il laisse toujours des bleus sur les bras',
      ],
      correctIndex: 1,
      feedback: 'Bravo ! Les blessures des mots ne se voient pas, mais elles font très mal à l’intérieur.',
    },
  },
  {
    pageNumber: 3,
    title: 'Le Radar des Mots Blessants',
    shortTitle: 'Radar 5 Mots',
    subtitle: 'Apprends à repérer les 5 formes du harcèlement verbal !',
    imageSrc: '/assets/verbal/page-03.jpg',
    imageAlt:
      'Page 3 : Le Radar des Mots Blessants divisé en 5 zones : Insulte, Moquerie, Diffamation, Menaces, Discrimination',
    summary:
      'Le Radar repère 5 types de mots qui blessent : l’Insulte (gros mots pour rabaisser), la Moquerie (ridiculiser), la Diffamation (fausses rumeurs), les Menaces (faire peur) et la Discrimination (rejeter une différence).',
    keySecret:
      'Connaître le nom des 5 mots blessants t’aide à réagir vite et à expliquer clairement la situation à un adulte.',
    miniCheck: {
      question: 'Inventer une fausse rumeur méchante sur un camarade, c’est…',
      options: [
        'Une simple blague sans importance',
        'De la diffamation (un mot blessant du Radar !)',
        'Un compliment déguisé',
      ],
      correctIndex: 1,
      feedback: 'Bien vu ! Lancer de fausses rumeurs pour faire du mal s’appelle la diffamation.',
    },
  },
  {
    pageNumber: 4,
    title: 'En face ou dans le dos ?',
    shortTitle: 'Face ou Dos',
    subtitle: 'L’Attaque Directe et le Poison Secret : deux façons de blesser',
    imageSrc: '/assets/verbal/page-04.jpg',
    imageAlt:
      'Page 4 : Le Carnet de Bord de l’Ambassadeur comparant L’Attaque Directe en face (insultes, menaces) et Le Poison Secret dans le dos (diffamation, moquerie, discrimination)',
    summary:
      'Le harcèlement verbal peut attaquer en face (insultes et menaces) ou agir comme un poison secret dans le dos (rumeurs, moqueries en chuchotant, rejet). Les deux font mal !',
    keySecret:
      'Un vrai Ambassadeur garde l’œil ouvert sur les deux : les mots dits en face ET les rumeurs qui circulent dans le dos.',
    miniCheck: {
      question: 'Que doit surveiller un Ambassadeur dans la cour ?',
      options: [
        'Seulement les insultes criées très fort',
        'Les deux : les attaques directes en face ET le poison secret dans le dos',
        'Uniquement ce qui se passe en dehors de l’école',
      ],
      correctIndex: 1,
      feedback: 'Parfait ! Les attaques en face et les rumeurs dans le dos blessent toutes les deux.',
    },
  },
  {
    pageNumber: 5,
    title: 'Les Blessures Invisibles',
    shortTitle: 'Iceberg Douleur',
    subtitle: 'Ce qui se voit n’est qu’une petite partie de la douleur',
    imageSrc: '/assets/verbal/page-05.jpg',
    imageAlt:
      'Page 5 : Iceberg des blessures invisibles — Au-dessus : isolement social et baisse des notes. En dessous : grande tristesse, inquiétude, détresse émotionnelle et perte de confiance en soi',
    summary:
      'Comme un iceberg, on voit parfois qu’un élève reste seul à la récréation ou que ses notes baissent. Mais sous l’eau, il peut cacher une grande tristesse, beaucoup d’inquiétude et une perte de confiance en soi.',
    keySecret:
      'Même si un camarade essaie de sourire, les mots méchants répétés peuvent cacher une grande peine à l’intérieur.',
    miniCheck: {
      question: 'Parmi ces signes, lequel est souvent invisible sous l’iceberg ?',
      options: [
        'La perte de confiance en soi et une grande tristesse cachée',
        'Un cahier oublié une seule fois à la maison',
        'Des lacets défaits dans la cour',
      ],
      correctIndex: 0,
      feedback: 'Exact ! La tristesse, l’inquiétude et le manque de confiance sont cachés sous la surface.',
    },
  },
  {
    pageNumber: 6,
    title: 'Le Piège du Silence',
    shortTitle: 'Piège Silence',
    subtitle: 'Quand les témoins se taisent, les dominos tombent !',
    imageSrc: '/assets/verbal/page-06.jpg',
    imageAlt:
      'Page 6 : Des dominos qui tombent — Acte de harcèlement verbal, puis le silence des témoins, jusqu’au grand domino de la Normalisation',
    summary:
      'Quand un élève subit des moqueries et que les témoins ne disent rien, les dominos tombent un par un. Si personne ne réagit, tout le monde finit par croire que c’est « normal » : c’est le piège du silence.',
    keySecret:
      'Briser le silence en demandant de l’aide à un adulte arrête la chute des dominos !',
    miniCheck: {
      question: 'Que se passe-t-il si les témoins restent toujours silencieux ?',
      options: [
        'Le harcèlement disparaît tout seul par magie',
        'Le harcèlement risque de sembler normal et de continuer',
        'Tout le monde devient meilleur ami immédiatement',
      ],
      correctIndex: 1,
      feedback: 'Bravo ! Parler à un adulte et ne pas laisser faire évite que le harcèlement devienne normal.',
    },
  },
  {
    pageNumber: 7,
    title: 'Tes 4 Super-Pouvoirs d’Ambassadeur',
    shortTitle: '4 Pouvoirs',
    subtitle: 'Sensibilisation, Intervention, Soutien et Promotion du Respect',
    imageSrc: '/assets/verbal/page-07.jpg',
    imageAlt:
      'Page 7 : Tes 4 Super-Pouvoirs d’Ambassadeur — Sensibilisation, Intervention, Soutien, Promotion du Respect',
    summary:
      'Tu possèdes 4 super-pouvoirs : expliquer aux autres pourquoi les mots blessent (Sensibilisation), protéger en sécurité et alerter (Intervention), offrir ton amitié (Soutien) et montrer l’exemple (Respect).',
    keySecret:
      'Chaque super-pouvoir compte : un geste gentil et un exemple de respect inspirent toute la classe.',
    miniCheck: {
      question: 'Quel super-pouvoir utilises-tu quand tu montres l’exemple avec tolérance et inclusion ?',
      options: [
        'La Promotion du Respect',
        'Le Piège du Silence',
        'La Diffamation',
      ],
      correctIndex: 0,
      feedback: 'Super ! Montrer le bon chemin au quotidien, c’est la Promotion du Respect.',
    },
  },
  {
    pageNumber: 8,
    title: 'Mission 1 : Intervenir en Sécurité',
    shortTitle: 'Mission 1',
    subtitle: 'Ne pas encourager, protéger si c’est sûr et alerter !',
    imageSrc: '/assets/verbal/page-08.jpg',
    imageAlt:
      'Page 8 : Mission 1 Comment intervenir en sécurité — 1. Ne pas encourager, 2. Protéger (dire Stop si en sécurité), 3. Alerter un adulte de confiance. Signaler ce n’est pas rapporter, c’est protéger',
    summary:
      'Face à des moqueries : 1) Ne ris pas et ne participe jamais. 2) Dis « Stop » calmement seulement si tu es en sécurité. 3) Préviens vite un Adulte de Confiance (maître, maîtresse, directeur).',
    keySecret:
      'Signaler pour sauver quelqu’un, ce n’est JAMAIS « rapporter » : c’est PROTÉGER !',
    miniCheck: {
      question: 'Prévenir le maître ou la directrice parce qu’un camarade se fait insulter tous les jours, c’est…',
      options: [
        'Rapporter pour embêter quelqu’un',
        'Protéger un camarade en difficulté',
        'Une mauvaise idée',
      ],
      correctIndex: 1,
      feedback: 'Bravo ! Retiens toujours cette règle : signaler pour aider quelqu’un, c’est PROTÉGER.',
    },
  },
  {
    pageNumber: 9,
    title: 'Mission 2 : Le Pouvoir du Soutien',
    shortTitle: 'Mission 2',
    subtitle: 'Vaincre l’isolement social avec des gestes simples',
    imageSrc: '/assets/verbal/page-09.jpg',
    imageAlt:
      'Page 9 : Mission 2 Le Pouvoir du Soutien — Deux enfants assis sur un banc avec 3 idées : proposer de jouer ensemble, écouter avec empathie sans juger, accompagner voir un adulte de confiance',
    summary:
      'Pour aider un camarade blessé par des mots : propose-lui de jouer ensemble à la récréation, écoute-le avec empathie sans le juger, et propose-lui de l’accompagner voir un adulte de confiance.',
    keySecret:
      'Une seule invitation à jouer ou une écoute bienveillante peut changer toute la journée d’un élève isolé.',
    miniCheck: {
      question: 'Quel geste aide vraiment un camarade qui reste seul après des moqueries ?',
      options: [
        'L’ignorer pour qu’il se débrouille',
        'Lui proposer de jouer ensemble et l’accompagner voir un adulte s’il le souhaite',
        'Répéter les moqueries devant lui pour rire',
      ],
      correctIndex: 1,
      feedback: 'C’est ça, le pouvoir du soutien ! L’amitié et l’écoute brisent la solitude.',
    },
  },
  {
    pageNumber: 10,
    title: 'L’Équipe Anti-Harcèlement : Tous Ensemble !',
    shortTitle: 'Tous Ensemble',
    subtitle: 'Élèves + Personnel Enseignant + Parents = Une école sûre',
    imageSrc: '/assets/verbal/page-10.jpg',
    imageAlt:
      'Page 10 : Puzzle à 3 pièces réunissant Les Élèves (Toi !), Le Personnel Enseignant et Les Parents — Es-tu prêt à relever la mission ?',
    summary:
      'Tu n’es pas seul pour mener cette mission ! Comme les 3 pièces d’un puzzle, les élèves, les enseignants et les parents travaillent ensemble avec empathie pour créer une école sûre et accueillante.',
    keySecret:
      'Avec de la sensibilisation, de l’éducation et de l’empathie, toute l’équipe crée une école où chacun se sent bien !',
    miniCheck: {
      question: 'Quelles sont les 3 pièces du puzzle de l’Équipe Anti-Harcèlement ?',
      options: [
        'Uniquement les élèves ambassadeurs tout seuls',
        'Les élèves, le personnel enseignant et les parents ensemble',
        'Seulement le directeur de l’école',
      ],
      correctIndex: 1,
      feedback: 'Félicitations ! Ensemble (élèves, enseignants et parents), nous sommes plus forts contre le harcèlement.',
    },
  },
];

export const RADAR_WORDS_TYPES: RadarWordType[] = [
  {
    id: 'insulte',
    title: 'L’Insulte',
    mode: 'En face',
    description: 'Des mots méchants ou des gros mots pour rabaisser un élève.',
    accent: 'violet',
  },
  {
    id: 'menaces',
    title: 'Les Menaces',
    mode: 'En face',
    description: 'Des mots utilisés pour faire peur (menacer de frapper ou de nuire).',
    accent: 'rose',
  },
  {
    id: 'moquerie',
    title: 'La Moquerie',
    mode: 'Dans le dos',
    description: 'Se moquer du physique, des habits, des notes ou des difficultés.',
    accent: 'amber',
  },
  {
    id: 'diffamation',
    title: 'La Diffamation',
    mode: 'Dans le dos',
    description: 'Inventer et répéter de fausses rumeurs blessantes sur quelqu’un.',
    accent: 'sky',
  },
  {
    id: 'discrimination',
    title: 'La Discrimination',
    mode: 'Dans le dos',
    description: 'Rejeter un camarade à cause d’une différence (origine, genre, religion…).',
    accent: 'emerald',
  },
];

export const FACE_OR_BACK_CHALLENGES: FaceOrBackChallenge[] = [
  {
    id: 'vfb-1',
    situation: 'Dans le couloir, un élève crie des gros mots directement devant Léo et lui dit : « Tu vas voir à la sortie ! »',
    isDirect: true,
    explanation: 'C’est une Attaque Directe (En face) : il y a des insultes et des menaces. Il faut alerter un adulte tout de suite !',
  },
  {
    id: 'vfb-2',
    situation: 'Pendant la récré, deux élèves chuchotent dans le dos de Maya pour faire courir une fausse rumeur sur elle.',
    isDirect: false,
    explanation: 'C’est le Poison Secret (Dans le dos) : la diffamation blesse même si la victime ne l’entend pas tout de suite.',
  },
  {
    id: 'vfb-3',
    situation: 'En classe, un groupe ricane discrètement derrière Adam à chaque fois qu’il lit à voix haute et refuse de s’asseoir près de lui.',
    isDirect: false,
    explanation: 'C’est le Poison Secret (Dans le dos) : la moquerie répétée et le rejet font perdre confiance en soi.',
  },
  {
    id: 'vfb-4',
    situation: 'Dans la cour, quelqu’un se met devant Nora et lui répète chaque matin qu’elle est « nulle » pour la faire pleurer.',
    isDirect: true,
    explanation: 'C’est une Attaque Directe (En face) : les insultes répétées sont utilisées comme des armes.',
  },
];

export const SILENCE_BREAKER_CHALLENGES: SilenceBreakerChallenge[] = [
  {
    id: 'vsb-1',
    contextLabel: 'Mission 1 · Ne pas encourager (Page 8)',
    scene: 'Un élève fait une blague très méchante sur les lunettes de Sami. Plusieurs enfants commencent à rire autour.',
    options: [
      'Je ris un petit peu pour faire comme le groupe',
      'Je ne ris pas, je ne participe pas, et je vais voir Sami pour lui montrer mon soutien',
      'Je filme la scène pour la montrer plus tard',
    ],
    correctIndex: 1,
    feedback: 'Bravo ! Ne pas rire retire tout son pouvoir à la moquerie et montre à Sami qu’il n’est pas seul.',
  },
  {
    id: 'vsb-2',
    contextLabel: 'Mission 1 · Protéger ≠ Rapporter (Page 8)',
    scene: 'Tu entends une rumeur blessante qui circule sur Lina depuis plusieurs jours. Elle n’ose plus venir à la cantine.',
    options: [
      'Je ne dis rien parce que j’ai peur qu’on dise que je rapporte',
      'Je répète la rumeur à mes amis pour savoir si c’est vrai',
      'Je préviens un adulte de confiance (maîtresse, maître ou directeur) pour protéger Lina',
    ],
    correctIndex: 2,
    feedback: 'Exact ! Signaler pour aider un camarade qui souffre, ce n’est pas rapporter : c’est PROTÉGER !',
  },
  {
    id: 'vsb-3',
    contextLabel: 'Mission 1 · Intervenir en sécurité (Page 8)',
    scene: 'Deux élèves plus grands menacent un petit de CE1 près du préau. Tu sens que c’est tendu.',
    options: [
      'Je vais chercher immédiatement un surveillant ou un enseignant sans me mettre en danger',
      'Je crie des insultes aux grands pour défendre le CE1',
      'Je m’en vais en espérant que ça s’arrête tout seul',
    ],
    correctIndex: 0,
    feedback: 'Super réflexe ! On intervient toujours en sécurité et on alerte vite un adulte de confiance.',
  },
  {
    id: 'vsb-4',
    contextLabel: 'Mission 2 · Le Pouvoir du Soutien (Page 9)',
    scene: 'Après s’être fait moquer par un groupe, Noah reste tout seul sur un banc et regarde ses chaussures.',
    options: [
      'Je lui dis « Ce n’est rien, oublie » et je retourne jouer sans lui',
      'Je m’assois près de lui, je l’écoute sans juger, je lui propose de jouer et d’aller voir un adulte ensemble',
      'Je lui demande pourquoi il ne s’est pas battu',
    ],
    correctIndex: 1,
    feedback: 'Magnifique ! Écouter avec empathie, inviter à jouer et accompagner voir un adulte vainc l’isolement.',
  },
];

export const TEAM_MISSION_ITEMS: TeamMissionItem[] = [
  {
    id: 'vm1',
    title: 'Je n’encourage jamais les mots blessants',
    detail: 'Je refuse de rire aux moqueries et je ne répète jamais une rumeur dans le dos d’un camarade.',
  },
  {
    id: 'vm2',
    title: 'Je brise le silence pour protéger',
    detail: 'Si je suis témoin de harcèlement verbal, je préviens un adulte de confiance : signaler, c’est protéger !',
  },
  {
    id: 'vm3',
    title: 'Je joue en équipe pour le respect',
    detail: 'J’offre mon soutien aux élèves isolés et j’agis avec les enseignants et les parents pour une école sûre.',
  },
];
