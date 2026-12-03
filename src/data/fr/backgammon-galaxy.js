// Backgammon Galaxy — French text. Structure, images and numbers
// stay in content.js.
export default {
  hook: 'Une app à 2 étoiles, reconstruite jusqu’à 4,3.',
  title: 'Concevoir — et construire — Backgammon Galaxy',
  subtitle: 'Backgammon Galaxy • Jeu vidéo • Product Design + Front-end',
  tag: 'Étude de cas',

  summary:
    'Backgammon Galaxy est la plus grande communauté de backgammon au monde — plus de 100 000 parties par jour, fondée par des grands maîtres, et organisatrice d’événements live, du Championnat du monde à Monte-Carlo à l’UBC. J’ai repensé l’app mobile de bout en bout, refait l’identité du site web, construit le design system — et, une fois la première version livrée par les développeurs, je l’ai terminée moi-même dans le code jusqu’à ce qu’elle corresponde exactement aux maquettes.',
  role: 'Product Designer & Développeur front-end',
  team: 'Directeur artistique, CEO, PM, ingénieurs web / mobile / back-end, QA',
  tools: 'Figma, React, Git, Docker',
  outcome:
    'Une app mobile complète, un site web à la nouvelle identité et un design system de 334 composants — livrés au pixel près.',

  metrics: [
    { label: 'note de l’app — ancienne app vs refonte' },
    { label: 'joueurs simultanés au pic après le lancement' },
    { label: 'composants dans le design system' },
    { label: 'de fidélité entre design et build, assurée moi-même dans le code' },
  ],

  nav: {
    overview: { label: 'Aperçu' },
    mobile: { label: 'Mobile' },
    website: { label: 'Site web' },
    academy: { label: 'Académie' },
    gameplay: { label: 'Jeu' },
    system: { label: 'Système' },
    guides: { label: 'Guides' },
    code: { label: 'Design → Code' },
    reflection: { label: 'Bilan' },
  },

  sections: {
    overview: {
      problemEyebrow: 'Le problème',
      problemParagraphs: [
        'Backgammon Galaxy, c’est là où le jeu vit en ligne : **la plus grande communauté de backgammon au monde**, **plus de 100 000 parties par jour**, fondée par des grands maîtres — et derrière des événements live, du **Championnat du monde à Monte-Carlo** à l’Ultimate Backgammon Championship. Une plateforme avec de tels enjeux méritait mieux que ce qu’elle avait.',
        'Le backgammon, c’est de la stratégie profonde sous la pression du temps : positions, coups candidats, le videau — le tout évalué pendant que l’horloge tourne. Pourtant, la plateforme avait un site vieillissant, une app mobile notée 2 sur 5 par les joueurs, et aucun moyen d’aider les joueurs à apprendre sans interrompre la partie.',
        'Et entre le design et l’ingénierie, il y avait un fossé : un directeur artistique qui ne travaillait pas avec les développeurs, et des développeurs qui avaient besoin de réponses précises.',
      ],
      eyebrow: 'La réponse',
      titleLead: 'Jouer et apprendre.',
      titleRest: 'Un écosystème — conçu, systématisé et construit.',
      rationale:
        'Cette page montre les deux moitiés de mon métier : décider du design à la source, puis terminer le build dans le code pour que rien ne se perde dans la traduction.',
      paragraphs: [
        'J’ai travaillé des deux côtés du produit : décider du design avec le CEO et le directeur artistique, briefer l’ingénierie avec des guides Figma détaillés — et, une fois la première version livrée par les développeurs, entrer moi-même dans le code pour combler chaque écart entre le design et la production.',
      ],
      ownership: {
        rows: [
          { term: 'App mobile', detail: 'Repensée de bout en bout — de l’inscription au lobby, au tableau de bord, à la messagerie et aux statistiques' },
          { term: 'Site web', detail: 'Refonte complète avec une nouvelle identité et de nouvelles fonctionnalités' },
          { term: 'Coaching en jeu', detail: 'Le système Indice → Analyse détaillée' },
          { term: 'Quiz Academy', detail: 'Des cours d’experts transformés en parcours d’apprentissage structuré' },
          { term: 'Design system', detail: '334 composants pour un produit riche en états' },
          { term: 'Code du dernier kilomètre', detail: 'J’ai affiné moi-même le front-end des développeurs jusqu’à ce qu’il corresponde aux maquettes' },
          { term: 'Pont design–dev', detail: 'Une seule ligne du CEO et du DA jusqu’au PM et aux développeurs — sans allers-retours' },
        ],
      },
    },

    work: {
      mobile: {
        eyebrow: 'Section 01',
        titleLead: 'L’app mobile.',
        titleRest: 'De deux étoiles à quatre virgule trois.',
        rationale:
          'Le paysage d’abord, pour rejoindre les joueurs là où ils étaient ; le portrait en V3 quand le design méritait de rompre avec le passé. Savoir quand faire le pont et quand rompre, c’était la vraie décision.',
        pos: {
          problem:
            'L’ancienne app mobile n’existait qu’en paysage, portait l’ancienne identité, manquait les nouvelles fonctionnalités de l’écosystème — et les joueurs le disaient : elle plafonnait autour de 2 sur 5 dans les stores.',
          opportunity:
            'Une refonte complète sur le nouveau design system et la nouvelle identité pouvait amener tout l’écosystème — jeu, apprentissage, social, économie, statistiques — sur l’appareil que les joueurs ont vraiment en poche.',
          solution:
            'Une refonte complète sur le nouveau système : de l’inscription au lobby, au tableau de bord, à la messagerie, aux plateaux et à la boutique de pièces. Le paysage d’abord pour rejoindre les joueurs de l’ancienne app — puis la v3 en portrait. La note est passée d’environ 2 à 4,3.',
        },
        hero: {
          caption: 'Le lobby : toutes les façons de jouer, un seul écran.',
        },
        showcase: [
          {
            heading: 'Le paysage d’abord, le portrait quand ça comptait',
            text: 'L’ancienne app était en paysage : la refonte a donc commencé là — nouvelle identité et nouveau système sur un format que les joueurs connaissaient déjà, livrés plus tôt. Puis la V3 l’a reconstruite en portrait : à une main, naturelle, le meilleur des trois designs. Savoir quand faire le pont avec l’ancien et quand rompre avec lui, c’était le travail.',
          },
          {
            heading: 'Un onboarding qui rend l’expérience unique',
            text: 'À l’inscription, les nouveaux joueurs se situent de Débutant à Avancé — la base d’un apprentissage personnalisé et de parties équilibrées, saisie avant la première partie.',
          },
          {
            heading: 'Un tableau de bord qui vous ressemble',
            text: 'Classement, bankroll, plateau et avatar actuels, parties, leaderboards — en rangées configurables, pour qu’un grinder et un joueur occasionnel aient chacun leur propre accueil.',
          },
          {
            heading: 'Beaucoup de données, très peu d’écran',
            text: 'La page de statistiques avait bien plus à dire qu’un téléphone n’a de place — classements, performances, historique des parties, gaffes. L’essentiel du temps de design est allé dans la structure : ce qui mérite le premier écran, ce qui se replie, ce qui attend derrière un appui.',
          },
          {
            heading: 'La messagerie, sur les deux plateformes',
            text: 'Amis, conversations, recherche de joueurs, invitations — conçus une fois comme un système, livrés sur mobile et sur le web.',
          },
        ],
        grid: {
          title: 'Autour de l’app',
        },
        impact: {
          heading: 'Ce qu’en ont dit les joueurs',
          label: 'Note dans les stores après la refonte — contre environ 2,0 pour l’ancienne app.',
        },
      },

      website: {
        eyebrow: 'Section 02',
        titleLead: 'Le site web.',
        titleRest: 'Une nouvelle identité, reconstruite page par page.',
        rationale:
          'Un seul langage visuel sur le web et le mobile — pour que chaque nouvelle fonctionnalité puisse sortir partout à la fois, au lieu d’arriver plateforme par plateforme.',
        pos: {
          problem:
            'Le site existant portait l’ancienne identité et l’ancienne structure — et aucune des fonctionnalités vers lesquelles la plateforme évoluait.',
          opportunity:
            'La nouvelle identité — surfaces bleu nuit, bleu électrique, or pour la monnaie — pouvait porter un site entièrement repensé, et chaque nouvelle fonctionnalité pouvait sortir en même temps sur le web et le mobile.',
          solution:
            'Une refonte complète sous la nouvelle identité, avec de nouvelles sections partout : le quiz, Jouer contre l’IA, les statistiques, Jouer avec un ami, la messagerie et le choix du plateau — un seul langage visuel sur toute la plateforme.',
        },
        hero: {
          caption: 'Le nouveau visage de la plateforme.',
        },
        showcase: [
          {
            heading: 'Ancien site, nouveau site',
            text: 'Même plateforme, autre décennie. Un seul avant / après montre le chemin parcouru grâce à la nouvelle identité.',
          },
          {
            heading: 'Discutez avec vos amis et vos adversaires',
            text: 'Une conversation en temps réel intégrée à la plateforme — parlez à votre adversaire en pleine partie ou reprenez un fil avec des amis, avec le même système de messagerie sur le web et le mobile.',
          },
        ],
        impact: {
          heading: 'Toute la galaxie, en ligne en même temps',
          label: 'Pic de joueurs simultanés après le lancement de la nouvelle version.',
        },
      },

      academy: {
        eyebrow: 'Section 03',
        titleLead: 'L’académie.',
        titleRest: 'Le savoir des grands maîtres, dix problèmes à la fois.',
        rationale:
          'Apprendre devait ressembler à jouer : le verdict tombe avant l’explication, parce que l’émotion enseigne plus que le paragraphe.',
        pos: {
          problem:
            'Le savoir avancé du backgammon vit dans des livres denses et des sorties de moteurs d’analyse. Rien dans le produit n’en faisait un parcours qu’un débutant pouvait réellement suivre.',
          opportunity:
            'Des problèmes écrits par des experts, structurés comme un jeu : catégories, progression, séries de retours — un apprentissage qui ressemble à une partie.',
          solution:
            'Quiz Academy : des catégories de Facile à Difficile, des cours de 10 à 50 problèmes avec progression sauvegardée, un retour instantané « Excellent » / « Nope » avant l’explication, et une célébration à la fin. À côté, Jouer contre l’IA : des adversaires de Rookie à Galactic Master, avec coaching, format et mise configurables.',
        },
        hero: {
          caption: 'Des cours avec des états, une progression et une raison de revenir.',
        },
        showcase: [
          {
            heading: 'Le retour d’abord, la leçon ensuite',
            text: 'Choisissez un coup, recevez le verdict instantanément, puis découvrez le bon coup et pourquoi. L’émotion arrive avant que l’explication ne réclame l’attention.',
          },
          {
            heading: 'Un adversaire pour chaque niveau',
            text: 'De Rookie à Galactic Master, avec le format de la partie, l’aide au coaching, les indices et le compte des points tous configurables — et l’abonnement qui décide de la flexibilité dont vous disposez.',
          },
        ],
      },

      gameplay: {
        eyebrow: 'Section 04',
        titleLead: 'Le jeu.',
        titleRest: 'Un coaching qui n’interrompt jamais la partie.',
        rationale:
          'Le coaching vit dans la partie parce que les leçons s’ancrent au moment de l’erreur — pas dans un rapport une fois la partie perdue.',
        pos: {
          problem:
            'Évaluer les coups et les décisions de videau pendant que l’horloge tourne, c’est là que les joueurs commettent des gaffes — et qu’ils abandonnent. L’analyse traditionnelle arrive après la partie, quand la leçon ne s’ancre plus.',
          opportunity:
            'Une analyse de niveau expert — écarts d’équité, chances de gain, verdicts de videau — existait déjà dans les moteurs. La question de design : la faire apparaître pendant le jeu, progressivement, sans casser le rythme d’une partie.',
          solution:
            'Un système Indice → Détail. Demandez un indice (si vos pièces le permettent) et des flèches de coup suggéré apparaissent sur le plateau ; ouvrez le Détail pour les coups candidats, l’équité et les chances de gain. Les décisions de videau ont leurs propres verdicts — de No Double à Cube Blunder — et si vous avez déjà joué le meilleur coup, le système vous le dit.',
        },
        hero: {
          caption: 'Tout ce dont une partie a besoin, avec le coaching à portée de doigt.',
        },
        showcase: [
          {
            heading: 'L’indice, puis le détail',
            text: 'Les flèches suggèrent le coup ; le Détail l’explique — les coups candidats classés par équité et chances de gain. Une fois le coup joué, tout se réinitialise, et l’horloge n’a jamais cessé de compter.',
          },
          {
            heading: 'Un retour qui nomme le coup',
            text: 'Correct, bon, erreur, gaffe — et tout le vocabulaire du videau, d’Excellent Take à Missed Cube. Les joueurs apprennent la langue du jeu en le jouant.',
          },
          {
            heading: 'Un événement, trois publics',
            text: 'Quand un joueur devient inactif, trois personnes voient trois écrans différents : le joueur inactif reçoit un compte à rebours, l’adversaire reçoit du contexte, le spectateur une mise à jour. Une communication propre à chaque rôle plutôt qu’une notification générique.',
          },
        ],
      },

      system: {
        eyebrow: 'Section 05',
        titleLead: 'Le système.',
        titleRest: '334 composants pour mille états.',
        rationale:
          'Chaque variante existe parce qu’un écran en avait besoin. J’étais aussi le développeur qui consommait ce système — il devait donc rester honnête.',
        pos: {
          problem:
            'Un produit avec du jeu en direct, une économie, des abonnements et des états d’erreur partout ne peut pas se concevoir écran par écran — il se disloque en un sprint.',
          opportunity:
            'Chaque pattern répété — boutons, dialogues, comptes à rebours, tuiles joueur, messages de chat, packs de pièces, niveaux de plateau, dialogues d’avant-partie — pouvait devenir un composant auquel toute l’équipe, moi compris en tant que développeur, pouvait se fier.',
          solution:
            'Une bibliothèque de composants complète : 80 ensembles, 334 composants, plus de 5 000 instances dans le fichier — couvrant navigation, champs et validation, overlays, notifications, messages de jeu, leaderboards et la barre latérale d’analyse.',
        },
        hero: {
          caption: 'Le langage commun de toute la plateforme.',
        },
        showcase: [
          {
            heading: 'Conçu pour être construit',
            text: 'Comme j’implémentais aussi ces composants dans le code, le système est resté honnête : chaque variante existait parce qu’un écran en avait besoin, nommée pour qu’un développeur — moi — puisse la trouver. La prochaine étape de maturité que j’ai cadrée : une couche de tokens sémantiques et la consolidation des variantes héritées.',
          },
          {
            heading: 'Un composant, toutes ses variantes',
            text: 'Chaque ensemble de composants porte toute sa gamme — tailles, états, plateformes — si bien qu’aucun écran n’a jamais eu besoin d’un cas isolé. Quand un développeur cherchait un bouton ou un dialogue, la variante exacte était déjà là, nommée et prête.',
          },
        ],
      },

      guides: {
        eyebrow: 'Section 06',
        titleLead: 'Les guides.',
        titleRest: 'Des retours si précis que rien ne revenait.',
        rationale:
          'Un retour vague tourne en boucle sans fin. Nommer l’élément exact, la valeur exacte et l’étape exacte a transformé les revues en check-lists qui convergent.',
        pos: {
          problem:
            '« Fais que ça corresponde au design » n’est pas une consigne. Laissé dans le flou, chaque tour de revue devient un jeu de devinettes — et l’écart entre Figma et la production ne se referme jamais.',
          opportunity:
            'Si les retours nommaient l’élément exact, la valeur exacte et l’étape exacte, les développeurs pouvaient corriger sans poser de questions — et les revues convergeraient au lieu de tourner en rond.',
          solution:
            'Des guides détaillés pour chaque transmission et chaque revue : des écrans annotés pointant des problèmes précis, avec des étapes numérotées à suivre — valeurs d’espacement, états, timing — pour que chaque tour se termine plus près des 100 %, et pas seulement différemment.',
        },
        hero: {
          caption: 'Pas « corrige l’espacement » — quel élément, quelle valeur, quelle étape.',
        },
        showcase: [
          {
            heading: 'Pointer le pixel, pas la page',
            text: 'Chaque problème recevait un repère numéroté sur l’élément exact : la valeur actuelle, la valeur attendue et le composant dont il devait venir. Aucune traduction nécessaire de l’autre côté.',
          },
          {
            heading: 'Des étapes à suivre, dans l’ordre',
            text: 'Chaque guide se terminait en check-list : fais ceci, puis cela, vérifie avec ce frame. Les développeurs pouvaient le dérouler de haut en bas — et une fois la liste terminée, l’écran correspondait au design.',
          },
        ],
      },
    },

    process: {
      eyebrow: 'Des deux côtés de la transmission',
      titleLead: 'Design → code.',
      titleRest: 'La transmission, c’était moi.',
      rationale:
        'J’ai raccourci la boucle entre la direction et les développeurs, parce que le remède le moins cher aux allers-retours sans fin, c’est une personne qui parle les deux langues.',
      intro:
        'Avant cela, chaque décision de design rebondissait : CEO, directeur artistique, product manager, développeurs, et retour. J’ai raccourci la boucle — en décidant à la source, en briefant l’ingénierie avec précision, et en terminant moi-même le build dans le code pour mettre fin aux allers-retours.',
      steps: [
        {
          title: 'Décider à la source',
          text: 'Les décisions de design prises directement avec le CEO et le directeur artistique — nous trois comme décideurs, pour que la direction soit tranchée avant même d’atteindre un ticket.',
        },
        {
          title: 'Briefer via le PM',
          text: 'Des guides détaillés dans Figma — exactement ce qui doit être quoi, état par état — remis au product manager qui pilotait les équipes de développement. De la précision en entrée, pour que les questions ne reviennent pas en sortie.',
        },
        {
          title: 'Laisser le build atterrir',
          text: 'Les développeurs web, mobile et back-end ont livré la première version à partir de ces guides — à environ 80 % du but.',
        },
        {
          title: 'Boucler le dernier kilomètre dans le code',
          text: 'Puis je suis entré moi-même dans les dépôts front-end — des projets GitHub tournant dans des conteneurs Docker — et j’ai affiné le build jusqu’à ce que design et développement soient indiscernables. Plus de tours de retours ; je corrigeais, tout simplement.',
        },
      ],
      image: {
        caption: 'Le design, et son build — indiscernables, et c’est voulu.',
      },
      partners: {
        title: 'Entre qui je faisais le lien',
        items: [
          { label: 'CEO & directeur artistique', text: 'Le design décidé ensemble, à la source — sans relais, sans téléphone arabe.' },
          { label: 'Product manager', text: 'Mon canal vers les équipes de développement — briefées avec des guides Figma détaillés, pas des tickets vagues.' },
          { label: 'Ingénieurs', text: 'Web, mobile et back-end ont livré le premier build ; je l’ai terminé à leurs côtés dans les dépôts.' },
          { label: 'QA', text: 'Vérifiait le comportement après que ma passe de fidélité avait déjà rattrapé les écarts visuels.' },
        ],
      },
    },

    reflection: {
      title: 'Ce que construire mes propres designs m’a appris',
      text: 'Terminer le build moi-même a changé ma façon de concevoir : tout ce que je dessinais, je pouvais avoir à le coder ensuite, donc l’ambiguïté s’arrêtait au fichier Figma. Raccourcir la boucle entre un CEO, un directeur artistique, un PM et trois équipes de développement m’a appris que le remède le moins cher aux allers-retours sans fin, c’est une personne qui parle les deux langues — et l’app mobile, d’un héritage paysage à 2 étoiles à une refonte portrait notée 4,3, m’a appris quand s’appuyer sur ce que les utilisateurs connaissent et quand rompre avec.',
    },
  },
};
