export interface CyberPage {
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

export interface CyberPowerCard {
  id: string;
  number: number;
  category: 'Action' | 'Guérison';
  title: string;
  subtitle: string;
  description: string;
  accent: 'indigo' | 'rose' | 'emerald' | 'amber';
}

export interface CyberRadarChallenge {
  id: string;
  situation: string;
  isInvisible: boolean;
  explanation: string;
}

export interface CyberPowerChallenge {
  id: string;
  contextLabel: string;
  scene: string;
  options: string[];
  correctIndex: number;
  feedback: string;
}

export interface CyberShieldPledgeItem {
  id: string;
  title: string;
  detail: string;
}

export const CYBER_PAGES: CyberPage[] = [
  {
    pageNumber: 1,
    title: 'Mission : Stop au Cyberharcèlement !',
    shortTitle: 'Manuel du Web',
    subtitle: 'Le manuel officiel d’entraînement pour les Super-Ambassadeurs du Web',
    imageSrc: '/assets/cyber/page-01.jpg',
    imageAlt:
      'Page 1 : Mission Stop au Cyberharcèlement — Un bouclier éclair avec une cape violette surgit d’une tablette fissurée',
    summary:
      'Bienvenue dans ton manuel d’entraînement ! Sur les écrans aussi, les élèves ont besoin d’être protégés. Ensemble, nous allons apprendre à repérer les pièges en ligne et à utiliser 4 super-pouvoirs pour garder internet respectueux.',
    keySecret:
      'Être un Super-Ambassadeur du Web, c’est veiller au respect derrière les écrans comme dans la cour de récré.',
    miniCheck: {
      question: 'À qui s’adresse ce manuel officiel d’entraînement ?',
      options: [
        'Aux Super-Ambassadeurs du Web pour stopper le cyberharcèlement',
        'Uniquement aux informaticiens adultes',
        'Aux élèves qui veulent gagner un jeu vidéo',
      ],
      correctIndex: 0,
      feedback: 'Exact ! Ce manuel forme les Super-Ambassadeurs du Web à protéger et respecter les autres en ligne.',
    },
  },
  {
    pageNumber: 2,
    title: 'Le harcèlement qui se cache derrière les écrans',
    shortTitle: 'Derrière les écrans',
    subtitle: 'Technologie + préjudices × répétition = un cœur blessé',
    imageSrc: '/assets/cyber/page-02.jpg',
    imageAlt:
      'Page 2 : Formule du cyberharcèlement — Technologie + préjudices émotionnels et sociaux × attaque répétée même à la maison = cœur brisé',
    summary:
      'Le cyberharcèlement utilise la technologie (téléphones, réseaux sociaux, jeux en ligne, messages) pour blesser quelqu’un de façon répétée. Même rentré chez soi, dans sa chambre, la victime continue de recevoir des attaques.',
    keySecret:
      'Contrairement à la cour de récréation, sur les écrans les attaques peuvent continuer jour et nuit, même à la maison.',
    miniCheck: {
      question: 'Pourquoi le cyberharcèlement est-il particulièrement difficile à vivre ?',
      options: [
        'Parce qu’il s’arrête dès que la cloche de l’école sonne',
        'Parce que les attaques peuvent continuer tout le temps, même à la maison',
        'Parce qu’il n’existe que pendant les vacances d’été',
      ],
      correctIndex: 1,
      feedback: 'Bravo ! Contrairement à la cour de récréation, les messages méchants suivent la victime jusqu’à la maison.',
    },
  },
  {
    pageNumber: 3,
    title: 'Le radar des dangers évidents',
    shortTitle: 'Dangers évidents',
    subtitle: 'Les insultes et les menaces en ligne',
    imageSrc: '/assets/cyber/page-03.jpg',
    imageAlt:
      'Page 3 : Le radar des dangers évidents — Deux cartes expliquant Les Insultes en Ligne et Les Menaces en Ligne',
    summary:
      'Certains dangers sautent tout de suite aux yeux sur un écran : les insultes en ligne (moqueries, commentaires haineux par messages ou courriels) et les menaces en ligne (faire peur en disant vouloir faire du mal).',
    keySecret:
      'Une insulte ou une menace écrite sur un téléphone reste une vraie agression, jamais une simple blague.',
    miniCheck: {
      question: 'Quels sont les deux dangers évidents repérés par le radar sur cette page ?',
      options: [
        'Les bugs d’écran et la batterie faible',
        'Les insultes en ligne et les menaces en ligne',
        'Les devoirs trop longs et les vidéos drôles',
      ],
      correctIndex: 1,
      feedback: 'Parfait ! Les insultes et les menaces en ligne sont des dangers évidents qu’il faut signaler tout de suite.',
    },
  },
  {
    pageNumber: 4,
    title: 'Les pièges invisibles',
    shortTitle: 'Pièges invisibles',
    subtitle: '4 attaques plus cachées sur internet',
    imageSrc: '/assets/cyber/page-04.jpg',
    imageAlt:
      'Page 4 : Les 4 pièges invisibles — Diffusion de rumeurs, création de faux profils, partage de contenus humiliants et harcèlement sur les réseaux',
    summary:
      'D’autres pièges sont plus sournois : 1. Diffuser de fausses rumeurs, 2. Créer un faux profil avec le nom ou la photo d’un élève, 3. Partager des photos ou vidéos humiliantes, 4. Surveiller et suivre partout la victime avec des commentaires méchants.',
    keySecret:
      'Voler une identité, partager une photo gênante ou lancer une rumeur en ligne détruit la confiance et la réputation.',
    miniCheck: {
      question: 'Qu’est-ce que la création d’un faux profil ?',
      options: [
        'Changer la couleur de son fond d’écran',
        'Voler le nom ou les photos d’un élève pour attaquer les autres à sa place',
        'Inventer un personnage imaginaire dans un dessin animé',
      ],
      correctIndex: 1,
      feedback: 'Bien vu ! Se faire passer pour un autre élève avec son nom ou sa photo est un piège grave et interdit.',
    },
  },
  {
    pageNumber: 5,
    title: 'Les blessures qu’on ne voit pas',
    shortTitle: 'Blessures cachées',
    subtitle: 'Quand la batterie intérieure tombe à 10 %',
    imageSrc: '/assets/cyber/page-05.jpg',
    imageAlt:
      'Page 5 : Un élève portant un lourd sac à dos avec une batterie à 10 % — Blessures émotionnelles, isolement social et perte de bien-être',
    summary:
      'Même si un écran ne laisse pas de bleu sur la peau, le cyberharcèlement vide la batterie intérieure : tristesse et perte de confiance, peur qui pousse à s’isoler des amis, et baisse des résultats à l’école.',
    keySecret:
      'Les blessures numériques pèsent très lourd dans le cœur et le sac à dos de la victime : elles comptent autant que les coups.',
    miniCheck: {
      question: 'Que symbolise la batterie rouge à 10 % sur cette illustration ?',
      options: [
        'Un téléphone oublié sans chargeur',
        'L’épuisement moral, la tristesse et la perte de bien-être de la victime',
        'Un jeu qui va bientôt se terminer',
      ],
      correctIndex: 1,
      feedback: 'Exactement ! Les attaques répétées épuisent le moral, isolent l’élève et font baisser son bien-être.',
    },
  },
  {
    pageNumber: 6,
    title: 'Le piège du silence',
    shortTitle: 'Piège du silence',
    subtitle: 'Pourquoi il ne faut jamais laisser la méchanceté devenir « normale »',
    imageSrc: '/assets/cyber/page-06.jpg',
    imageAlt:
      'Page 6 : Schéma du piège du silence — Les témoins ressentent peur et silence, ce qui mène au plus grand piège : la normalisation',
    summary:
      'Les témoins qui regardent un écran souffrent aussi : ils se sentent impuissants et ont peur de devenir la prochaine cible. Mais si personne ne prévient un adulte, la méchanceté finit par paraître « normale » : c’est la normalisation.',
    keySecret:
      'Le plus grand piège, c’est la normalisation : quand personne ne dit stop, la méchanceté semble acceptée par tous.',
    miniCheck: {
      question: 'Quel est le plus grand piège lorsqu’aucun témoin ne prévient un adulte ?',
      options: [
        'La normalisation : la méchanceté devient « normale » et acceptée par tous',
        'Le problème disparaît tout seul en cinq minutes',
        'Les harceleurs deviennent automatiquement gentils',
      ],
      correctIndex: 0,
      feedback: 'Bravo ! Briser le silence auprès d’un adulte empêche la méchanceté de devenir habituelle.',
    },
  },
  {
    pageNumber: 7,
    title: 'Deviens le protecteur du Web !',
    shortTitle: 'Protecteur du Web',
    subtitle: 'Face au danger, les Élèves Ambassadeurs sont la solution',
    imageSrc: '/assets/cyber/page-07.jpg',
    imageAlt:
      'Page 7 : Silhouette héroïque portant un bouclier lumineux Élève Ambassadeur — Ta mission : prévenir, intervenir et créer un monde numérique sûr',
    summary:
      'Bonne nouvelle : tu peux agir ! En tant qu’Élève Ambassadeur, ta mission est de prévenir les risques, d’intervenir en sécurité et de créer un monde numérique sûr pour tous grâce à tes 4 super-pouvoirs.',
    keySecret:
      'Ta mission en ligne tient en trois verbes : Prévenir, Intervenir en sécurité et Protéger.',
    miniCheck: {
      question: 'Quelle est la grande mission de l’Élève Ambassadeur face au cyberharcèlement ?',
      options: [
        'Répondre aux insultes par des insultes plus fortes',
        'Prévenir, intervenir en sécurité et créer un monde numérique sûr pour tous',
        'Supprimer tous les ordinateurs de l’école',
      ],
      correctIndex: 1,
      feedback: 'Super ! Les Élèves Ambassadeurs construisent un internet plus sûr grâce à 4 super-pouvoirs.',
    },
  },
  {
    pageNumber: 8,
    title: 'Tes pouvoirs d’action (N°1 et N°2)',
    shortTitle: 'Pouvoirs d’action',
    subtitle: 'La Sensibilisation et l’Intervention Sécurisée',
    imageSrc: '/assets/cyber/page-08.jpg',
    imageAlt:
      'Page 8 : Cartes Pouvoir N°1 La Sensibilisation (mégaphone) et Pouvoir N°2 L’Intervention Sécurisée (gyrophare)',
    summary:
      'Pouvoir N°1 — La Sensibilisation : explique à tes camarades les dangers du cyberharcèlement ; plus on en parle, moins il y a de victimes. Pouvoir N°2 — L’Intervention Sécurisée : n’agis jamais seul, signale tout de suite l’attaque à un adulte de confiance (maître, maîtresse, parents).',
    keySecret:
      'Si tu vois une cyberattaque, ne reste jamais seul face à l’écran : garde des preuves et alerte tout de suite un adulte.',
    miniCheck: {
      question: 'Que dois-tu faire grâce au Pouvoir N°2 (L’Intervention Sécurisée) ?',
      options: [
        'Répondre seul à l’agresseur tard le soir',
        'Ne pas agir seul et signaler tout de suite l’incident à un adulte de confiance',
        'Partager la capture d’écran avec toute la classe pour rire',
      ],
      correctIndex: 1,
      feedback: 'Exact ! Signaler rapidement à un adulte (parents, maître, maîtresse ou 3018) protège vraiment la victime.',
    },
  },
  {
    pageNumber: 9,
    title: 'Tes pouvoirs de guérison (N°3 et N°4)',
    shortTitle: 'Pouvoirs de guérison',
    subtitle: 'Le Soutien et la Civilité',
    imageSrc: '/assets/cyber/page-09.jpg',
    imageAlt:
      'Page 9 : Cartes Pouvoir N°3 Le Soutien (bouclier cœur) et Pouvoir N°4 La Civilité (poignée de main numérique)',
    summary:
      'Pouvoir N°3 — Le Soutien : offre ton amitié à la victime, dis-lui qu’elle n’est pas seule et encourage-la doucement à demander de l’aide à un adulte. Pouvoir N°4 — La Civilité : montre le bon exemple en ligne, car le respect et la responsabilité sont la règle d’or sur internet !',
    keySecret:
      'Un message d’amitié répare le cœur d’une victime, et montrer le bon exemple rend le Web respectueux pour tous.',
    miniCheck: {
      question: 'Quelle est la règle d’or du Pouvoir N°4 (La Civilité) sur internet ?',
      options: [
        'Le respect et la responsabilité',
        'Écrire vite sans relire ce qu’on envoie',
        'Liker tous les commentaires même s’ils sont méchants',
      ],
      correctIndex: 0,
      feedback: 'Bravo ! Le respect et la responsabilité sont la règle d’or pour bien vivre ensemble sur internet.',
    },
  },
  {
    pageNumber: 10,
    title: 'Le cyberharcèlement s’arrête ici',
    shortTitle: 'Action collective',
    subtitle: 'Éducation, empathie et action collective autour du bouclier',
    imageSrc: '/assets/cyber/page-10.jpg',
    imageAlt:
      'Page 10 : Bouclier central reliant trois alliés — Les Élèves (utilisent leurs super-pouvoirs), Le Personnel Enseignant (écoute et protège) et Les Parents (accompagnent à la maison)',
    summary:
      'Pour stopper définitivement le cyberharcèlement, trois équipes forment un seul bouclier : les Élèves (qui utilisent leurs 4 super-pouvoirs), le Personnel Enseignant (qui écoute et protège à l’école) et les Parents (qui accompagnent à la maison).',
    keySecret:
      'Élèves + Enseignants + Parents unis autour du bouclier : ensemble, le cyberharcèlement s’arrête ici !',
    miniCheck: {
      question: 'Quels sont les trois groupes unis autour du bouclier pour stopper le cyberharcèlement ?',
      options: [
        'Uniquement les élèves entre eux sans prévenir personne',
        'Les Élèves, le Personnel Enseignant et les Parents',
        'Uniquement les fabricants de téléphones',
      ],
      correctIndex: 1,
      feedback: 'Félicitations ! Tu as validé les 10 pages du manuel. Tu es prêt pour devenir Protecteur du Web !',
    },
  },
];

export const CYBER_FOUR_POWERS: CyberPowerCard[] = [
  {
    id: 'p1',
    number: 1,
    category: 'Action',
    title: 'La Sensibilisation',
    subtitle: 'En parler autour de soi',
    description:
      'Explique à tes camarades les formes du cyberharcèlement et ses conséquences. Plus on en parle, moins il y a de victimes !',
    accent: 'indigo',
  },
  {
    id: 'p2',
    number: 2,
    category: 'Action',
    title: 'L’Intervention Sécurisée',
    subtitle: 'Ne jamais agir seul',
    description:
      'Si tu es témoin d’une attaque en ligne, signale tout de suite l’incident à un adulte de confiance (parents, maître, maîtresse).',
    accent: 'rose',
  },
  {
    id: 'p3',
    number: 3,
    category: 'Guérison',
    title: 'Le Soutien',
    subtitle: 'Offrir son amitié',
    description:
      'Dis à la victime qu’elle n’est pas seule et encourage-la doucement à montrer les messages à un adulte qui pourra l’aider.',
    accent: 'emerald',
  },
  {
    id: 'p4',
    number: 4,
    category: 'Guérison',
    title: 'La Civilité',
    subtitle: 'Montrer le bon exemple',
    description:
      'Participe à des ateliers sur la sécurité et applique la règle d’or sur internet : toujours du respect et de la responsabilité !',
    accent: 'amber',
  },
];

export const CYBER_RADAR_CHALLENGES: CyberRadarChallenge[] = [
  {
    id: 'cr1',
    situation:
      'Un joueur envoie dix messages remplis d’insultes et de moqueries méchantes à Lucas dans le tchat d’un jeu en ligne.',
    isInvisible: false,
    explanation:
      'Danger Évident ! Les insultes et moqueries répétées par message se voient tout de suite sur le radar (Page 3).',
  },
  {
    id: 'cr2',
    situation:
      'Quelqu’un crée un faux compte avec la photo et le prénom de Chloé pour écrire des méchancetés à sa place.',
    isInvisible: true,
    explanation:
      'Piège Invisible ! Voler le nom ou la photo d’un élève pour créer un faux profil est une attaque cachée très grave (Page 4).',
  },
  {
    id: 'cr3',
    situation:
      'Dans un groupe de discussion, un élève écrit à Samy : « Demain à la sortie de l’école, tu vas voir ce qui va t’arriver ! »',
    isInvisible: false,
    explanation:
      'Danger Évident ! Faire peur en promettant de faire du mal est une menace en ligne à signaler immédiatement (Page 3).',
  },
  {
    id: 'cr4',
    situation:
      'Des élèves partagent en secret une photo gênante d’Inès prise à son insu et lancent une fausse rumeur sur elle.',
    isInvisible: true,
    explanation:
      'Piège Invisible ! Partager un contenu humiliant et diffuser des rumeurs détruit la réputation sans bruit (Page 4).',
  },
];

export const CYBER_POWER_CHALLENGES: CyberPowerChallenge[] = [
  {
    id: 'cp1',
    contextLabel: 'Dans un groupe de messages (Page 8)',
    scene:
      'Tu es témoin d’une pluie d’insultes contre Mehdi sur un groupe de messagerie. Quel super-pouvoir actives-tu tout de suite ?',
    options: [
      'Pouvoir N°2 — L’Intervention Sécurisée : ne pas agir seul et montrer les messages à un adulte de confiance (parents ou enseignant).',
      'Répondre avec d’autres insultes pour essayer de faire plus de bruit.',
      'Ne rien dire du tout et regarder les messages défiler en silence.',
    ],
    correctIndex: 0,
    feedback:
      'Bravo ! Avec l’Intervention Sécurisée, tu brises le silence sans te mettre en danger et un adulte peut protéger Mehdi.',
  },
  {
    id: 'cp2',
    contextLabel: 'Dans la cour après une attaque en ligne (Page 9)',
    scene:
      'Zoé arrive à l’école avec la « batterie à 10 % » : elle est triste et s’isole à cause de commentaires méchants reçus hier soir.',
    options: [
      'Pouvoir N°3 — Le Soutien : lui offrir ton amitié, lui dire qu’elle n’est pas seule et l’aider à aller voir la maîtresse.',
      'Lui dire qu’elle n’avait qu’à pas avoir de téléphone et partir jouer.',
      'Raconter son histoire à toute la cour de récréation.',
    ],
    correctIndex: 0,
    feedback:
      'Super ! Ton soutien recharge sa confiance et l’encourage doucement à demander l’aide d’un adulte.',
  },
  {
    id: 'cp3',
    contextLabel: 'En classe pendant un atelier numérique (Page 8)',
    scene:
      'Tes camarades pensent que créer un faux profil ou partager une photo embarrassante est « juste une blague ».',
    options: [
      'Pouvoir N°1 — La Sensibilisation : leur expliquer simplement les formes du cyberharcèlement et les vraies blessures que ça provoque.',
      'Rire avec eux pour ne pas paraître bizarre.',
      'Créer un autre faux profil pour leur montrer comment ça fait.',
    ],
    correctIndex: 0,
    feedback:
      'Exact ! Plus on sensibilise les camarades aux pièges invisibles, moins la méchanceté paraît « normale ».',
  },
  {
    id: 'cp4',
    contextLabel: 'Sur les écrans au quotidien (Page 9)',
    scene:
      'Un camarade t’envoie une vidéo qui se moque d’un autre élève et te demande de la transférer à tous tes contacts.',
    options: [
      'Pouvoir N°4 — La Civilité : refuser de partager, rappeler la règle d’or du respect en ligne et prévenir un adulte.',
      'Transférer la vidéo à deux amis seulement pour que personne ne le sache.',
      'Mettre un pouce bleu sans laisser de commentaire.',
    ],
    correctIndex: 0,
    feedback:
      'Parfait ! Refuser de relayer une moquerie montre le bon exemple et applique la règle d’or : respect et responsabilité.',
  },
];

export const CYBER_SHIELD_PLEDGE_ITEMS: CyberShieldPledgeItem[] = [
  {
    id: 'cs1',
    title: 'Je repère les dangers évidents et les pièges invisibles',
    detail: 'Je ne participe jamais aux insultes, menaces, rumeurs, faux profils ni aux partages humiliants.',
  },
  {
    id: 'cs2',
    title: 'Je brise le piège du silence avec un adulte',
    detail: 'Si je vois une attaque en ligne, j’alerte aussitôt mes parents, un enseignant ou le 3018.',
  },
  {
    id: 'cs3',
    title: 'J’active mes 4 super-pouvoirs au quotidien',
    detail: 'Sensibilisation, Intervention sécurisée, Soutien et Civilité pour que le cyberharcèlement s’arrête ici.',
  },
];
