export interface GuidePage {
  pageNumber: number;
  imageSrc: string;
  imageAlt: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  summary: string;
  keySecret: string;
  miniCheck: {
    question: string;
    options: string[];
    correctIndex: number;
    feedback: string;
  };
}

export interface ChacalGirafeQuestion {
  id: string;
  phrase: string;
  context: string;
  answer: 'chacal' | 'girafe';
  explanation: string;
}

export interface IcebergEmotion {
  id: string;
  emotion: string;
  surfaceClue: string;
  needs: string[];
  correctTreasure: string;
  explanation: string;
}

export interface SimulatorSituation {
  id: string;
  title: string;
  scene: string;
  chacalPhrase: string;
  steps: {
    observation: { options: string[]; correctIndex: number };
    emotion: { options: string[]; correctIndex: number };
    besoin: { options: string[]; correctIndex: number };
    demande: { options: string[]; correctIndex: number };
  };
  finalPraise: string;
}

export interface ListeningChallenge {
  id: string;
  mode: 'echo' | 'detective';
  modeLabel: string;
  friendSays: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const GUIDE_PAGES: GuidePage[] = [
  {
    pageNumber: 1,
    imageSrc: '/assets/pages/page-01.jpg',
    imageAlt: 'Page 1 : Couverture Le Secret de la Girafe avec une girafe tenant une loupe devant un cœur lumineux',
    shortTitle: 'Le super-pouvoir',
    title: 'Le Secret de la Girafe',
    subtitle: 'Ton guide pour te faire comprendre sans crier',
    summary:
      'Quand tout le monde crie, personne ne s’entend vraiment. La Girafe a un super-pouvoir : elle écoute avec son cœur pour ramener le calme et le respect.',
    keySecret: 'On peut dire ce qu’on ressent avec force, sans jamais avoir besoin de crier ni d’insulter.',
    miniCheck: {
      question: 'Quel est le super-pouvoir de la Girafe ?',
      options: [
        'Crier plus fort que les autres',
        'Se faire comprendre et écouter avec le cœur',
        'Ne jamais rien dire du tout',
      ],
      correctIndex: 1,
      feedback: 'Exactement ! La Girafe parle avec son cœur pour trouver la paix et la compréhension.',
    },
  },
  {
    pageNumber: 2,
    imageSrc: '/assets/pages/page-02.jpg',
    imageAlt: 'Page 2 : Deux enfants qui se disputent un ballon dans la cour, avec le tampon du Chacal',
    shortTitle: 'Quand on s’énerve',
    title: 'Que se passe-t-il quand on s’énerve ?',
    subtitle: 'Dans la cour, les mots qui piquent mettent de l’huile sur le feu',
    summary:
      'Dire « Tu es nul ! Tu prends toujours mes affaires ! », c’est parler comme un Chacal. Ça juge et ça accuse. En face, l’autre enfant a envie de se bagarrer ou de fuir.',
    keySecret: 'Les accusations et les mots comme « toujours » ou « jamais » bloquent la discussion.',
    miniCheck: {
      question: 'Que se passe-t-il souvent quand on parle comme un Chacal ?',
      options: [
        'L’autre a envie de se disputer ou de partir',
        'Tout le monde devient vite ami',
        'Le problème se règle tout seul',
      ],
      correctIndex: 0,
      feedback: 'Bien vu ! Quand on accuse quelqu’un, il se sent attaqué et ne peut plus nous écouter.',
    },
  },
  {
    pageNumber: 3,
    imageSrc: '/assets/pages/page-03.jpg',
    imageAlt: 'Page 3 : Comparaison entre les deux animaux totems, Le Chacal et La Girafe',
    shortTitle: 'Chacal ou Girafe ?',
    title: 'Choisis ton animal totem',
    subtitle: 'Deux façons très différentes de parler aux autres',
    summary:
      'Le Chacal critique, donne des ordres et provoque des cris. La Girafe a le plus grand cœur des animaux terrestres : elle dit « Je me sens... » et « J’ai besoin de... » pour trouver des solutions.',
    keySecret: 'Dire « Je » au lieu d’attaquer avec « Tu es... », c’est le premier pas de la Girafe.',
    miniCheck: {
      question: 'Quelle phrase ressemble à celle d’une Girafe ?',
      options: [
        '« Tu es méchant, tais-toi ! »',
        '« Je me sens triste, j’ai besoin qu’on m’écoute. »',
        '« Tu ne comprends jamais rien ! »',
      ],
      correctIndex: 1,
      feedback: 'Bravo ! La Girafe parle de ce qu’elle ressent et de ce dont elle a besoin.',
    },
  },
  {
    pageNumber: 4,
    imageSrc: '/assets/pages/page-04.jpg',
    imageAlt: 'Page 4 : La boussole des 6 émotions : Joie, Colère, Peur, Tristesse, Fierté, Surprise',
    shortTitle: 'Les émotions SMS',
    title: 'Tes émotions sont des messages secrets',
    subtitle: 'La boussole des 6 grandes émotions',
    summary:
      'Joie, colère, peur, tristesse, fierté ou surprise : toutes les émotions sont normales. C’est comme un SMS que ton corps t’envoie pour te prévenir de ce qui se passe en toi.',
    keySecret: 'Règle d’or : une émotion n’est ni bonne ni mauvaise. Elle te donne une information utile !',
    miniCheck: {
      question: 'Est-ce qu’avoir de la colère ou de la peur fait de toi un mauvais élève ?',
      options: [
        'Oui, il faut toujours cacher ses émotions',
        'Non, une émotion n’est ni bonne ni mauvaise : c’est un message',
        'Seulement si on est en CM2',
      ],
      correctIndex: 1,
      feedback: 'Tout juste ! Toutes tes émotions ont le droit d’exister. L’important, c’est comment tu les exprimes.',
    },
  },
  {
    pageNumber: 5,
    imageSrc: '/assets/pages/page-05.jpg',
    imageAlt: 'Page 5 : L’iceberg des besoins cachés sous les émotions avec des coffres au trésor sous l’eau',
    shortTitle: 'L’iceberg des besoins',
    title: 'Le trésor caché sous l’eau',
    subtitle: 'Sous chaque émotion se cache un besoin important',
    summary:
      'Comme un iceberg, on voit seulement l’émotion à la surface. En dessous se cache ton besoin : sous la colère, le besoin de respect ; sous la tristesse, le réconfort ; sous la peur, la sécurité ; sous la joie, le partage.',
    keySecret: 'Une émotion difficile veut souvent dire : « J’ai un besoin important qui n’est pas rempli ! »',
    miniCheck: {
      question: 'Quel trésor (besoin) se cache souvent sous la peur ?',
      options: [
        'Le besoin de sécurité et de confiance',
        'Le besoin de crier très fort',
        'Le besoin d’être tout seul pour toujours',
      ],
      correctIndex: 0,
      feedback: 'Super ! Quand on a peur, on a surtout besoin de sécurité et de confiance.',
    },
  },
  {
    pageNumber: 6,
    imageSrc: '/assets/pages/page-06.jpg',
    imageAlt: 'Page 6 : Les 4 marches puzzle de la formule magique Girafe : Quand tu, Je me sens, Parce que j’ai besoin de, Peux-tu',
    shortTitle: 'La formule en 4 étapes',
    title: 'La formule magique en 4 étapes',
    subtitle: '4 marches simples pour construire ta phrase Girafe',
    summary:
      '1. Quand tu... (je dis les faits, sans juger). 2. Je me sens... (je nomme mon émotion). 3. Parce que j’ai besoin de... (je révèle mon trésor). 4. Peux-tu... ? (je fais une demande claire et polie).',
    keySecret: 'Observation → Émotion → Besoin → Demande : voilà la recette secrète de la Girafe !',
    miniCheck: {
      question: 'Que fait-on à l’étape 4 (« Peux-tu... ? ») ?',
      options: [
        'On donne un ordre sévère',
        'On fait une demande précise et positive',
        'On rappelle toutes les fautes de la semaine dernière',
      ],
      correctIndex: 1,
      feedback: 'Parfait ! Une demande positive aide l’autre à savoir exactement quoi faire.',
    },
  },
  {
    pageNumber: 7,
    imageSrc: '/assets/pages/page-07.jpg',
    imageAlt: 'Page 7 : L’histoire du ballon résolue grâce aux 4 étapes de la méthode Girafe',
    shortTitle: 'L’histoire du ballon',
    title: 'La méthode Girafe en action !',
    subtitle: 'Comment récupérer son ballon sans bagarre',
    summary:
      'Au lieu de crier « Tu es nul ! », l’enfant dit : « Quand tu as pris mon ballon sans demander, j’ai été en colère parce que j’ai besoin de respect. Peux-tu me le rendre s’il te plaît ? »',
    keySecret: 'Quand l’autre enfant ne se sent pas attaqué, il a beaucoup plus envie d’écouter et de rendre le ballon.',
    miniCheck: {
      question: 'Pourquoi la phrase Girafe fonctionne-t-elle mieux pour récupérer le ballon ?',
      options: [
        'Parce qu’elle fait peur à l’autre enfant',
        'Parce que l’autre ne se sent pas insulté et peut écouter',
        'Parce qu’elle est très compliquée',
      ],
      correctIndex: 1,
      feedback: 'Exact ! Sans attaque, l’autre peut comprendre ton point de vue et coopérer.',
    },
  },
  {
    pageNumber: 8,
    imageSrc: '/assets/pages/page-08.jpg',
    imageAlt: 'Page 8 : Le simulateur d’entraînement avec 3 situations pour transformer le Chacal en Girafe',
    shortTitle: 'Le simulateur',
    title: 'À toi de jouer : le simulateur !',
    subtitle: '3 situations de la cour à transformer en phrases Girafe',
    summary:
      'On se moque de ta tenue, on te coupe la parole, ou on te pousse dans le rang ? Tu peux t’entraîner à transformer chaque phrase Chacal en phrase Girafe dans notre Atelier !',
    keySecret: 'Plus tu t’entraînes au calme, plus le réflexe Girafe vient vite quand tu es énervé.',
    miniCheck: {
      question: 'On te pousse dans le rang. Quelle réponse utilise la méthode Girafe ?',
      options: [
        '« Tu es méchant, tu me pousses toujours ! »',
        '« Quand tu m’as poussé, j’ai eu mal et j’ai été en colère. J’ai besoin de respect, peux-tu faire attention ? »',
        'Le pousser encore plus fort',
      ],
      correctIndex: 1,
      feedback: 'Champion ! Tu décris ce qui s’est passé, ton émotion, ton besoin et une demande claire.',
    },
  },
  {
    pageNumber: 9,
    imageSrc: '/assets/pages/page-09.jpg',
    imageAlt: 'Page 9 : Le niveau bonus avec les oreilles de Girafe, le Jeu de l’Écho et le Détective',
    shortTitle: 'Oreilles de Girafe',
    title: 'Le niveau bonus : les oreilles de Girafe',
    subtitle: 'Savoir écouter, c’est la moitié de la magie !',
    summary:
      'Avec le Jeu de l’Écho, tu reformules ce que ton camarade vient de dire (« Si j’ai bien compris... »). Avec le Détective, tu l’aides à deviner son besoin caché (« Tu es triste parce que tu voudrais jouer avec nous ? »).',
    keySecret: 'Écouter sans couper la parole montre à l’autre qu’il compte vraiment.',
    miniCheck: {
      question: 'À quoi sert le « Jeu de l’Écho » ?',
      options: [
        'À répéter en se moquant de la voix de l’autre',
        'À reformuler avec ses mots pour montrer qu’on a bien écouté',
        'À crier dans le gymnase',
      ],
      correctIndex: 1,
      feedback: 'Bravo ! Reformuler rassure ton camarade : il sait que tu l’as vraiment écouté.',
    },
  },
  {
    pageNumber: 10,
    imageSrc: '/assets/pages/page-10.jpg',
    imageAlt: 'Page 10 : Les 3 engagements Girafe pour une cour apaisée et le rappel sécurité face au harcèlement avec le numéro 3018',
    shortTitle: '3 engagements & 3018',
    title: 'Tes 3 engagements et la règle de sécurité',
    subtitle: 'Pour une cour apaisée — et savoir demander de l’aide',
    summary:
      '1. J’écoute sans couper la parole. 2. Je dis ce que je ressens sans insulter. 3. Je demande poliment au lieu de donner des ordres. Et n’oublie jamais : face au harcèlement ou à la violence, la Girafe va TOUJOURS chercher un adulte !',
    keySecret: 'Face au harcèlement ou à la violence, on prévient un adulte de confiance ou on appelle le 3018. Tu n’es jamais seul !',
    miniCheck: {
      question: 'Que doit faire la Girafe face au harcèlement répété ou à la violence ?',
      options: [
        'Tout garder secret et ne rien dire',
        'Aller chercher de l’aide auprès d’un adulte de confiance ou appeler le 3018',
        'Répondre par des insultes',
      ],
      correctIndex: 1,
      feedback: 'C’est essentiel ! La méthode Girafe ne remplace jamais les adultes face au harcèlement ou à la violence.',
    },
  },
];

export const CHACAL_GIRAFE_QUESTIONS: ChacalGirafeQuestion[] = [
  {
    id: 'cg-1',
    phrase: '« Tu es nul ! Tu prends toujours mes affaires ! »',
    context: 'Dans la cour de récréation',
    answer: 'chacal',
    explanation: 'C’est un Chacal : il y a une insulte (« nul ») et le mot « toujours » qui accuse.',
  },
  {
    id: 'cg-2',
    phrase: '« Quand tu me coupes la parole, je me sens frustré parce que j’ai besoin d’être écouté. »',
    context: 'Pendant un travail de groupe',
    answer: 'girafe',
    explanation: 'C’est une Girafe ! Elle explique calmement les faits, son émotion et son besoin.',
  },
  {
    id: 'cg-3',
    phrase: '« Pousse-toi de là tout de suite, c’est ma place ! »',
    context: 'Dans le rang de la cantine',
    answer: 'chacal',
    explanation: 'C’est un Chacal : il donne un ordre brutal au lieu de faire une demande polie.',
  },
  {
    id: 'cg-4',
    phrase: '« J’ai peur quand on court dans le couloir. Peux-tu marcher à côté de moi ? »',
    context: 'En sortant de la classe',
    answer: 'girafe',
    explanation: 'C’est une Girafe ! Elle nomme sa peur et propose une demande claire et positive.',
  },
  {
    id: 'cg-5',
    phrase: '« De toute façon, tu ne prêtes jamais rien, t’es trop égoïste ! »',
    context: 'En cours d’arts plastiques',
    answer: 'chacal',
    explanation: 'C’est un Chacal : il colle une étiquette (« égoïste ») et dit « jamais ».',
  },
  {
    id: 'cg-6',
    phrase: '« Si j’ai bien compris, tu es triste parce que tu voulais jouer avec nous ? »',
    context: 'Sur le banc de la cour',
    answer: 'girafe',
    explanation: 'C’est une Girafe avec ses grandes oreilles ! Elle écoute et devine le besoin de son camarade.',
  },
];

export const ICEBERG_EMOTIONS: IcebergEmotion[] = [
  {
    id: 'colere',
    emotion: 'Colère',
    surfaceClue: 'Poings serrés, joues rouges, envie de crier',
    needs: ['Respect', 'Être écouté'],
    correctTreasure: 'Respect & Être écouté',
    explanation: 'Sous la colère se cache souvent un grand besoin de respect ou d’être vraiment écouté.',
  },
  {
    id: 'tristesse',
    emotion: 'Tristesse',
    surfaceClue: 'Gorge serrée, larmes, regard baissé',
    needs: ['Réconfort', 'Présence'],
    correctTreasure: 'Réconfort & Présence',
    explanation: 'Sous la tristesse se cache un besoin de réconfort, de douceur et de présence.',
  },
  {
    id: 'peur',
    emotion: 'Peur',
    surfaceClue: 'Cœur qui bat vite, ventre noué, envie de reculer',
    needs: ['Sécurité', 'Confiance'],
    correctTreasure: 'Sécurité & Confiance',
    explanation: 'Sous la peur se cache un besoin de sécurité et de confiance pour se sentir protégé.',
  },
  {
    id: 'joie',
    emotion: 'Joie',
    surfaceClue: 'Grand sourire, énergie, envie de sauter',
    needs: ['Partage', 'Réussite'],
    correctTreasure: 'Partage & Réussite',
    explanation: 'Sous la joie se cache un besoin comblé de partage, de jeu et de réussite !',
  },
];

export const ICEBERG_TREASURE_CHOICES = [
  'Respect & Être écouté',
  'Réconfort & Présence',
  'Sécurité & Confiance',
  'Partage & Réussite',
];

export const SIMULATOR_SITUATIONS: SimulatorSituation[] = [
  {
    id: 'sim-tenue',
    title: 'Situation 1 : On se moque de ta tenue',
    scene: 'Un élève rit de ton pull devant d’autres camarades dans la cour.',
    chacalPhrase: '« T’es qu’un idiot ! Regarde-toi d’abord ! »',
    steps: {
      observation: {
        options: [
          'Quand tu te moques de mon pull devant les autres,',
          'Quand tu es super méchant comme d’habitude,',
        ],
        correctIndex: 0,
      },
      emotion: {
        options: [
          'je trouve que tu es nul',
          'je me sens blessé et en colère',
        ],
        correctIndex: 1,
      },
      besoin: {
        options: [
          'parce que j’ai besoin de respect.',
          'parce que tu dois te taire tout de suite.',
        ],
        correctIndex: 0,
      },
      demande: {
        options: [
          'Arrête ou je t’insulte !',
          'Peux-tu arrêter ces remarques sur mes vêtements ?',
        ],
        correctIndex: 1,
      },
    },
    finalPraise: 'Bravo ! Tu t’es défendu avec dignité et calme, sans tomber dans l’insulte.',
  },
  {
    id: 'sim-parole',
    title: 'Situation 2 : On te coupe la parole',
    scene: 'Tu racontais ton idée pour l’exposé, et un camarade parle par-dessus toi.',
    chacalPhrase: '« Tu m’écoutes jamais ! Tais-toi ! »',
    steps: {
      observation: {
        options: [
          'Quand tu ne m’écoutes jamais de ta vie,',
          'Quand tu me coupes la parole pendant que j’explique mon idée,',
        ],
        correctIndex: 1,
      },
      emotion: {
        options: [
          'je me sens agacé et un peu triste',
          'je pense que tu es pénible',
        ],
        correctIndex: 0,
      },
      besoin: {
        options: [
          'parce que j’ai besoin d’être écouté jusqu’au bout.',
          'parce que c’est moi le chef ici.',
        ],
        correctIndex: 0,
      },
      demande: {
        options: [
          'Peux-tu me laisser finir ma phrase, puis je t’écoute ?',
          'Ferme-la pendant que je parle !',
        ],
        correctIndex: 0,
      },
    },
    finalPraise: 'Super ! Tu montres que ton idée compte tout en promettant d’écouter ton camarade ensuite.',
  },
  {
    id: 'sim-rang',
    title: 'Situation 3 : On te pousse dans le rang',
    scene: 'En rentrant de récréation, quelqu’un te bouscule dans le rang.',
    chacalPhrase: '« Tu es méchant, tu me pousses toujours ! »',
    steps: {
      observation: {
        options: [
          'Quand tu m’as poussé dans le rang,',
          'Quand tu fais toujours exprès d’embêter tout le monde,',
        ],
        correctIndex: 0,
      },
      emotion: {
        options: [
          'j’ai eu mal et j’ai été en colère',
          'tu mérites une punition',
        ],
        correctIndex: 0,
      },
      besoin: {
        options: [
          'parce que j’ai besoin de respect et de sécurité.',
          'parce que tu ne regardes jamais devant toi.',
        ],
        correctIndex: 0,
      },
      demande: {
        options: [
          'Recule tout de suite !',
          'Peux-tu faire attention et garder un peu de place ?',
        ],
        correctIndex: 1,
      },
    },
    finalPraise: 'Magnifique ! C’est exactement la formule Girafe de la page 8 du livret.',
  },
];

export const LISTENING_CHALLENGES: ListeningChallenge[] = [
  {
    id: 'listen-1',
    mode: 'echo',
    modeLabel: 'Le Jeu de l’Écho',
    friendSays: '« J’en ai marre, personne ne me passe la balle pendant le foot ! »',
    question: 'Quelle réponse utilise le Jeu de l’Écho pour montrer que tu écoutes ?',
    options: [
      '« Bof, c’est parce que tu cours pas assez vite. »',
      '« Si j’ai bien compris, tu te sens frustré parce que tu voudrais toucher le ballon plus souvent ? »',
      '« Arrête de te plaindre, viens jouer ! »',
    ],
    correctIndex: 1,
    explanation: 'Avec « Si j’ai bien compris... », tu reformules ses mots. Ton camarade se sent vraiment compris !',
  },
  {
    id: 'listen-2',
    mode: 'detective',
    modeLabel: 'Le Détective',
    friendSays: '« Laissez-moi tranquille ! De toute façon vous rigolez tout le temps sans moi. »',
    question: 'Comme un Détective Girafe, quel besoin caché peux-tu deviner ?',
    options: [
      '« Tu te sens triste parce que tu as besoin de faire partie du groupe et de jouer avec nous ? »',
      '« Tu es juste de mauvaise humeur aujourd’hui. »',
      '« C’est pas vrai, on n’a rien fait ! »',
    ],
    correctIndex: 0,
    explanation: 'Bravo Détective ! Derrière sa colère se cachait un besoin de lien et de jouer avec le groupe.',
  },
  {
    id: 'listen-3',
    mode: 'echo',
    modeLabel: 'Oreilles de Girafe',
    friendSays: '« J’ai un peu peur de lire mon texte devant toute la classe tout à l’heure... »',
    question: 'Quelle réaction montre de vraies oreilles de Girafe ?',
    options: [
      '« C’est facile, tu fais exprès d’avoir peur ! »',
      '« Moi aussi hier j’ai eu 20/20 en poésie ! »',
      '« Tu as le trac avant de passer devant la classe. Est-ce que tu veux qu’on répète ensemble 2 minutes ? »',
    ],
    correctIndex: 2,
    explanation: 'Parfait ! Tu accueilles son émotion sans te moquer et tu proposes une aide bienveillante.',
  },
];

export const THREE_ENGAGEMENTS = [
  {
    id: 'eng-1',
    number: 1,
    text: 'J’écoute sans couper la parole.',
    detail: 'Je laisse mon camarade finir sa phrase avant de répondre.',
  },
  {
    id: 'eng-2',
    number: 2,
    text: 'Je dis ce que je ressens sans insulter.',
    detail: 'J’utilise « Je me sens... » au lieu de juger ou de me moquer.',
  },
  {
    id: 'eng-3',
    number: 3,
    text: 'Je demande poliment au lieu de donner des ordres.',
    detail: 'Je commence ma demande par « Peux-tu... ? » avec un ton calme.',
  },
];
