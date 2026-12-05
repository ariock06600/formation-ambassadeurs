export interface EcoutePage {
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

export interface SuperToolCard {
  number: number;
  title: string;
  subtitle: string;
  pageNumber: number;
  imageSrc: string;
  tip: string;
  accent: 'emerald' | 'sky' | 'amber' | 'rose';
}

export interface PorteChallenge {
  id: string;
  questionText: string;
  isOpenDoor: boolean;
  explanation: string;
}

export interface EmpathyScenarioChallenge {
  id: string;
  toolLabel: string;
  friendSays: string;
  options: string[];
  correctIndex: number;
  feedback: string;
}

export interface MissionChecklistItem {
  id: string;
  title: string;
  detail: string;
}

export const ECOUTE_PAGES: EcoutePage[] = [
  {
    pageNumber: 1,
    title: 'L’Écoute Active : Ton Super-Pouvoir Secret !',
    shortTitle: 'Le Super-Pouvoir',
    subtitle: 'Comment devenir un champion de la communication (à l’école et à la maison)',
    imageSrc: '/assets/ecoute/page-01.jpg',
    imageAlt:
      'Couverture du guide L’Écoute Active : Ton Super-Pouvoir Secret ! avec un jeune super-héros qui capte tous les signaux.',
    summary:
      'Bienvenue dans ce nouveau mini-site de formation ! L’écoute active est un vrai super-pouvoir : elle t’aide à capter tous les signaux, à comprendre le vrai message de tes amis et à devenir un héros de l’empathie.',
    keySecret:
      'Un super-écouteur ne fait pas que garder le silence : il écoute avec ses oreilles, son cerveau et tout son cœur.',
    miniCheck: {
      question: 'À quoi sert le super-pouvoir de l’écoute active ?',
      options: [
        'À parler plus fort que les autres dans la cour',
        'À capter les signaux et comprendre ce que l’autre ressent vraiment',
        'À garder tous les secrets sans jamais aider personne',
      ],
      correctIndex: 1,
      feedback: 'Exactement ! L’écoute active te permet de comprendre le vrai message de ton camarade.',
    },
  },
  {
    pageNumber: 2,
    title: 'Entendre, c’est facile. Écouter, c’est un vrai sport !',
    shortTitle: 'Entendre vs Écouter',
    subtitle: 'La grande différence entre tes oreilles passives et ton cerveau actif',
    imageSrc: '/assets/ecoute/page-02.jpg',
    imageAlt:
      'Illustration comparant Entendre (automatique et passif, le cerveau dort) et Écouter activement (cerveau et cœur en action), avec la note sur Carl Rogers.',
    summary:
      'Entendre, c’est automatique : ton oreille capte un bruit sans faire d’effort. Écouter activement, c’est différent : ton cerveau et ton cœur travaillent ensemble pour comprendre ce que ton ami ressent au-delà des mots.',
    keySecret:
      'Inventée par le psychologue américain Carl Rogers, l’écoute active demande toute ton attention et beaucoup de bienveillance.',
    miniCheck: {
      question: 'Quelle est la différence entre entendre et écouter activement ?',
      options: [
        'Entendre est automatique, alors qu’écouter activement mobilise ton cerveau et ton cœur',
        'Il n’y a aucune différence, c’est exactement pareil',
        'Écouter activement veut dire répéter le bruit d’une cloche',
      ],
      correctIndex: 0,
      feedback: 'Bravo ! Écouter activement est un vrai sport d’attention et de bienveillance.',
    },
  },
  {
    pageNumber: 3,
    title: 'Les 4 façons d’utiliser tes oreilles',
    shortTitle: 'Les 4 écoutes',
    subtitle: 'Appréciative, compréhensive, critique… et l’écoute empathique !',
    imageSrc: '/assets/ecoute/page-03.jpg',
    imageAlt:
      'Illustration des 4 types d’écoute : appréciative (plaisir), compréhensive (apprendre), critique (débattre) et empathique (comprendre l’autre).',
    summary:
      'On utilise nos oreilles de 4 façons : pour le plaisir (musique), pour apprendre (une leçon), pour débattre (les règles d’un jeu) et pour comprendre l’autre avec bienveillance. Cette 4e façon s’appelle l’écoute empathique !',
    keySecret:
      'L’écoute empathique est le cœur de l’écoute active : tu te mets à la place de ton copain pour comprendre ce qu’il vit.',
    miniCheck: {
      question: 'Laquelle des 4 écoutes correspond à l’écoute active avec bienveillance ?',
      options: [
        'L’écoute appréciative',
        'L’écoute critique',
        'L’écoute empathique',
      ],
      correctIndex: 2,
      feedback: 'Super ! L’écoute empathique sert à comprendre l’autre avec respect et gentillesse.',
    },
  },
  {
    pageNumber: 4,
    title: 'Outil #1 : Le Corps qui Parle (Le Non-Verbal)',
    shortTitle: 'Outil #1 : Le Corps',
    subtitle: 'Regard, tête, posture et sourire : ton corps envoie un message avant tes mots',
    imageSrc: '/assets/ecoute/page-04.jpg',
    imageAlt:
      'Outil #1 Le Corps qui Parle : le regard dans les yeux, les petits hochements de tête, la posture bras ouverts et le sourire accueillant.',
    summary:
      'Même sans parler, ton corps montre si tu écoutes vraiment ! Regarde ton copain dans les yeux, fais de petits hochements de tête, garde les bras ouverts et détendus, et offre-lui un visage accueillant.',
    keySecret:
      'Évite de croiser les bras ou de regarder tes chaussures : cela peut donner l’impression que tu t’ennuies ou que tu es fâché.',
    miniCheck: {
      question: 'Quelle posture montre le mieux à ton ami que tu l’écoutes vraiment ?',
      options: [
        'Croiser les bras et regarder ses chaussures',
        'Le regarder dans les yeux, bras détendus, avec de petits hochements de tête',
        'Lui tourner le dos pour jouer avec son stylo',
      ],
      correctIndex: 1,
      feedback: 'Parfait ! Un regard attentif et une posture ouverte mettent tout de suite ton camarade en confiance.',
    },
  },
  {
    pageNumber: 5,
    title: 'Outil #2 : Le Miroir Magique (La Reformulation)',
    shortTitle: 'Outil #2 : Le Miroir',
    subtitle: 'Redire avec tes propres mots ce que l’autre vient d’expliquer',
    imageSrc: '/assets/ecoute/page-05.jpg',
    imageAlt:
      'Outil #2 Le Miroir Magique : un garçon triste d’avoir raté son penalty et son ami qui reformule avec un miroir magique.',
    summary:
      'Quand un ami te raconte un souci, utilise le Miroir Magique : répète l’essentiel avec tes propres mots. Par exemple : « Si je comprends bien, tu es triste parce que tu penses que c’est de ta faute si l’équipe a perdu ? »',
    keySecret:
      'L’Effet Magique de la reformulation montre à ton ami que tu l’as écouté jusqu’au bout et que tu comprends son émotion.',
    miniCheck: {
      question: 'Que fais-tu quand tu utilises l’outil du Miroir Magique ?',
      options: [
        'Tu redis avec tes propres mots ce que ton ami ressent et vient d’expliquer',
        'Tu lui racontes tout de suite une histoire qui t’est arrivée à toi',
        'Tu lui dis qu’il a tort d’être triste',
      ],
      correctIndex: 0,
      feedback: 'Bravo ! Reformuler prouve à ton ami que tu as vraiment compris son émotion.',
    },
  },
  {
    pageNumber: 6,
    title: 'Outil #3 : Le Détective Curieux (Les Questions Ouvertes)',
    shortTitle: 'Outil #3 : Détective',
    subtitle: 'Inviter l’autre à raconter son histoire sans bloquer la discussion',
    imageSrc: '/assets/ecoute/page-06.jpg',
    imageAlt:
      'Outil #3 Le Détective Curieux : la Porte Fermée (réponse Oui/Non) opposée à la Porte Ouverte avec la clé magique (Comment, Pourquoi, Qu’est-ce que).',
    summary:
      'Une question où l’on répond juste par « Oui » ou « Non », c’est une Porte Fermée : la discussion s’arrête vite. Avec ta clé magique, pose des questions ouvertes grâce aux mots de détective : Comment, Pourquoi, Qu’est-ce que !',
    keySecret:
      'Au lieu de demander « Tu es fâché ? », préfère : « Qu’est-ce qui s’est passé à la cantine ? » ou « Comment tu te sens après cette dispute ? »',
    miniCheck: {
      question: 'Laquelle de ces questions est une « Porte Ouverte » qui aide ton ami à raconter ?',
      options: [
        '« Tu es triste ? »',
        '« Tu veux jouer ? »',
        '« Qu’est-ce qui s’est passé à la récréation ? »',
      ],
      correctIndex: 2,
      feedback: 'Super détective ! Les mots « Comment », « Pourquoi » et « Qu’est-ce que » ouvrent la porte à la discussion.',
    },
  },
  {
    pageNumber: 7,
    title: 'Outil #4 : Le Bouclier (L’Écoute sans Jugement)',
    shortTitle: 'Outil #4 : Bouclier',
    subtitle: 'Accueillir la parole de l’autre avec bienveillance, comme un vrai refuge',
    imageSrc: '/assets/ecoute/page-07.jpg',
    imageAlt:
      'Outil #4 Le Bouclier : un bouclier vert bloque Couper la parole, Se moquer et Juger, pour garder une écoute neutre et patiente.',
    summary:
      'Ton bouclier d’énergie protège la discussion contre trois pièges : couper la parole, se moquer (« Pff, c’est un truc de bébé ») et juger (« Tu as eu tort de faire ça »). Reste neutre et laisse ton ami parler jusqu’au bout.',
    keySecret:
      'Garder son bouclier anti-jugement crée un vrai refuge où ton camarade ose se confier sans avoir peur.',
    miniCheck: {
      question: 'Que dois-tu bloquer avec ton Bouclier pendant que ton ami te parle ?',
      options: [
        'L’envie de lui couper la parole, de te moquer ou de le juger',
        'Les hochements de tête gentils',
        'La patience et la bienveillance',
      ],
      correctIndex: 0,
      feedback: 'Exactement ! Sans coupure, sans moquerie et sans jugement, ton ami se sent en sécurité.',
    },
  },
  {
    pageNumber: 8,
    title: 'Outil #5 : Le Supporter (La Validation)',
    shortTitle: 'Outil #5 : Supporter',
    subtitle: 'Montrer à l’autre qu’il a le droit de ressentir ses émotions et l’encourager',
    imageSrc: '/assets/ecoute/page-08.jpg',
    imageAlt:
      'Outil #5 Le Supporter : trois phrases magiques pour valider les émotions et encourager la discussion.',
    summary:
      'Être un bon supporter, c’est donner de l’énergie positive à la discussion avec de petites phrases magiques : « Je comprends que ce soit difficile… », « Dis-m’en plus ! » ou « Merci de m’en avoir parlé, c’est courageux. »',
    keySecret:
      'Valider une émotion ne veut pas dire tout résoudre tout seul : c’est dire à ton ami qu’il a le droit de ressentir ce qu’il ressent.',
    miniCheck: {
      question: 'Quelle phrase magique de Supporter encourage vraiment ton camarade ?',
      options: [
        '« C’est pas grave, arrête d’y penser ! »',
        '« Merci de m’en avoir parlé, c’est courageux. »',
        '« Moi j’ai déjà eu pire que toi ! »',
      ],
      correctIndex: 1,
      feedback: 'Bravo ! Cette phrase réconforte ton camarade et valorise son courage de parler.',
    },
  },
  {
    pageNumber: 9,
    title: 'À quoi ça sert dans ta vie de tous les jours ?',
    shortTitle: 'Dans ta vie',
    subtitle: 'Moins de disputes, un super travail de groupe et des amis en or',
    imageSrc: '/assets/ecoute/page-09.jpg',
    imageAlt:
      'Parcours de jeu de plateau montrant les 3 super-pouvoirs de l’écoute active : moins de disputes, super travail de groupe et des amis en or.',
    summary:
      'L’écoute active change ton quotidien ! Elle évite les gros malentendus à la récré, rend les exposés en groupe plus faciles et amusants, et construit des amitiés solides basées sur le respect et la confiance.',
    keySecret:
      'Quand tout le monde s’écoute en classe et dans la cour, chacun se sent compris, respecté et en sécurité.',
    miniCheck: {
      question: 'Que permet l’écoute active dans la vie de tous les jours à l’école ?',
      options: [
        'Moins de disputes, un meilleur travail de groupe et des amis en confiance',
        'Avoir toujours raison dans toutes les discussions',
        'Finir ses devoirs sans jamais lire les consignes',
      ],
      correctIndex: 0,
      feedback: 'Oui ! C’est un super-pouvoir gagnant-gagnant pour la cour, la classe et la maison.',
    },
  },
  {
    pageNumber: 10,
    title: 'Ta Mission du Jour : À Toi de Jouer !',
    shortTitle: 'Mission du Jour',
    subtitle: 'Les 3 cases à cocher pour obtenir ton Certificat du Super-Écouteur',
    imageSrc: '/assets/ecoute/page-10.jpg',
    imageAlt:
      'Page 10 Ta Mission du Jour avec les 3 cases à cocher et l’emblème doré du Certificat du Super-Écouteur.',
    summary:
      'Te voilà prêt à passer à l’action ! La prochaine fois qu’un copain ou quelqu’un de ta famille te raconte un problème, utilise tes outils : posture ouverte, bouclier anti-jugement et clé magique des questions ouvertes.',
    keySecret:
      'Et n’oublie jamais la règle d’or d’Ambassadeur : si le problème est grave (harcèlement, peur, violence), préviens vite un adulte de confiance !',
    miniCheck: {
      question: 'Quelles sont les 3 actions de la Mission du Jour du Super-Écouteur ?',
      options: [
        'Regarder dans les yeux, ne pas couper la parole, poser une question ouverte',
        'Croiser les bras, donner des ordres, répondre vite par oui ou non',
        'Parler plus fort, juger l’autre, partir avant la fin',
      ],
      correctIndex: 0,
      feedback: 'Félicitations ! File maintenant dans l’onglet « 5 Outils & Mission » pour signer ton Certificat du Super-Écouteur !',
    },
  },
];

export const FIVE_SUPER_TOOLS: SuperToolCard[] = [
  {
    number: 1,
    title: 'Le Corps qui Parle',
    subtitle: 'Le Non-Verbal',
    pageNumber: 4,
    imageSrc: '/assets/ecoute/page-04.jpg',
    tip: 'Regard dans les yeux, petits hochements de tête, bras ouverts et sourire accueillant.',
    accent: 'emerald',
  },
  {
    number: 2,
    title: 'Le Miroir Magique',
    subtitle: 'La Reformulation',
    pageNumber: 5,
    imageSrc: '/assets/ecoute/page-05.jpg',
    tip: 'Redis avec tes propres mots ce que ton ami ressent : « Si je comprends bien, tu es triste parce que… »',
    accent: 'sky',
  },
  {
    number: 3,
    title: 'Le Détective Curieux',
    subtitle: 'Les Questions Ouvertes',
    pageNumber: 6,
    imageSrc: '/assets/ecoute/page-06.jpg',
    tip: 'Ouvre la discussion avec Comment, Pourquoi et Qu’est-ce que au lieu des questions Oui/Non.',
    accent: 'amber',
  },
  {
    number: 4,
    title: 'Le Bouclier',
    subtitle: 'L’Écoute sans Jugement',
    pageNumber: 7,
    imageSrc: '/assets/ecoute/page-07.jpg',
    tip: 'Bloque les coupures de parole, les moqueries et les jugements pour offrir un vrai refuge.',
    accent: 'emerald',
  },
  {
    number: 5,
    title: 'Le Supporter',
    subtitle: 'La Validation',
    pageNumber: 8,
    imageSrc: '/assets/ecoute/page-08.jpg',
    tip: 'Encourage ton camarade : « Je comprends que ce soit difficile… Merci de m’en avoir parlé ! »',
    accent: 'rose',
  },
];

export const PORTES_CHALLENGES: PorteChallenge[] = [
  {
    id: 'porte-1',
    questionText: '« Tu es fâché ? »',
    isOpenDoor: false,
    explanation:
      'Porte Fermée ! On peut répondre juste par « Oui » ou « Non », et la discussion risque de s’arrêter tout de suite.',
  },
  {
    id: 'porte-2',
    questionText: '« Qu’est-ce qui s’est passé à la cantine tout à l’heure ? »',
    isOpenDoor: true,
    explanation:
      'Porte Ouverte ! Le mot de détective « Qu’est-ce qui » invite ton copain à raconter son histoire librement.',
  },
  {
    id: 'porte-3',
    questionText: '« Comment tu te sens après cette dispute dans la cour ? »',
    isOpenDoor: true,
    explanation:
      'Porte Ouverte ! Avec « Comment », tu aides ton ami à mettre des mots sur ses émotions.',
  },
  {
    id: 'porte-4',
    questionText: '« Ça va mieux maintenant ? »',
    isOpenDoor: false,
    explanation:
      'Porte Fermée ! C’est une question Oui/Non. Pour ouvrir la porte, demande plutôt : « Qu’est-ce qui pourrait t’aider à te sentir mieux ? »',
  },
];

export const EMPATHY_SCENARIOS: EmpathyScenarioChallenge[] = [
  {
    id: 'emp-1',
    toolLabel: 'Outil #2 · Le Miroir Magique',
    friendSays: '« Je suis nul, j’ai raté mon penalty, on a perdu le match à cause de moi… »',
    options: [
      '« Pff, c’est juste du foot, c’est un truc de bébé de pleurer ! »',
      '« Si je comprends bien, tu es très déçu parce que tu as peur que l’équipe t’en veuille ? »',
      '« Moi aussi hier j’ai raté un tir, mais j’ai marqué juste après ! »',
    ],
    correctIndex: 1,
    feedback: 'Super Miroir Magique ! Tu reformules son émotion avec tes propres mots sans te moquer ni ramener l’histoire à toi.',
  },
  {
    id: 'emp-2',
    toolLabel: 'Outil #4 · Le Bouclier sans Jugement',
    friendSays: '« J’ai peur d’aller en récré aujourd’hui, un groupe de grands se moque de mon manteau… »',
    options: [
      '« Tu as eu tort de mettre ce manteau aujourd’hui ! »',
      '« Chut, attends, laisse-moi d’abord te montrer mes cartes ! »',
      'Je l’écoute jusqu’au bout sans l’interrompre ni le juger, puis je lui propose d’aller ensemble voir un adulte du Groupe Bouclier.',
    ],
    correctIndex: 2,
    feedback: 'Bravo ! Ton Bouclier bloque le jugement et tu penses au bon réflexe d’Ambassadeur : prévenir un adulte ensemble.',
  },
  {
    id: 'emp-3',
    toolLabel: 'Outil #5 · Le Supporter',
    friendSays: '« J’avais honte de le dire, mais personne ne veut jouer avec moi depuis lundi… »',
    options: [
      '« Merci de m’en avoir parlé, c’est courageux. Je comprends que ce soit difficile pour toi. »',
      '« Tu exagères sûrement, tu n’as qu’à jouer tout seul. »',
      '« Pourquoi tu ne leur as rien dit lundi ? C’est trop tard maintenant. »',
    ],
    correctIndex: 0,
    feedback: 'Magnifique phrase de Supporter ! Tu valides son émotion et tu reconnais son courage d’en avoir parlé.',
  },
  {
    id: 'emp-4',
    toolLabel: 'Outil #1 · Le Corps qui Parle',
    friendSays: 'Ton camarade commence à te raconter une dispute qu’il vient d’avoir en classe.',
    options: [
      'Je croise les bras et je regarde par la fenêtre en attendant qu’il finisse.',
      'Je me tourne vers lui, je le regarde dans les yeux avec un visage accueillant et de petits hochements de tête.',
      'Je lui coupe la parole au bout de trois secondes pour deviner la fin.',
    ],
    correctIndex: 1,
    feedback: 'Impeccable ! Ton regard et ta posture ouverte lui montrent qu’il a toute ton attention.',
  },
];

export const MISSION_DU_JOUR_ITEMS: MissionChecklistItem[] = [
  {
    id: 'm1',
    title: 'Je regarde mon ami dans les yeux avec une posture ouverte',
    detail: 'Sans croiser les bras ni regarder mes chaussures, pour montrer que je suis vraiment attentif.',
  },
  {
    id: 'm2',
    title: 'Je ne lui coupe pas la parole et j’active mon bouclier anti-jugement',
    detail: 'Je le laisse finir son histoire sans me moquer et sans dire qu’il a eu tort.',
  },
  {
    id: 'm3',
    title: 'Je lui pose une question ouverte avec ma clé magique',
    detail: 'J’utilise « Comment… ? » ou « Qu’est-ce qui s’est passé ? » pour l’aider à s’exprimer.',
  },
];
