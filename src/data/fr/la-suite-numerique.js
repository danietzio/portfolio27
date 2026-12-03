// SuiteFlow / La Suite Numérique — French text. Structure, images
// and numbers stay in content.js.
export default {
  hook: 'Six applications devenues un seul canevas.',
  title: 'SuiteFlow : repenser La Suite Numérique comme un seul canevas',
  subtitle: 'La Suite Numérique • LISN, Université Paris-Saclay • Recherche en IHM',
  tag: 'Prototype de recherche',

  summary:
    'La Suite Numérique est la réponse européenne à Google Workspace — mais elle est née comme une série d’applications séparées qui se ressemblent : un Zoom, un Gmail, un Excel, un Slack. Au LISN, sous la direction de Wendy Mackay, notre équipe de trois s’est demandé ce que pourrait être la suite si les applications se connaissaient vraiment — et a conçu SuiteFlow : un canevas où discussions, tableurs, appels et e-mails partagent une seule surface, une seule barre d’outils, et des données qui passent de l’une à l’autre par simple glisser.',
  role: 'Recherche & design en IHM — équipe de trois',
  team: 'LISN, Université Paris-Saclay — sous la direction de Wendy Mackay',
  tools: 'Papier, vidéo, Figma',
  outcome:
    'Un concept de design fonctionnel, démontré de bout en bout : un scénario — reprogrammer une réunion, déléguer le travail — mené à terme sans jamais quitter le canevas.',

  metrics: [
    { label: 'services séparés, repensés en un seul canevas partagé' },
    { label: 'méthodes de prototypage avant les pixels : papier, storyboards, walkthroughs, vidéo' },
    { label: 'capacités : workflows temporels, transfert de données entre apps, personnalisation' },
  ],

  nav: {
    overview: { label: 'Aperçu' },
    canvas: { label: 'Le canevas' },
    scenario: { label: 'Le scénario' },
    sharing: { label: 'Partage' },
    method: { label: 'Méthode' },
    reflection: { label: 'Bilan' },
  },

  sections: {
    overview: {
      problemEyebrow: 'Le problème',
      problemParagraphs: [
        'La Suite Numérique porte l’ambition française d’**un espace de travail européen souverain** — mais sa première génération reproduisait ce qu’elle remplaçait : une copie de Zoom, une copie de Gmail, une copie d’Excel, une copie de Slack. Des applications séparées, des fenêtres séparées, rien de partagé.',
        'Le vrai travail des gens — reprogrammer une réunion, recueillir des réponses, briefer un stagiaire — les traverse toutes. Chaque changement d’application était une couture par où fuyaient le contexte, les données et l’attention.',
      ],
      eyebrow: 'La réponse',
      titleLead: 'SuiteFlow.',
      titleRest: 'Un espace de travail où les applications se connaissent enfin.',
      rationale:
        'L’espace de travail de l’Europe ne devrait pas copier les silos qu’il remplace. Le canevas existe pour que le travail continue de circuler là où les applications s’arrêtaient.',
      paragraphs: [
        'Nous avons conçu un espace de travail bâti sur un canevas partagé : discussions, tableurs, documents, appels et e-mails vivent côte à côte comme des fenêtres sur une même surface, puisent dans **une seule barre d’outils partagée**, et s’échangent des données par **glisser-déposer** — chaque élément se comportant comme un substrat, pour que l’information garde son sens en se déplaçant. Et nous l’avons prouvé comme le labo prouve les choses : un vrai scénario, joué de bout en bout, du papier jusqu’au prototype vidéo.',
      ],
      ownership: {
        rows: [
          { term: 'L’équipe', detail: 'Nous trois, au LISN, sous la direction de Wendy Mackay' },
          { term: 'Concept & design d’interaction', detail: 'Le modèle de canevas, le menu marquee, la barre d’outils partagée, les flux entre applications' },
          { term: 'Prototypage papier', detail: 'Le premier canevas vivait sur papier, manipulé à la main' },
          { term: 'Storyboards & walkthroughs', detail: 'Des walkthroughs génératifs du scénario de planification' },
          { term: 'Prototype vidéo', detail: 'Le scénario complet, joué et filmé de bout en bout' },
          { term: 'Design haute fidélité', detail: 'Le canevas, les groupes, les accès et le stockage dans Figma' },
        ],
      },
    },

    work: {
      canvas: {
        eyebrow: 'Section 01',
        titleLead: 'Le canevas.',
        titleRest: 'Familier sur les bords, nouveau au centre.',
        rationale:
          'La nouveauté n’est dépensée que là où elle apporte une capacité. Les bords restent familiers pour que les mains sachent où aller ; le centre devient une seule surface partagée.',
        pos: {
          problem:
            'Remplacez six applications par quelque chose d’étranger, et personne ne vient. Les utilisateurs arrivent avec les modèles mentaux de Slack, Drive et Sheets — un nouvel espace de travail qui les ignore part de zéro confiance.',
          opportunity:
            'Garder les bords familiers — personnes et conversations à gauche, stockage en dessous, outils en bas, onglets en haut — et dépenser la nouveauté là où elle rapporte : au centre, où les applications deviennent des fenêtres sur une surface partagée.',
          solution:
            'Un espace de travail en canevas. La barre de gauche se lit comme Slack : équipes et personnes, conversations, fils. Les onglets du haut fonctionnent comme un navigateur — chacun son propre canevas pour son propre workflow. Le centre est nouveau : ouvrez une discussion, créez un tableur à côté, lancez un appel, rédigez un e-mail, le tout disposé comme sur un bureau.',
        },
        hero: {
          caption: 'Un onglet, une tâche : la discussion, l’appel et la feuille de présence partagent le même bureau.',
        },
        showcase: [
          {
            heading: 'Un seul geste vers n’importe quoi',
            text: 'Tracez un rectangle sur le canevas vide — comme on sélectionne des fichiers sur un bureau — et le menu marquee apparaît : choisissez un service et, sans relâcher, glissez vers vos personnes et équipes récentes. Un seul geste continu vous mène d’un espace vide à une discussion ouverte avec toute l’équipe design.',
          },
          {
            heading: 'Un stockage qui accepte tout',
            text: 'Le stockage cloud n’est pas réservé aux fichiers. Glissez-y un canevas entier et son dernier état est enregistré comme modèle réutilisable ; glissez-y un groupe de personnes, la transcription d’un appel, un sondage. S’il existe sur le canevas, il peut être conservé, réutilisé et partagé.',
          },
          {
            heading: 'Une barre d’outils pour toutes les applications',
            text: 'Nous avons observé que la plupart des outils de La Suite partagent les mêmes instruments de base — nous leur avons donc donné une seule barre d’outils. Le gras fonctionne dans le document, dans la cellule du tableur, dans la discussion. L’alignement aligne le texte d’un document — et les fenêtres sur le canevas. Appris une fois, utilisé partout. C’est l’**interaction instrumentale** en pratique — le modèle de Michel Beaudouin-Lafon où les outils sont des instruments à part entière, découplés de toute application (CHI 2000).',
          },
          {
            heading: 'Ancien monde, nouveau monde',
            text: 'D’un côté, six services séparés qui se ressemblent ; de l’autre, le canevas. La mise en page a gardé ce que les utilisateurs comprenaient déjà, si bien que le saut de capacités ne coûtait pas un saut d’apprentissage.',
          },
        ],
        grid: {
          title: 'Avant les pixels',
        },
      },

      scenario: {
        eyebrow: 'Section 02',
        titleLead: 'Le scénario.',
        titleRest: 'Reprogrammer une réunion sans quitter le canevas.',
        rationale:
          'Une vraie tâche, jouée de bout en bout — parce qu’un concept n’est prouvé que lorsque les données franchissent chaque frontière sans être ressaisies une seule fois. Les substrats, l’axe de recherche du labo, ont rendu cela testable.',
        pos: {
          problem:
            'Dans l’ancienne suite, cette course représente six applications : lire le message, sonder l’équipe, compter les réponses, faire la liste, planifier l’appel, envoyer l’e-mail. Les données sont ressaisies à chaque frontière.',
          opportunity:
            'Si chaque objet est un substrat — des données avec un comportement, pas une image de données —, alors un sondage reste tabulaire, une colonne reste une liste de personnes, une réunion reste rejoignable, où qu’on la glisse. Cela s’appuie sur les travaux du labo sur les **substrats d’information** (Webstrates — Klokmose, Eagan, Baader, Mackay & Beaudouin-Lafon, UIST 2015).',
          solution:
            'Nous avons joué une vraie tâche de bout en bout : Ross demande de déplacer la réunion d’accueil des stagiaires. De son premier message à l’e-mail final — sondage, tableur, liste de personnes, appel planifié, invitation —, rien n’est ressaisi et rien ne quitte le canevas.',
        },
        cast: [
          { role: 'Responsable de l’équipe design — demande à déplacer la réunion' },
          { role: 'RH — la reprogramme sans quitter le canevas' },
          { role: 'La nouvelle stagiaire — accueillie dans la section suivante' },
        ],
        showcase: [
          {
            heading: '1 — La demande arrive, calendrier compris',
            text: 'Le message de Ross arrive : déplacer la réunion d’accueil. Il a déjà glissé un créneau de son calendrier dans la discussion — pas une capture d’écran d’une date, un créneau vivant, prêt à être utilisé plus loin.',
          },
          {
            heading: '2 — Demander à l’équipe, là où elle parle déjà',
            text: 'Un geste marquee ouvre une discussion avec l’équipe design. Depuis les widgets de la barre d’outils partagée, un sondage tombe dans le fil : qui peut venir à la nouvelle date ? Les votes arrivent au fil des réponses.',
          },
          {
            heading: '3 — Le sondage devient un tableau',
            text: 'Glissez le sondage terminé sur le canevas et il devient un tableur — l’IA lit le contenu et nomme elle-même les colonnes : Name, Attending. Des lignes vivantes, pas une image collée.',
          },
          {
            heading: '4 — Demander à l’IA la liste des « oui »',
            text: 'Déposez l’instrument IA sur les deux colonnes et demandez : « qui vient ? » Il répond par un nouveau tableur — uniquement les personnes qui ont dit oui.',
          },
          {
            heading: '5 — Des personnes et une date font une réunion',
            text: 'Un nouvel appel vidéo s’ouvre sur le canevas. La liste des « oui » se glisse dans son champ de participants — tout le monde ajouté d’un coup — et le créneau d’origine de Ross se glisse comme horaire. La réunion est planifiée sans taper un seul nom. (Glisser une équipe entière depuis la barre de gauche fonctionne de la même façon — tout ce qui accepte des personnes accepte des personnes.)',
          },
          {
            heading: '6 — Le texte devient l’e-mail',
            text: 'Une simple note texte sur le canevas — « la réunion a été reprogrammée… » — est sélectionnée au marquee et transformée en e-mail : destinataires, pièces jointes, tout. La liste de personnes remplit le champ À ; la réunion elle-même tombe dans le corps. À la réception, l’invitation contient l’appel vivant : ouvrez l’e-mail, rejoignez la salle.',
          },
          {
            heading: 'Puis on range le bureau',
            text: 'Sélectionnez tout ce que la tâche a produit — discussion, tableur, appel, e-mail —, groupez-le, laissez l’IA suggérer son nom, et réduisez-le. Le canevas est propre ; tout le workflow attend dans une seule boîte, réouvrable dès qu’on en a de nouveau besoin.',
          },
        ],
        aside: {
          eyebrow: 'Prototype vidéo',
          heading: 'Ce même scénario, joué d’abord sur papier',
          text: 'Voici un **prototype vidéo** — une technique de design participatif issue des recherches de **Wendy Mackay** (Mackay & Fayard, CHI ’99) : l’interface est en papier, une main joue l’ordinateur, et la caméra cadre le tout comme un écran. Nous avons joué les sept étapes ci-dessus du début à la fin — assez bon marché pour être jeté, et pourtant assez réel pour être critiqué comme une expérience vécue, avant même qu’un seul pixel n’existe.',
          caption: 'Cliquez pour la regarder en plein écran.',
        },
      },

      sharing: {
        eyebrow: 'Section 03',
        titleLead: 'Partage.',
        titleRest: 'Rangez des choses ensemble, et elles sont partagées.',
        rationale:
          'La disposition spatiale dit déjà ce qui va ensemble. Nous avons donc fait du regroupement l’acte de partage, et laissé le contexte s’occuper de la comptabilité des permissions.',
        pos: {
          problem:
            'Accueillir Teresa, la stagiaire, à l’ancienne, c’est transférer cinq liens, régler les permissions de chacun et espérer qu’elle trouve ses tâches. Le partage est explicite, répétitif, et toujours à une case à cocher de l’erreur.',
          opportunity:
            'Sur un canevas, la disposition spatiale dit déjà ce qui va ensemble. Faisons du regroupement l’acte de partage — et laissons le système lire le contexte (échéances, personnes assignées) pour tenir la comptabilité.',
          solution:
            'Ross groupe le tableur, le document, l’enregistrement et la liste de tâches ; comme Teresa est assignée à l’intérieur, le groupe est partagé avec elle — sans boîte de dialogue de partage. Il limite son accès à deux colonnes du tableur et à une zone du document (le formulaire qu’elle doit remplir), l’IA suggère le nom du groupe, et une frise chronologique s’assemble d’elle-même à partir des échéances des tâches.',
        },
        hero: {
          caption: 'Un groupe : le travail, son statut, et qui peut toucher à quoi — dans un seul cadre.',
        },
        showcase: [
          {
            heading: 'Assigner en déposant une personne',
            text: 'Les tâches fonctionnent comme tout le reste : glissez Teresa depuis Équipes & personnes sur une tâche et elle est à elle ; déposez une équipe entière et elle appartient à tous. L’assignation est un geste, pas un formulaire.',
          },
          {
            heading: 'Un accès jusqu’à la colonne',
            text: 'L’accès limité ne se règle pas par fichier, mais par partie : deux colonnes du tableur, une zone du document. Teresa voit exactement le formulaire qu’elle doit remplir — le reste du document reste celui de Ross.',
          },
          {
            heading: 'Une frise que le groupe écrit lui-même',
            text: 'Comme les tâches groupées portent des échéances et des personnes assignées, la phase dessine sa propre frise sur le rail : la semaine 2, terminée et estompée, à l’arrière ; la semaine 3, en cours, au premier plan. L’histoire et le présent du projet, sur la même surface.',
          },
        ],
      },
    },

    process: {
      eyebrow: 'Comment nous y sommes arrivés',
      titleLead: 'La méthode.',
      titleRest: 'Le papier d’abord, les pixels en dernier.',
      rationale:
        'Les idées gagnent leur place en montant de fidélité en fidélité — chaque tour assez bon marché pour être jeté, chacun répondant à une question que le précédent ne pouvait pas trancher.',
      intro:
        'Ce concept n’a pas été dessiné directement dans Figma. Dans le labo de Wendy Mackay, les idées gagnent leur place en montant de fidélité en fidélité — chaque tour assez bon marché pour être jeté, chacun répondant à une question que le précédent ne pouvait pas trancher.',
      steps: [
        {
          title: 'Prototypes papier',
          text: 'Le canevas, ses fenêtres et ses glisser-déposer — en papier et manipulés à la main, pour que le modèle d’interaction puisse échouer vite et à moindre coût.',
        },
        {
          title: 'Storyboards',
          text: 'Le scénario de planification dessiné image par image — la demande de Ross, le sondage, le passage de relais à Teresa — pour trouver où les coutures entre applications font vraiment mal.',
        },
        {
          title: 'Walkthroughs génératifs',
          text: 'Parcourir ensemble la tâche storyboardée en générant des alternatives à chaque étape plutôt que de juger un seul design — le menu marquee et les glisser-déposer de substrats sont nés de ces sessions. Le format vient des **Generative Theories of Interaction** (Beaudouin-Lafon, Bødker & Mackay, TOCHI 2021).',
        },
        {
          title: 'Prototype vidéo',
          text: 'Le scénario complet — du message au sondage, au tableau, à la réunion, à l’e-mail — joué et filmé, pour que le concept puisse être critiqué comme une expérience, pas comme un wireframe.',
        },
        {
          title: 'Canevas haute fidélité',
          text: 'Seulement alors, Figma : le canevas, les groupes, les accès et le stockage conçus en haute fidélité, portant chaque décision déjà tranchée par les tours moins coûteux.',
        },
      ],
      image: {
        caption: 'L’idée à quatre niveaux de fidélité avant le moindre pixel.',
      },
      partners: {
        title: 'Qui était dans la pièce',
        items: [
          { text: 'Encadrement et méthode — la discipline de générer des alternatives avant de s’engager sur une seule.' },
          { label: 'L’équipe', text: 'Nous trois, à concevoir, prototyper et filmer ensemble — le concept appartient au groupe.' },
          { label: 'Le contexte de La Suite', text: 'Un écosystème de vrais services — et la contrainte que tout ce que nous proposions devait sembler atteignable depuis eux.' },
          { label: 'La littérature' },
        ],
      },
    },

    reflection: {
      title: 'Ce que le labo m’a appris',
      text: 'L’industrie m’a appris à converger vite ; le labo m’a appris à rester divergent plus longtemps — le menu marquee et les glisser-déposer de substrats ne sont apparus qu’après avoir cessé de polir une idée pour commencer à en générer beaucoup. Trois idées de SuiteFlow me restent : les workflows sont temporels, donc l’espace de travail devrait avoir une frise ; les données devraient franchir les frontières entre applications sans changer de sens ; et la familiarité est un matériau de design — nous n’avons dépensé la nouveauté que là où elle apportait une nouvelle capacité, et laissé tout le reste là où les mains des utilisateurs savaient déjà le trouver.',
    },
  },
};
