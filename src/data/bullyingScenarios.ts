export interface RoleCard {
  id: string;
  characterName: string;
  roleType: 'Victime' | 'Auteur de la moquerie' | 'Témoin allié' | 'Adulte référent';
  badgeColor: 'sky' | 'rose' | 'emerald' | 'amber';
  mission: string;
  helpfulTip: string;
}

export interface PlayAct {
  actNumber: number;
  title: string;
  goal: string;
  dialogueGuides: {
    speaker: string;
    roleType: RoleCard['roleType'];
    line: string;
    note?: string;
  }[];
}

export interface BullyingScenario {
  id: string;
  number: number;
  title: string;
  category: string;
  place: string;
  duration: string;
  playersCount: string;
  illustrationPage: string;
  illustrationAlt: string;
  summary: string;
  whyItIsBullying: string;
  roles: RoleCard[];
  acts: PlayAct[];
  debriefQuestions: string[];
  keyTakeaway: string;
}

export const THEATRE_SAFETY_RULES = [
  'C’est un jeu de rôle pour apprendre : on ne donne JAMAIS de vrais coups et on ne dit JAMAIS de vraies insultes.',
  'Pour jouer une moquerie, on dit simplement une phrase neutre du script, puis on sort vite du rôle à la fin.',
  'Celui ou celle qui joue l’auteur n’est pas méchant dans la vraie vie : on applaudit tous les acteurs après la scène !',
];

