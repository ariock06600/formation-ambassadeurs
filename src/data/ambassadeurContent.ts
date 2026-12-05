export interface AmbassadeurPage {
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

export interface RoleTruthItem {
  id: string;
  situation: string;
  action: string;
  isTrueRole: boolean;
  explanation: string;
}

export const AMBASSADEUR_PAGES: AmbassadeurPage[] = [
  {
    pageNumber: 1,
    imageSrc: '/assets/ambassadeur/page-01.jpg',
    imageAlt: 'Page 1 : Mission Ambassadeur, le guide officiel approuvé par le Groupe Bouclier spécial CM1/CM2',
    shortTitle: 'Mission Ambassadeur',
    title: 'Mission Ambassadeur : le guide officiel',
    subtitle: 'Comment agir ensemble pour le respect et contre le harcèlement à l’école',
    summary:
      'Bienvenue dans la formation des élèves ambassadeurs CM1–CM2 ! Avec le Groupe Bouclier de ton école, tu vas apprendre comment protéger la bonne ambiance et aider les camarades qui en ont besoin.',
    keySecret: 'Contre le harcèlement, on agit toujours en équipe : élèves ambassadeurs et adultes ensemble !',
    miniCheck: {
      question: 'Quel est le but principal de la Mission Ambassadeur ?',
      options: [
        'Agir ensemble pour le respect et contre le harcèlement à l’école',
        'Punir soi-même les élèves qui font des bêtises',
        'Surveiller toute l’école sans rien dire aux adultes',
      ],
      correctIndex: 0,
      feedback: 'Bravo ! Être ambassadeur, c’est faire équipe pour défendre le respect dans toute l’école.',
    },
  },
  {
    pageNumber: 2,
    imageSrc: '/assets/ambassadeur/page-02.jpg',
    imageAlt: 'Page 2 : Diagramme montrant l’ambassadeur comme un pont entre le monde des adultes et le monde des élèves',
    shortTitle: 'Le pont entre deux mondes',
    title: 'L’ambassadeur est un pont',
    subtitle: 'Relier le monde des élèves et le monde des adultes',
    summary:
      'Dans la cour, les élèves voient tout, partagent les mêmes jeux et connaissent les secrets. Les adultes protègent et trouvent des solutions durables, mais ne peuvent pas tout voir. L’ambassadeur relie ces deux mondes !',
    keySecret: 'Tu es le pont de confiance : tu vois ce qui se passe entre élèves et tu transmets vite aux adultes.',
    miniCheck: {
      question: 'Pourquoi les adultes ont-ils besoin des élèves ambassadeurs ?',
      options: [
        'Parce que les adultes ne peuvent pas tout voir dans la cour',
        'Parce que les adultes ne veulent plus s’occuper de la récréation',
        'Pour que les élèves décident des sanctions seuls',
      ],
      correctIndex: 0,
      feedback: 'Exactement ! Les élèves et les adultes se complètent pour que personne ne reste isolé.',
    },
  },
  {
    pageNumber: 3,
    imageSrc: '/assets/ambassadeur/page-03.jpg',
    imageAlt: 'Page 3 : Les 4 facettes de l’ambassadeur : porteur de valeurs, lien de confiance, vigie attentive et créateur de projets',
    shortTitle: 'Les 4 missions clés',
    title: 'Qui est l’élève ambassadeur ?',
    subtitle: 'Un élève responsable et à l’écoute, avec 4 belles missions',
    summary:
      'L’ambassadeur est à la fois un porteur de valeurs (il défend le respect), un lien de confiance (il informe ses camarades), une vigie attentive (il repère la tristesse) et un créateur de projets pour toute l’école.',
    keySecret: 'Être ambassadeur, c’est avant tout être un élève responsable, bienveillant et à l’écoute.',
    miniCheck: {
      question: 'Que fait une « vigie attentive » dans la cour ?',
      options: [
        'Elle court partout pour donner des ordres',
        'Elle repère très tôt les signes de tristesse ou de mal-être chez les autres',
        'Elle reste dans un coin sans regarder personne',
      ],
      correctIndex: 1,
      feedback: 'Super ! Une vigie attentive remarque vite quand un camarade a besoin de soutien.',
    },
  },
  {
    pageNumber: 4,
    imageSrc: '/assets/ambassadeur/page-04.jpg',
    imageAlt: 'Page 4 : La mallette des 3 qualités de l’ambassadeur : écoute active, empathie et responsabilité',
    shortTitle: 'Les 3 qualités',
    title: 'Ta mallette de 3 super-qualités',
    subtitle: 'L’écoute active, l’empathie et la responsabilité',
    summary:
      'Dans ta mallette d’ambassadeur, tu as trois outils précieux : l’écoute active (écouter sans jamais juger), l’empathie (comprendre ce que l’autre ressent) et la responsabilité (rester vigilant face à l’isolement).',
    keySecret: 'Un ambassadeur aide ses camarades à se sentir en sécurité et en confiance.',
    miniCheck: {
      question: 'Qu’est-ce que l’empathie ?',
      options: [
        'Comprendre ce que l’autre ressent',
        'Rire avec ceux qui se moquent',
        'Parler plus fort que son camarade',
      ],
      correctIndex: 0,
      feedback: 'Parfait ! L’empathie te permet de te mettre à la place de l’autre avec bienveillance.',
    },
  },
  {
    pageNumber: 5,
    imageSrc: '/assets/ambassadeur/page-05.jpg',
    imageAlt: 'Page 5 : Ton radar quotidien dans la cour : sensibiliser, repérer, soutenir et convaincre',
    shortTitle: 'Ton radar quotidien',
    title: 'Ton radar quotidien dans la cour',
    subtitle: '4 réflexes simples pour garder l’œil ouvert chaque jour',
    summary:
      'Chaque jour, ton radar t’aide à : SENSIBILISER au respect, REPÉRER un élève souvent seul ou moqué, SOUTENIR cet élève en lui parlant discrètement, et le CONVAINCRE d’en parler à un adulte.',
    keySecret: 'Aller parler discrètement à un élève isolé lui montre déjà une chose énorme : il n’est plus seul.',
    miniCheck: {
      question: 'Tu remarques un élève tout seul et triste depuis plusieurs jours. Quel est le bon réflexe du radar ?',
      options: [
        'L’ignorer pour ne pas le déranger',
        'Aller lui parler discrètement pour le soutenir et l’encourager à voir un adulte',
        'Crier son nom devant toute la cour',
      ],
      correctIndex: 1,
      feedback: 'Bravo ! Un geste discret et chaleureux met en confiance sans mettre ton camarade mal à l’aise.',
    },
  },
  {
    pageNumber: 6,
    imageSrc: '/assets/ambassadeur/page-06.jpg',
    imageAlt: 'Page 6 : La Chaîne de l’Entraide en 4 étapes : J’observe, J’approche, Je convaincs, J’alerte',
    shortTitle: 'La Chaîne de l’Entraide',
    title: 'La Chaîne de l’Entraide en 4 étapes',
    subtitle: 'La marche à suivre claire quand tu repères un problème',
    summary:
      '1. J’observe une situation anormale ou un élève mis à l’écart. 2. J’approche la victime en privé pour lui offrir mon soutien. 3. Je convaincs mon camarade qu’il ne doit pas rester seul. 4. J’alerte les adultes référents de l’école !',
    keySecret: 'À la fin de la chaîne, le problème est toujours confié aux adultes : tu as accompli ta mission !',
    miniCheck: {
      question: 'Quelle est la 4e et dernière étape de la Chaîne de l’Entraide ?',
      options: [
        'J’alerte : je transmets l’information aux adultes référents',
        'Je règle la dispute tout seul dans la cour',
        'Je garde le secret pour toujours',
      ],
      correctIndex: 0,
      feedback: 'Tout juste ! Alerter les adultes référents, c’est ce qui permet de protéger durablement l’élève.',
    },
  },
  {
    pageNumber: 7,
    imageSrc: '/assets/ambassadeur/page-07.jpg',
    imageAlt: 'Page 7 : Tableau Attention aux faux rôles ! Ce qu’est un ambassadeur vs ce qu’il n’est jamais',
    shortTitle: 'Attention aux faux rôles',
    title: 'Attention aux faux rôles !',
    subtitle: 'Savoir ce qu’est un ambassadeur… et ce qu’il n’est JAMAIS',
    summary:
      'Un ambassadeur travaille toujours en équipe, sert de relais vers les adultes et reste un camarade bienveillant. Il n’agit JAMAIS seul, il n’est pas un justicier qui règle le conflit lui-même, et il n’est pas le chef de ses camarades.',
    keySecret: 'Tu n’es ni un policier ni un chef : ton rôle est de transmettre, avec l’appui des adultes.',
    miniCheck: {
      question: 'Parmi ces affirmations, laquelle est un FAUX rôle à éviter ?',
      options: [
        'Travailler en équipe avec les autres ambassadeurs',
        'Faire le justicier et régler un cas de harcèlement tout seul',
        'Être un camarade à l’écoute et bienveillant',
      ],
      correctIndex: 1,
      feedback: 'Exact ! Un ambassadeur ne joue jamais au justicier seul : il fait appel aux adultes formés.',
    },
  },
  {
    pageNumber: 8,
    imageSrc: '/assets/ambassadeur/page-08.jpg',
    imageAlt: 'Page 8 : Ton réseau de sécurité avec le Groupe Bouclier des adultes et tes coéquipiers ambassadeurs',
    shortTitle: 'Ton réseau de sécurité',
    title: 'Ton réseau de sécurité',
    subtitle: 'Tu n’es jamais seul dans ta mission d’ambassadeur',
    summary:
      'Autour de toi, tu as deux grands appuis : les autres élèves ambassadeurs (tes coéquipiers engagés dans l’école) et le Groupe Bouclier des adultes (le directeur, les maîtres et maîtresses formés pour agir et régler les problèmes).',
    keySecret: 'Dès qu’une situation t’inquiète, appuie-toi sur ton équipe d’ambassadeurs et le Groupe Bouclier.',
    miniCheck: {
      question: 'Qui forme le « Groupe Bouclier » dans ton école ?',
      options: [
        'Les adultes formés (directeur, maîtres et maîtresses) qui agissent pour régler les problèmes',
        'Uniquement les élèves de CM2',
        'Personne en particulier',
      ],
      correctIndex: 0,
      feedback: 'Bien vu ! Le Groupe Bouclier est ton filet de sécurité adulte prêt à agir dès que tu alertes.',
    },
  },
  {
    pageNumber: 9,
    imageSrc: '/assets/ambassadeur/page-09.jpg',
    imageAlt: 'Page 9 : Tes Missions Bonus : créer des affiches, organiser la journée Non au harcèlement et présenter dans d’autres classes',
    shortTitle: 'Missions Bonus',
    title: 'Tes Missions Bonus : Créer et Inspirer',
    subtitle: 'Mobiliser toute l’école avec des projets positifs',
    summary:
      'Au-delà de l’alerte, tu peux imaginer de super projets en équipe : dessiner des affiches de prévention pour les couloirs, aider à organiser la journée « Non au harcèlement », ou faire des présentations dans d’autres classes !',
    keySecret: 'Tes idées créatives donnent envie à toute l’école de choisir le respect chaque jour.',
    miniCheck: {
      question: 'Quelle action fait partie des Missions Bonus de l’ambassadeur ?',
      options: [
        'Dessiner des affiches de prévention et participer à la journée « Non au harcèlement »',
        'Interdire aux plus petits de jouer dans la cour',
        'Rester silencieux pendant toute l’année',
      ],
      correctIndex: 0,
      feedback: 'Super ! Créer des affiches et sensibiliser les autres classes rend l’école plus accueillante pour tous.',
    },
  },
  {
    pageNumber: 10,
    imageSrc: '/assets/ambassadeur/page-10.jpg',
    imageAlt: 'Page 10 : Devenir ambassadeur, c’est choisir de faire la différence dans ton école. On compte sur toi et tes qualités',
    shortTitle: 'Faire la différence',
    title: 'Prêt à faire la différence !',
    subtitle: 'On compte sur toi et sur tes qualités',
    summary:
      'Devenir ambassadeur, c’est choisir d’utiliser ton écoute, ton empathie et ton sens des responsabilités pour que chaque élève puisse apprendre en toute sécurité. Félicitations pour ton engagement !',
    keySecret: 'Chaque geste de respect et de solidarité rend l’école meilleure pour tout le monde.',
    miniCheck: {
      question: 'Sur quelles 3 qualités repose ta mission d’ambassadeur ?',
      options: [
        'La force, la vitesse et crier fort',
        'L’écoute, l’empathie et le sens des responsabilités',
        'Tout faire tout seul sans demander d’aide',
      ],
      correctIndex: 1,
      feedback: 'Bravo Ambassadeur ! Avec ces 3 qualités et ton équipe, tu fais vraiment la différence !',
    },
  },
];

export const ROLE_TRUTH_CHALLENGES: RoleTruthItem[] = [
  {
    id: 'rt-1',
    situation: 'Tu vois un élève mis à l’écart tous les midis sur un banc.',
    action: 'Tu vas lui parler discrètement, tu lui proposes de venir avec toi et tu en parles à un adulte du Groupe Bouclier.',
    isTrueRole: true,
    explanation: 'Vrai rôle ! Tu appliques exactement la Chaîne de l’Entraide : observer, approcher, soutenir et alerter.',
  },
  {
    id: 'rt-2',
    situation: 'Deux grands se moquent d’un camarade de CE2 dans la cour.',
    action: 'Tu te mets tout seul devant eux en leur donnant des ordres et en essayant de les punir toi-même.',
    isTrueRole: false,
    explanation: 'Faux rôle ! L’ambassadeur n’est pas un justicier et n’agit jamais seul face à un conflit : il alerte un adulte.',
  },
  {
    id: 'rt-3',
    situation: 'La journée « Non au harcèlement » approche dans ton école.',
    action: 'Avec les autres ambassadeurs, tu prépares des affiches bienveillantes et une courte présentation pour une autre classe.',
    isTrueRole: true,
    explanation: 'Vrai rôle ! C’est une super Mission Bonus pour créer, inspirer et mobiliser toute l’école.',
  },
  {
    id: 'rt-4',
    situation: 'Un camarade te confie qu’il se fait embêter tous les jours, mais il te demande de le garder secret.',
    action: 'Tu lui promets de ne rien dire à aucun adulte et tu gardes ce lourd secret tout seul.',
    isTrueRole: false,
    explanation: 'Faux rôle ! Un secret qui fait souffrir ne se garde pas. Tu rassures ton camarade et tu préviens un adulte de confiance avec lui.',
  },
  {
    id: 'rt-5',
    situation: 'Tu es nommé ambassadeur dans ta classe de CM1–CM2.',
    action: 'Tu dis à tes camarades que tu es maintenant leur chef et qu’ils doivent t’obéir pendant la récréation.',
    isTrueRole: false,
    explanation: 'Faux rôle ! L’ambassadeur n’est jamais le chef de ses camarades : c’est un camarade à l’écoute et bienveillant.',
  },
  {
    id: 'rt-6',
    situation: 'Un ami a l’air triste et te raconte qu’on s’est moqué de lui.',
    action: 'Tu l’écoutes attentivement sans le juger ni lui couper la parole, puis tu lui proposes d’aller voir ensemble la maîtresse.',
    isTrueRole: true,
    explanation: 'Vrai rôle ! Tu utilises l’écoute active, l’empathie et le relais vers les adultes.',
  },
];

export const ENTRAIDE_CHAIN_STEPS = [
  {
    step: 1,
    title: 'J’observe',
    detail: 'Je repère une situation anormale, des moqueries répétées ou un élève mis à l’écart.',
    color: 'amber' as const,
  },
  {
    step: 2,
    title: 'J’approche',
    detail: 'Je vais vers l’élève victime, en privé et calmement, pour lui offrir mon soutien.',
    color: 'orange' as const,
  },
  {
    step: 3,
    title: 'Je convaincs',
    detail: 'Je lui explique qu’il n’est pas coupable, qu’il ne doit pas rester seul et qu’il faut en parler.',
    color: 'sky' as const,
  },
  {
    step: 4,
    title: 'J’alerte',
    detail: 'Je transmets l’information aux adultes référents du Groupe Bouclier. Le problème leur est confié !',
    color: 'navy' as const,
  },
];
