// Archive grid (home page) — French text, keyed by English title.
export default {
  heading: 'Autres travaux',
  intro: 'Des projets clients et de studio des années qui précèdent les études de cas',
  items: {
    BetterNow: {
      meta: 'One Item, Inc. • App iOS & iPad • 2017–2018',
      description:
        'Une application d’auto-évaluation du bien-être : on note chaque domaine de sa vie — sommeil, forme, relations, état d’esprit —, on indique l’importance de chacun, et on voit l’écart entre là où l’on est et là où l’on veut être. J’ai transformé l’ancienne application en un système moderne et épuré de plus de 50 écrans sur iPhone et iPad, des wireframes jusqu’à l’UI finale et un prototype interactif.',
      shots: [
        { title: 'Mes scores', text: 'Une carte de score dépliée — détails, historique, modification et partage réunis dans une seule feuille.' },
        { title: 'Tableau de bord & profil', text: 'Les écarts, l’indice BetterNow dans le temps, et le menu du compte.' },
        { title: 'Évaluation', text: 'Chaque domaine de vie noté dans une seule liste ; un appui ouvre le score, la couleur et la progression de la semaine.' },
        { title: 'Point quotidien', text: 'Une grille sur un seul écran pour mettre à jour les scores des jours passés en un coup d’œil.' },
        { title: 'Onboarding', text: 'Chargement et accueil, portés par la photographie apaisée de la marque.' },
        { title: 'Wireframes — détails du score & tableau de bord', text: 'La structure a été fixée en niveaux de gris avant tout design visuel.' },
        { title: 'Wireframes — parcours d’évaluation', text: 'Notation, historique et importance, cartographiés écran par écran.' },
        { title: 'Prototype interactif', text: 'Le parcours complet en mouvement, enregistré depuis le prototype cliquable (2:15).' },
      ],
    },
    DisProt: {
      meta: 'BioComputing UP, Université de Padoue • Base de données scientifique • 2024–25',
      description:
        'La refonte de DisProt, la base de données de protéines intrinsèquement désordonnées, curée à la main et utilisée par des chercheurs du monde entier. Pendant ma bourse de recherche, j’ai repensé toute l’interface — recherche, fiches protéines, visualiseur de features, statistiques et formation — et j’ai construit ce que j’avais conçu, en travaillant directement avec les curateurs qui l’utilisent chaque jour.',
      shots: [
        { title: 'Accueil & recherche', text: 'Une seule barre de recherche, les compteurs de la base en direct, et une navigation par organisme ou par jeu de données.' },
        { title: 'Fiche protéine', text: 'La liste des preuves d’une protéine — chaque annotation typée, codée par couleur et filtrable.' },
        { title: 'Visualiseur de features', text: 'Les régions désordonnées tracées le long de la séquence, reliées aux preuves en dessous.' },
        { title: 'Statistiques de version', text: 'Nombre d’annotations et composition en acides aminés, réorganisés en tableaux lisibles.' },
        { title: 'Formation', text: 'Cours et tutoriels enregistrés pour les curateurs et les utilisateurs de la base.' },
      ],
    },
    'Fitness 21': {
      meta: 'App santé & forme • 2019–2020',
      description:
        'Une application de cours audio pour prendre de meilleures habitudes : séances de sport, méditation et cours sur le bonheur guidés à écouter, avec un tableau de bord qui transforme l’écoute en séries, en scores d’habitude et en frise quotidienne.',
      shots: [
        { title: 'L’app en mouvement', text: 'Le parcours enregistré depuis le prototype.' },
        { title: 'Découverte des cours', text: 'Cours à la une avec un lecteur « à écouter aujourd’hui », grilles par catégorie et un fil « bientôt disponible ».' },
        { title: 'Séance & tableau de bord', text: 'Le thème sombre des séances, et le tableau de bord des habitudes — jauge de score, heures d’écoute et frise de la journée.' },
      ],
    },
    ONYX: {
      meta: 'Client hôtelier • Plateforme de réservation',
      description:
        'Une plateforme de réservation pour un réseau d’hôtels construit autour des séjours remboursables et d’un programme de fidélité. J’ai conçu tout le tunnel — de la page d’accueil à la recherche, au choix de la chambre et à la comparaison des tarifs —, avec un récapitulatif qui tient le total à jour à chaque étape.',
      shots: [
        { title: 'Page d’accueil', text: 'Une seule barre de recherche sur la promesse, des signaux de confiance sous la ligne de flottaison, et des séjours à parcourir par style de voyage.' },
        { title: 'Résultats de recherche', text: 'Liste et carte en direct côte à côte, avec filtres rapides et indices de rareté sur les hôtels très demandés.' },
        { title: 'Choix de la chambre', text: 'Les chambres comparées d’un coup d’œil ; le récapitulatif construit le prix au fil des choix.' },
        { title: 'Tarifs & paiement', text: 'Chaque chambre se déplie en tarifs flexible, prépayé et petit-déjeuner inclus — avec le prix membre à côté de chacun.' },
      ],
    },
    APICURON: {
      meta: 'BioComputing UP, Université de Padoue • Plateforme scientifique • 2024–25',
      description:
        'APICURON reconnaît le travail invisible de la science : la plateforme agrège l’activité de curation de bases partenaires comme DisProt, Reactome et Pfam, et la transforme en profils, badges, médailles et classements pour les biocurateurs qui la font. Pendant ma bourse de recherche, j’ai repensé la plateforme — et construit ce que j’avais conçu, en Angular.',
      shots: [
        { title: 'Accueil', text: 'La promesse en un écran — ce que reconnaît APICURON, les chiffres en direct, les meilleurs contributeurs et les ressources partenaires.' },
        { title: 'Profil de curateur', text: 'Le parcours d’un chercheur, base par base — scores, médailles, badges et l’historique complet de ses contributions.' },
        { title: 'Curateurs', text: 'Chaque biocurateur sous forme de carte — ORCID, affiliation et bases auxquelles il contribue, avec recherche et filtres.' },
      ],
    },
    'DOME Registry': {
      meta: 'ELIXIR • BioComputing UP, Université de Padoue • 2024–25',
      description:
        'DOME est une initiative communautaire du groupe Machine Learning d’ELIXIR pour rendre les méthodes d’apprentissage automatique en sciences du vivant transparentes et reproductibles ; le Registry en est la base publique et consultable de descriptions de méthodes. Pendant ma bourse de recherche, j’ai conçu la plateforme web du Registry — et, comme pour DisProt, construit ce que j’avais conçu, en Angular.',
      shots: [
        { title: 'Accueil', text: 'Le Registry en un écran — compteurs en direct, dernières publications annotées avec leur score DOME, et une seule action : Parcourir.' },
        { title: 'À propos de DOME', text: 'Les recommandations et le Registry expliqués dans un seul récit qui défile, en thème sombre dans le bleu profond et l’orange de la marque.' },
        { title: 'Statistiques', text: 'Les chiffres de tout le Registry, les revues annotées et la distribution des scores DOME, en graphiques vivants.' },
      ],
    },
    HouseLord: {
      meta: 'Client privé • Plateforme de gestion locative',
      description:
        'Un site vitrine pour un service de gestion locative à distance — les propriétaires confient annonces, entretien et encaissement des loyers à une équipe à distance. J’ai conçu tout le site comme un système responsive, chaque page résolue pour ordinateur et mobile côte à côte.',
      shots: [
        { title: 'Accueil', text: 'La promesse — « la gestion locative réinventée » — avec les services, la preuve sociale et une action répétée : essayer gratuitement.' },
        { title: 'Tarifs', text: 'Une seule offre, énoncée simplement sur les visuels du produit, avec une FAQ qui répond aux objections sur la même page.' },
        { title: 'Blog', text: 'Articles filtrés par catégorie dans une liste épurée, qui passe en cartes sur une colonne sur mobile.' },
        { title: 'Contact', text: 'Carte, formulaire et FAQ sur une seule page — chaque chemin vers un humain reste court.' },
      ],
    },
    Hexabot: {
      meta: 'App mobile • 2024',
      description:
        'Un centre de commande pour une flotte de robots autonomes qui exploitent et cultivent la Lune. Un seul écran de téléphone pilote dix robots : un accueil de triage qui ne montre que ce qui demande une action, des files de tâches à composer et lancer, une carte en direct de chaque unité, et un assistant vocal — demandez ce qui requiert votre attention, assignez une tâche par son nom, c’est fait.',
      shots: [
        { title: 'Le système d’un coup d’œil', text: 'Assignation des tâches, accueil de triage, carte en direct et assistant vocal — quatre surfaces, une flotte.' },
        { title: 'États de la carte', text: 'Toute la flotte sur le terrain lunaire ; les filtres atténuent le bruit, et un robot sélectionné indique son statut et sa distance.' },
        { title: 'Tâches & triage', text: 'Des files construites à partir de catégories de tâches — système, extraction, cultures — avec redirections vers des lieux nommés ; l’accueil trie les robots par urgence.' },
        { title: 'Commande vocale', text: '« Quels robots attendent une action de ma part ? » — l’assistant répond avec des cartes, prend un ordre et confirme son exécution.' },
      ],
    },
  },
};