export const BULLYING_SCENARIOS: BullyingScenario[] = [
  {
    id: 'scenario-surnom',
    number: 1,
    title: 'Le surnom qui blesse tous les jours',
    category: 'Harcèlement verbal répété',
    place: 'La cour de récréation',
    duration: '10 min',
    playersCount: '4 élèves',
    illustrationPage: '/assets/pages/page-08.jpg',
    illustrationAlt: 'Illustration de la page 8 : s’entraîner face aux moqueries',
    summary:
      'Depuis deux semaines, Tom appelle Léa par un surnom moqueur à chaque récréation devant ses amis. Léa n’ose plus venir jouer. Sam, un témoin, décide de ne plus rester silencieux.',
    whyItIsBullying:
      'Une petite blague qui fait rire tout le monde s’arrête quand l’autre dit stop. Quand les moqueries recommencent chaque jour et font mal, c’est du harcèlement.',
    roles: [
      {
        id: 'lea',
        characterName: 'Léa',
        roleType: 'Victime',
        badgeColor: 'sky',
        mission: 'Dire STOP clairement avec la voix calme de la Girafe, puis accepter l’aide de Sam pour voir un adulte.',
        helpfulTip: 'Tiens-toi droit, regarde ton camarade et parle d’une voix posée.',
      },
      {
        id: 'tom',
        characterName: 'Tom',
        roleType: 'Auteur de la moquerie',
        badgeColor: 'rose',
        mission: 'Jouer l’élève qui croit « juste rigoler » au début, puis écouter l’adulte à l’acte 3.',
        helpfulTip: 'Reste bienveillant : utilise uniquement la phrase du scénario, sans inventer de vraies insultes.',
      },
      {
        id: 'sam',
        characterName: 'Sam',
        roleType: 'Témoin allié',
        badgeColor: 'emerald',
        mission: 'Refuser de rire, se placer à côté de Léa pour la soutenir et l’accompagner vers l’adulte.',
        helpfulTip: 'Un seul témoin qui dit « Ce n’est pas drôle » change déjà toute la scène !',
      },
      {
        id: 'adulte-1',
        characterName: 'Mme Martin',
        roleType: 'Adulte référent',
        badgeColor: 'amber',
        mission: 'Écouter Léa avec calme, rappeler la règle du respect à Tom et protéger Léa.',
        helpfulTip: 'Rassure l’élève : « Tu as très bien fait de venir m’en parler. »',
      },
    ],
    acts: [
      {
        actNumber: 1,
        title: 'Acte 1 : La scène qui se répète',
        goal: 'Montrer que la moquerie dure depuis plusieurs jours et fait mal à Léa.',
        dialogueGuides: [
          {
            speaker: 'Tom',
            roleType: 'Auteur de la moquerie',
            line: '« Tiens, voilà encore “Pull-Rigolo” ! Tous les jours c’est pareil, ah ah ! »',
            note: 'Ton moqueur mais sans crier ni vraie insulte.',
          },
          {
            speaker: 'Léa',
            roleType: 'Victime',
            line: '« Arrête Tom, ça fait déjà toute la semaine que tu m’appelles comme ça... »',
          },
          {
            speaker: 'Tom',
            roleType: 'Auteur de la moquerie',
            line: '« Oh ça va, c’est juste pour rigoler ! »',
          },
        ],
      },
      {
        actNumber: 2,
        title: 'Acte 2 : La formule Girafe + le Témoin allié',
        goal: 'Léa utilise les 4 étapes Girafe et Sam intervient pour ne pas la laisser seule.',
        dialogueGuides: [
          {
            speaker: 'Léa',
            roleType: 'Victime',
            line: '« Quand tu répètes ce surnom tous les jours, je me sens triste et en colère parce que j’ai besoin de respect. Peux-tu m’appeler par mon prénom ? »',
          },
          {
            speaker: 'Sam',
            roleType: 'Témoin allié',
            line: '« Stop Tom, ce n’est plus drôle quand Léa n’aime pas ça. Viens Léa, on ne reste pas là, je t’accompagne voir Mme Martin. »',
            note: 'Sam se met physiquement à côté de Léa.',
          },
        ],
      },
      {
        actNumber: 3,
        title: 'Acte 3 : La règle de la page 10 (l’adulte intervient)',
        goal: 'Rappeler que face au harcèlement répété, on prévient toujours un adulte.',
        dialogueGuides: [
          {
            speaker: 'Léa',
            roleType: 'Victime',
            line: '« Madame, depuis deux semaines Tom se moque de moi tous les jours même quand je lui demande d’arrêter. »',
          },
          {
            speaker: 'Sam',
            roleType: 'Témoin allié',
            line: '« Je l’ai vu plusieurs fois cette semaine, je confirme ce que dit Léa. »',
          },
          {
            speaker: 'Mme Martin',
            roleType: 'Adulte référent',
            line: '« Merci d’être venus me voir, vous avez eu raison. Ce n’est pas rapporter, c’est se protéger. Je vais parler avec Tom et prévenir l’équipe pour que cela s’arrête tout de suite. »',
          },
        ],
      },
    ],
    debriefQuestions: [
      'Quelle est la différence entre « rapporter » et « demander de l’aide » quand quelqu’un souffre ?',
      'Qu’est-ce que Sam a fait de courageux sans se battre avec Tom ?',
      'Comment s’est sentie Léa quand Sam est venu à côté d’elle ?',
    ],
    keyTakeaway:
      'Quand une moquerie se répète, dire « c’est pour rigoler » n’est pas une excuse. Un témoin allié + un adulte font cesser le harcèlement.',
  },
  {
    id: 'scenario-exclusion',
    number: 2,
    title: 'Personne ne veut de moi au jeu',
    category: 'Mise à l’écart répétée',
    place: 'Le terrain de jeu / le banc',
    duration: '10 min',
    playersCount: '4 élèves',
    illustrationPage: '/assets/pages/page-09.jpg',
    illustrationAlt: 'Illustration de la page 9 : les oreilles de Girafe pour comprendre la tristesse d’un camarade',
    summary:
      'Depuis la rentrée, Inès dit au groupe de ne jamais laisser Noah jouer au ballon prisonnier. Noah reste seul sur le banc tous les midis. Maya remarque sa tristesse avec ses oreilles de Girafe.',
    whyItIsBullying:
      'On a le droit de jouer avec ses amis, mais empêcher volontairement le même élève de participer tous les jours et convaincre les autres de l’ignorer, c’est du harcèlement par exclusion.',
    roles: [
      {
        id: 'noah',
        characterName: 'Noah',
        roleType: 'Victime',
        badgeColor: 'sky',
        mission: 'Exprimer sa tristesse et son besoin de faire partie du groupe sans insulter.',
        helpfulTip: 'Utilise la phrase : « Je me sens seul parce que j’ai besoin de partager un jeu. »',
      },
      {
        id: 'ines',
        characterName: 'Inès',
        roleType: 'Auteur de la moquerie',
        badgeColor: 'rose',
        mission: 'Jouer l’élève qui veut décider seule qui a le droit de jouer, puis comprendre grâce à l’adulte.',
        helpfulTip: 'À l’acte 3, montre que tu peux aussi changer d’attitude et réfléchir.',
      },
      {
        id: 'maya',
        characterName: 'Maya',
        roleType: 'Témoin allié',
        badgeColor: 'emerald',
        mission: 'Utiliser les Oreilles de Girafe (le Détective) auprès de Noah, puis inviter Noah et prévenir l’animateur.',
        helpfulTip: 'Pose une question douce : « Tu te sens triste parce que tu voudrais jouer avec nous ? »',
      },
      {
        id: 'adulte-2',
        characterName: 'M. Diallo',
        roleType: 'Adulte référent',
        badgeColor: 'amber',
        mission: 'Organiser un jeu ouvert à tous et rappeler que personne ne doit être mis à l’écart volontairement.',
        helpfulTip: 'Encourage la coopération de toute la classe.',
      },
    ],
    acts: [
      {
        actNumber: 1,
        title: 'Acte 1 : Le refus répété',
        goal: 'Montrer l’exclusion qui isole Noah sur le banc.',
        dialogueGuides: [
          {
            speaker: 'Noah',
            roleType: 'Victime',
            line: '« Salut, est-ce que je peux entrer dans la partie avec vous ? »',
          },
          {
            speaker: 'Inès',
            roleType: 'Auteur de la moquerie',
            line: '« Non, les équipes sont complètes ! Et puis hier non plus on ne voulait pas de toi, reste sur le banc. »',
          },
          {
            speaker: 'Noah',
            roleType: 'Victime',
            line: '(S’assoit sur le banc, les épaules baissées.)',
          },
        ],
      },
      {
        actNumber: 2,
        title: 'Acte 2 : Maya utilise ses Oreilles de Girafe',
        goal: 'Maya écoute Noah et ose dire calmement à Inès que l’exclusion n’est pas juste.',
        dialogueGuides: [
          {
            speaker: 'Maya',
            roleType: 'Témoin allié',
            line: '« Salut Noah... Tu te sens triste parce que tu as besoin de jouer avec nous ? »',
            note: 'C’est le niveau Détective de la page 9 !',
          },
          {
            speaker: 'Noah',
            roleType: 'Victime',
            line: '« Oui... Quand on me dit non tous les jours, je me sens rejeté. J’ai juste envie de m’amuser avec les autres. »',
          },
          {
            speaker: 'Maya',
            roleType: 'Témoin allié',
            line: '« Inès, le terrain est pour toute la classe. On peut faire une place à Noah, sinon on va en parler à M. Diallo. »',
          },
        ],
      },
      {
        actNumber: 3,
        title: 'Acte 3 : L’adulte aide le groupe à s’ouvrir',
        goal: 'M. Diallo intervient pour casser l’exclusion durablement.',
        dialogueGuides: [
          {
            speaker: 'Maya',
            roleType: 'Témoin allié',
            line: '« Monsieur Diallo, Noah est mis de côté tous les midis quand il veut jouer au ballon. »',
          },
          {
            speaker: 'M. Diallo',
            roleType: 'Adulte référent',
            line: '« Merci Maya d’avoir été attentive. Inès, dans la cour, personne ne décide d’exclure un camarade chaque jour. Comment peut-on faire pour que Noah joue dès aujourd’hui ? »',
          },
          {
            speaker: 'Inès',
            roleType: 'Auteur de la moquerie',
            line: '« D’accord... On peut faire deux équipes équilibrées et Noah vient dans la nôtre. »',
          },
        ],
      },
    ],
    debriefQuestions: [
      'Pourquoi l’exclusion fait-elle aussi mal que des mots méchants, même sans crier ?',
      'Comment Maya a-t-elle utilisé le « Détective » de la page 9 ?',
      'Que peut-on faire demain dans la cour si on voit quelqu’un tout seul sur un banc ?',
    ],
    keyTakeaway:
      'Mettre toujours le même élève de côté fait très mal. Aller vers quelqu’un qui est seul, c’est déjà un acte de super-héros.',
  },
  {
    id: 'scenario-cartable',
    number: 3,
    title: 'Le cartable caché et les bousculades',
    category: 'Harcèlement physique et affaires prises',
    place: 'Le couloir et le rang',
    duration: '10 min',
    playersCount: '4 élèves',
    illustrationPage: '/assets/pages/page-07.jpg',
    illustrationAlt: 'Illustration de la page 7 : défendre ses affaires avec la méthode Girafe',
    summary:
      'Plusieurs matins cette semaine, Hugo a bousculé Lucas dans le rang et a caché son cartable ou sa trousse pour l’embêter. Chloé assiste à la scène et refuse de laisser faire.',
    whyItIsBullying:
      'Bousculer quelqu’un exprès et cacher ou abîmer ses affaires à répétition, c’est de la violence et du harcèlement. Ici, l’alerte à l’adulte est OBLIGATOIRE.',
    roles: [
      {
        id: 'lucas',
        characterName: 'Lucas',
        roleType: 'Victime',
        badgeColor: 'sky',
        mission: 'Dire STOP fermement sans rendre les coups, et demander immédiatement l’aide d’un adulte.',
        helpfulTip: 'Ne reste pas coincé seul : mets-toi en sécurité près d’un témoin ou d’un adulte.',
      },
      {
        id: 'hugo',
        characterName: 'Hugo',
        roleType: 'Auteur de la moquerie',
        badgeColor: 'rose',
        mission: 'Mimer le geste de déplacer un cartable (sans jamais toucher ni pousser vraiment ton camarade !).',
        helpfulTip: 'Règle théâtre : zéro contact physique ! On mime juste avec un pas de côté.',
      },
      {
        id: 'chloe',
        characterName: 'Chloé',
        roleType: 'Témoin allié',
        badgeColor: 'emerald',
        mission: 'Dire « Stop ! », aider Lucas à récupérer ses affaires et aller chercher tout de suite Mme Leroy.',
        helpfulTip: 'Si tu vois de la violence, ne te mets pas en danger : appelle vite un adulte !',
      },
      {
        id: 'adulte-3',
        characterName: 'Mme Leroy',
        roleType: 'Adulte référent',
        badgeColor: 'amber',
        mission: 'Mettre Lucas en sécurité, faire rendre le cartable et rappeler fermement la loi de l’école.',
        helpfulTip: 'Montre que les adultes prennent toujours ce genre de faits très au sérieux.',
      },
    ],
    acts: [
      {
        actNumber: 1,
        title: 'Acte 1 : La bousculade mimée et le cartable pris',
        goal: 'Montrer une situation d’intimidation dans le couloir (en mimant sans jamais se toucher).',
        dialogueGuides: [
          {
            speaker: 'Hugo',
            roleType: 'Auteur de la moquerie',
            line: '(Mime de prendre le cartable et de le poser loin.) « Oups, regarde, ton cartable a encore disparu ! »',
            note: 'Rappel : on mime sans bousculer pour de vrai.',
          },
          {
            speaker: 'Lucas',
            roleType: 'Victime',
            line: '« C’est la troisième fois cette semaine Hugo ! Rends-moi mon cartable ! »',
          },
        ],
      },
      {
        actNumber: 2,
        title: 'Acte 2 : Dire STOP et agir avec le témoin',
        goal: 'Lucas reste ferme et calme, Chloé refuse l’intimidation et part prévenir l’adulte.',
        dialogueGuides: [
          {
            speaker: 'Lucas',
            roleType: 'Victime',
            line: '« STOP ! Quand tu prends mes affaires et que tu me bouscules, j’ai peur et je suis en colère. J’ai besoin de sécurité. Rends-moi mon cartable maintenant. »',
          },
          {
            speaker: 'Chloé',
            roleType: 'Témoin allié',
            line: '« Arrête Hugo, ce que tu fais est interdit ! Lucas, viens avec moi, on va tout de suite voir Mme Leroy. »',
          },
        ],
      },
      {
        actNumber: 3,
        title: 'Acte 3 : Intervention immédiate de l’adulte',
        goal: 'Appliquer la règle de sécurité : face à la violence ou aux affaires prises, les adultes agissent.',
        dialogueGuides: [
          {
            speaker: 'Chloé',
            roleType: 'Témoin allié',
            line: '« Madame Leroy, Hugo a encore caché le cartable de Lucas et l’a bousculé dans le couloir. »',
          },
          {
            speaker: 'Mme Leroy',
            roleType: 'Adulte référent',
            line: '« Vous avez eu le bon réflexe de venir immédiatement. Lucas, tu es en sécurité. Hugo, tu vas rendre le cartable tout de suite et nous allons en discuter dans mon bureau avec tes parents. »',
          },
        ],
      },
    ],
    debriefQuestions: [
      'Pourquoi la méthode Girafe ne suffit-elle pas quand quelqu’un bouscule ou prend tes affaires plusieurs fois ?',
      'Pourquoi est-ce important de ne pas répondre par un coup de poing ?',
      'Quels adultes peux-tu aller voir dans notre école si cela t’arrive ou si tu le vois ?',
    ],
    keyTakeaway:
      'Face aux bousculades ou aux affaires cachées à répétition, on dit STOP, on ne répond pas par la violence, et on alerte TOUT DE SUITE un adulte.',
  },
  {
    id: 'scenario-messages',
    number: 4,
    title: 'Les messages méchants sur le groupe',
    category: 'Cyberharcèlement & Réflexe 3018',
    place: 'Un groupe de messagerie après l’école',
    duration: '12 min',
    playersCount: '4 élèves',
    illustrationPage: '/assets/pages/page-10.jpg',
    illustrationAlt: 'Illustration de la page 10 : les engagements Girafe et le numéro 3018 contre le harcèlement',
    summary:
      'Sur un groupe de messagerie d’enfants, Enzo poste une photo gênante de Zoé avec des émojis moqueurs. D’autres ajoutent des messages. Zoé a la boule au ventre avant d’aller à l’école. Karim réagit et un adulte rappelle le 3018.',
    whyItIsBullying:
      'Derrière un écran, les mots blessent autant — et restent visibles longtemps. Diffuser une photo sans autorisation ou envoyer des messages méchants en groupe, c’est du cyberharcèlement.',
    roles: [
      {
        id: 'zoe',
        characterName: 'Zoé',
        roleType: 'Victime',
        badgeColor: 'sky',
        mission: 'Ne pas répondre aux insultes, montrer les messages à un adulte de confiance et savoir qu’elle n’est pas coupable.',
        helpfulTip: 'Ne supprime pas les preuves avant de les montrer à un adulte !',
      },
      {
        id: 'enzo',
        characterName: 'Enzo',
        roleType: 'Auteur de la moquerie',
        badgeColor: 'rose',
        mission: 'Jouer l’élève qui croit qu’« sur internet c’est pas grave », puis découvrir que c’est interdit et blessant.',
        helpfulTip: 'Reste bienveillant : mime le téléphone avec ta main.',
      },
      {
        id: 'karim',
        characterName: 'Karim',
        roleType: 'Témoin allié',
        badgeColor: 'emerald',
        mission: 'Refuser de partager, écrire un message de soutien à Zoé et garder une capture d’écran pour aider l’adulte.',
        helpfulTip: 'Un simple « Supprime ça, c’est pas cool » + un message gentil à Zoé fait une énorme différence.',
      },
      {
        id: 'adulte-4',
        characterName: 'Parent / Enseignant',
        roleType: 'Adulte référent',
        badgeColor: 'amber',
        mission: 'Rassurer Zoé, conserver les preuves, faire retirer la photo et présenter le numéro gratuit 3018.',
        helpfulTip: 'Rappelle bien le 3018 : gratuit, anonyme et confidentiel contre le harcèlement et le cyberharcèlement.',
      },
    ],
    acts: [
      {
        actNumber: 1,
        title: 'Acte 1 : La photo envoyée sans permission',
        goal: 'Comprendre comment le cyberharcèlement commence vite sur un groupe.',
        dialogueGuides: [
          {
            speaker: 'Enzo',
            roleType: 'Auteur de la moquerie',
            line: '(Mime d’envoyer un message.) « Regardez la tête de Zoé sur cette photo ! Envoyez-la à tout le monde ! »',
          },
          {
            speaker: 'Zoé',
            roleType: 'Victime',
            line: '(Regarde son écran imaginaire, inquiète.) « Mais je n’ai jamais dit oui pour cette photo... Tout le monde va se moquer de moi demain... »',
          },
        ],
      },
      {
        actNumber: 2,
        title: 'Acte 2 : Karim brise le silence et Zoé garde les preuves',
        goal: 'Montrer les bons réflexes numériques du témoin et de la victime.',
        dialogueGuides: [
          {
            speaker: 'Karim',
            roleType: 'Témoin allié',
            line: '« Stop Enzo ! Tu n’as pas le droit de poster une photo de Zoé sans son accord. Supprime-la. »',
          },
          {
            speaker: 'Karim',
            roleType: 'Témoin allié',
            line: '(En message privé à Zoé.) « Zoé, je suis avec toi. Ne réponds pas aux moqueries, j’ai fait une capture d’écran pour montrer aux adultes. »',
          },
          {
            speaker: 'Zoé',
            roleType: 'Victime',
            line: '« Merci Karim... Je vais tout montrer à mes parents et à la maîtresse, je ne garde pas ça pour moi. »',
          },
        ],
      },
      {
        actNumber: 3,
        title: 'Acte 3 : L’adulte agit et rappelle le 3018',
        goal: 'Connaître le numéro 3018 et les actions concrètes des adultes.',
        dialogueGuides: [
          {
            speaker: 'Zoé',
            roleType: 'Victime',
            line: '« Regarde, voilà les messages que j’ai reçus sur le groupe. J’ai peur d’aller à l’école demain. »',
          },
          {
            speaker: 'Parent / Enseignant',
            roleType: 'Adulte référent',
            line: '« Tu as été très courageuse de me montrer ça tout de suite. Ce n’est pas de ta faute. On garde les captures, on bloque le groupe, on prévient l’école et on peut aussi appeler le 3018 pour faire supprimer la photo très vite. »',
          },
        ],
      },
    ],
    debriefQuestions: [
      'A-t-on le droit de prendre et d’envoyer une photo d’un camarade sans son accord ?',
      'Pourquoi ne faut-il pas répondre aux insultes sur un écran, mais garder une preuve pour un adulte ?',
      'À quoi sert le numéro 3018 inscrit sur la page 10 du Secret de la Girafe ?',
    ],
    keyTakeaway:
      'En ligne comme dans la cour, tu as droit au respect. Garde les preuves, bloque, préviens un adulte de confiance et retiens le 3018 (gratuit et anonyme).',
  },
];
