// Thinking Machine — French text. Structure, images and numbers
// stay in content.js.
export default {
  hook: 'Une IA qui trouve l’argent caché dans les factures télécom.',
  title: 'Concevoir pour la densité chez Thinking Machine',
  subtitle: 'Thinking Machine • IA B2B • Product Design',
  tag: 'Étude de cas',

  summary:
    'Thinking Machine est une entreprise d’IA B2B qui trouve les économies cachées dans les dépenses télécom, IT et cloud des grandes entreprises — en lisant des factures et des contrats de 26 pays, en 18 langues. Comme designer via Toptal, j’ai conçu la plateforme de bout en bout : un onboarding qui montre l’argent d’abord, un tableau de bord honnête sur son propre état, une file de revue où des humains valident chaque trouvaille de l’IA, des hiérarchies de centres de coûts que les clients construisent eux-mêmes — et une page qui avoue ce que les données ne peuvent pas dire. Quelques mois plus tard, ils m’ont rappelé pour une seconde mission : réorganiser la navigation de tout ce que la plateforme était devenue.',
  role: 'UI/UX Designer (via Toptal)',
  team: 'CEO, ingénieurs ML, ingénieurs back-end & front-end',
  tools: 'Figma',
  outcome:
    'Deux missions : la plateforme complète, puis — quand elle a fini par se dépasser — le système de navigation qui l’a rendue de nouveau lisible.',

  metrics: [
    { label: 'pays dont les factures passent par une seule plateforme' },
    { label: 'langues dans lesquelles l’IA lit les contrats' },
    { label: 'missions — ils sont revenus pour la navigation' },
    { label: 'de temps de développement en moins grâce à la plateforme configurable' },
  ],

  testimonials: [
    {
      // Quoted verbatim (LinkedIn) — kept in the original English.
      role: 'Fondateur & CEO, Thinking Machine',
      source: 'via LinkedIn',
    },
  ],

  nav: {
    overview: { label: 'Aperçu' },
    onboarding: { label: 'Onboarding' },
    dashboard: { label: 'Tableau de bord' },
    savings: { label: 'Revue des économies' },
    structure: { label: 'Structure' },
    analytics: { label: 'Analyses' },
    navigation: { label: 'Navigation' },
    reflection: { label: 'Bilan' },
  },

  sections: {
    overview: {
      problemEyebrow: 'Le problème',
      problemParagraphs: [
        'Les entreprises paient trop cher leurs télécoms, leur IT et leur cloud parce que personne ne sait vraiment lire ses propres factures : des milliers de PDF en 18 langues, des frais qui s’éloignent discrètement des termes du contrat, des services que personne n’utilise depuis un an. L’IA de Thinking Machine savait trouver l’argent — mais des trouvailles d’IA sur de l’argent ne valent rien tant qu’une équipe finance ne peut pas **les voir, les interroger et les valider**.',
      ],
      eyebrow: 'Le projet',
      titleLead: 'Une plateforme qui lit l’illisible.',
      titleRest: 'Et qui mérite qu’on la croie.',
      rationale:
        'Chaque écran répond à une seule question : comment rendre lisible un mur de facturation d’entreprise sans rien en cacher ? La densité était la matière — et la confiance, le produit.',
      paragraphs: [
        'J’ai conçu la plateforme de bout en bout — une centaine d’écrans, de la première visite jusqu’à l’analyse la plus détaillée. Le design avait deux missions qui tirent en sens opposés : compresser d’énormes volumes de facturation multi-pays en quelque chose qui se parcourt d’un œil, et garder chaque compression honnête — chaque chiffre traçable jusqu’à une facture, chaque recommandation de l’IA en attente d’une décision humaine, chaque trou dans les données déclaré plutôt que masqué.',
      ],
      ownership: {
        rows: [
          {
            term: 'Toute la surface',
            detail:
              'Onboarding, tableau de bord, revue des économies, configuration, centres de coûts, documents, base de données, analyses, support — un seul système de patterns sur toute la plateforme, en deux missions.',
          },
          {
            term: 'Design de données',
            detail:
              'Tableaux, files de revue, hiérarchies et six familles de graphiques (barres, anneaux, Sankey, cartes, jauges, arcs de roaming) pour de très grands jeux de données.',
          },
          {
            term: 'États & confiance',
            detail:
              'États vide, en analyse, prêt et verrouillé pour chaque module ; des pages de méthodologie et d’avertissement qui expliquent le raisonnement de l’IA et ses limites.',
          },
          {
            term: 'Moments de croissance',
            detail:
              'La structure freemium : ce que voient les utilisateurs gratuits, où commence Pro, et comment les moments d’upgrade apparaissent sans bloquer le travail.',
          },
        ],
      },
    },

    work: {
      onboarding: {
        eyebrow: 'Section 01',
        titleLead: 'Onboarding.',
        titleRest: 'Montrer l’argent avant de demander quoi que ce soit.',
        rationale:
          'L’onboarding B2B collecte d’habitude les données d’abord et livre la valeur ensuite. Nous l’avons inversé : trois questions, une estimation instantanée des économies — et seulement ensuite un compte. Le chiffre se charge de convaincre.',
        pos: {
          problem:
            'Demander à un directeur financier de téléverser des factures sensibles sur une plateforme d’IA inconnue, c’est beaucoup demander. Un formulaire d’inscription rempli de champs, avec la valeur cachée quelque part derrière, le perd avant la fin du premier écran.',
          opportunity:
            'L’IA pouvait estimer les économies à partir de trois réponses — pays des fournisseurs, dépenses annuelles, catégories. Si la première chose qu’un visiteur voit est son propre chiffre, le reste de l’onboarding devient un chemin vers ce chiffre, pas un péage devant lui.',
          solution:
            'Une ouverture en trois étapes : parlez-nous de vous → découvrez votre estimation (dans la démo : « we estimate to save you $102.00K, for a flat cost of $52.00K ») → créez un compte pour en profiter. L’écran d’estimation vend lui-même la méthode, catégorie par catégorie : couper les services hérités, dégrouper les comptes, aligner les tarifs sur les contrats existants, repérer les erreurs de facturation.',
        },
        hero: {
          caption: 'Le premier chiffre qu’un visiteur voit, c’est le sien. (Données de démo.)',
        },
        showcase: [
          {
            heading: 'Trois façons de confier ses documents',
            text: 'Transmettre ses documents est avant tout une **décision de confiance** ; c’est donc devenu trois niveaux explicites : téléverser soi-même ses factures ; nous confier ses identifiants pour que nous les téléchargions ; ou signer une lettre d’autorisation pour que nous traitions directement avec les fournisseurs. Chaque niveau échange de l’effort contre de la délégation — et chacun se termine par une confirmation claire de la suite.',
          },
          {
            heading: 'L’attente fait partie du produit',
            text: 'L’analyse d’une année de factures par l’IA n’est pas instantanée : les écrans de confirmation disent donc exactement ce qui a été reçu et quand le tableau de bord sera prêt — « within 24h–1w » — au lieu de laisser un silence entre l’envoi et la valeur.',
          },
          {
            heading: 'Un humain à portée de clic, sur chaque écran',
            text: 'Les acheteurs en entreprise veulent pouvoir joindre une personne avant de faire confiance à une machine. « Book a Call » vit en permanence dans l’en-tête, les panneaux d’aide le rappellent en contexte, et le tiroir de support associe les messages à un code d’appel — pour que la plateforme d’IA ne semble jamais déserte.',
          },
        ],
      },

      dashboard: {
        eyebrow: 'Section 02',
        titleLead: 'Le tableau de bord.',
        titleRest: 'Honnête sur son propre état.',
        rationale:
          'Un tableau de bord est une promesse sur des données qui ne sont peut-être pas encore arrivées. Quatre états explicites — vide, en analyse, prêt, verrouillé — pour que la plateforme ne prétende jamais en savoir plus qu’elle n’en sait.',
        pos: {
          problem:
            'Le Summary Report doit servir un client au jour un (aucun document), au jour trois (analyse en cours), au jour dix (tout est prêt) et en offre gratuite (une partie derrière le paywall). Une seule mise en page ne peut pas honnêtement prétendre aux quatre.',
          opportunity:
            'Faire des états eux-mêmes des designs à part entière. Si « votre tableau de bord n’est pas encore prêt » est un moment conçu plutôt qu’une page cassée, l’attente se lit comme la machine qui travaille — pas comme le produit qui échoue.',
          solution:
            'Un tableau de bord, quatre états : un état vide illustré qui explique pourquoi il est vide ; un squelette complet pendant l’analyse ; l’état prêt — tuiles de dépenses, un graphique de fourchette d’économies (démo : de 63 524 £ à 138 892 £ par an), une carte des régions, le tableau des opportunités immédiates, un historique des dépenses en direct ; et un état verrouillé Pro où des lignes floutées montrent exactement ce qu’un upgrade débloque.',
        },
        hero: {
          caption: 'L’état prêt : une année de dépenses, un seul écran. (Données de démo.)',
        },
        showcase: [
          {
            heading: 'Quatre états, une seule vérité',
            text: 'Vide, en analyse, prêt, verrouillé — côte à côte. Chaque état dit à l’utilisateur où en sont réellement ses données ; aucun ne simule la complétude. L’état squelette à lui seul a éliminé la plupart des questions « c’est cassé ? » avant même qu’elles existent.',
          },
          {
            heading: 'Une fourchette, pas une promesse',
            text: 'Le chiffre d’économies principal est volontairement une **fourchette** — « de 63 524 £ à 138 892 £ » — avec des bascules réel / prévu. Les estimations présentées comme des chiffres exacts sont démenties par la réalité ; les fourchettes gagnent une confiance qu’elles peuvent tenir.',
          },
          {
            heading: 'Basic et Pro : un paywall qui montre au lieu de cacher',
            text: 'L’offre gratuite n’est pas un produit amputé — c’est un **aperçu d’un produit plus complet**. Les modules réservés à Pro portent leur badge dans la barre latérale, le tableau de bord verrouillé floute de vraies lignes au lieu de les cacher, et la carte d’upgrade nomme exactement ce que l’abonnement annuel débloque. Un paywall à travers lequel on voit convertit mieux qu’un mur — et il ne ment jamais sur ce qu’il y a derrière.',
          },
        ],
      },

      savings: {
        eyebrow: 'Section 03',
        titleLead: 'La revue des économies.',
        titleRest: 'L’IA recommande. Le client décide.',
        rationale:
          'Personne ne laisse une machine résilier ses lignes téléphoniques. Chaque trouvaille de l’IA arrive dans une file de revue — approuver ou rejeter — pour que chaque économie porte une signature humaine. La traçabilité était la fonctionnalité.',
        pos: {
          problem:
            'L’IA trouve cinq types d’argent : services inutilisés, produits inutilisés, forfaits moins chers chez le fournisseur actuel, erreurs de facturation, utilisateurs en trop. Mais une recommandation appliquée automatiquement sur une infrastructure d’entreprise en production est un risque, pas une fonctionnalité — et une recommandation inexpliquée n’est que du bruit.',
          opportunity:
            'Traiter les recommandations comme une file de travail, pas comme un rapport : des statuts, des actions groupées et une piste d’audit. Et traiter le raisonnement de l’IA comme de la documentation : chaque catégorie explique comment ses trouvailles sont produites et quoi en faire.',
          solution:
            'Chaque catégorie s’ouvre sur une file à trois onglets — dans la démo, Under Review (100), Approved (30), Rejected (15) — avec tout sélectionner, approbation / rejet groupés, détail par service jusqu’à la ligne de facture, et un rapport téléchargeable pour ceux qui ne sont pas dans la pièce. « Recommendation pending your approval » est la posture par défaut du système.',
        },
        hero: {
          caption: 'Chaque ligne, c’est de l’argent ; chaque décision, c’est une personne. (Données de démo.)',
        },
        showcase: [
          {
            heading: 'L’IA montre son raisonnement',
            text: 'Chaque catégorie est livrée avec une page **Méthodologie** — « comment les opportunités sont trouvées » : chaque type d’usage extrait des factures, le texte lu dans toutes les langues quand l’usage est décrit plutôt que chiffré, les frais mensuels rapprochés service par service, les dates de dernière utilisation retracées à travers l’historique des factures. À côté, « How to improve » transforme les trouvailles en actions.',
          },
          {
            heading: 'Identifié vs réalisé',
            text: 'Deux modes du même résumé : ce que l’IA a **identifié** (démo : de 65 000 $ à 123 000 $ par an sur les cinq catégories) et ce que le client a réellement **réalisé** en approuvant et en agissant. L’écart entre les deux chiffres est la liste de tâches du produit.',
          },
        ],
        aside: {
          eyebrow: 'Une honnêteté conçue',
          heading: 'Une page qui avoue ce que les données ne peuvent pas dire',
          text: 'La plateforme a une section **Disclaimer** — pas des petits caractères juridiques, mais des graphiques : les dépenses traitées face à celles dont l’usage par service manque, les fournisseurs qui ne donnent que des totaux par compte, comment lire un trou dans les barres. Elle apprend aux clients à voir les limites de l’analyse — et exactement quelles factures détaillées demander pour les combler. Un produit qui montre ses angles morts gagne la confiance plus vite qu’un produit qui prétend ne pas en avoir.',
          caption: 'Cliquez pour l’afficher en plein écran.',
        },
      },

      structure: {
        eyebrow: 'Section 04',
        titleLead: 'Structure.',
        titleRest: 'Des hiérarchies d’entreprise, construites sans ingénieurs.',
        rationale:
          'Il n’y a pas deux entreprises avec le même organigramme, et une structure sur mesure veut d’habitude dire du développement sur mesure. Des modèles pour les formes courantes, un assistant pour le reste — la configuration est devenue du self-service.',
        pos: {
          problem:
            'Les économies n’ont de sens que lorsqu’elles correspondent à la structure du client — sites, franchises, centres de coûts, comptes généraux. Coder en dur la hiérarchie de chaque client aurait fait de chaque onboarding un projet d’ingénierie.',
          opportunity:
            'La plupart des clients entrent dans quelques formes — facturation par site, par franchise, contrat complexe — et les autres ont besoin de liberté. Proposer les formes comme modèles et la liberté comme constructeur, et la plateforme se configure d’elle-même.',
          solution:
            'Les centres de coûts partent de quatre modèles — Site Billing, Franchise Billing, Complex Contract ou **Build Yourself**. Un assistant en trois étapes (informations → services → répartition) crée des hiérarchies jusqu’à cinq niveaux, assigne les services par famille et catégorie avec des filtres et/ou, et répartit les coûts en pourcentages. Le résultat s’affiche comme une arborescence dépliable avec comptes généraux et curseurs de répartition par ligne.',
        },
        hero: {
          caption: 'Toute l’organisation d’un client, assemblée à partir d’un modèle et d’un assistant. (Données de démo.)',
        },
        showcase: [
          {
            heading: 'L’assistant qui a remplacé un backlog',
            text: 'Create Hierarchy se déroule en trois étapes : nom, niveaux et répartition ; puis les services choisis par famille, catégorie et filtres logiques ; puis les pourcentages par niveau. Ce qui était une demande de changement est devenu un parcours de deux minutes — le pattern derrière les **30 à 40 % de temps de développement en moins** que la plateforme a permis.',
          },
          {
            heading: 'Le reste de la tuyauterie',
            text: 'Les mêmes patterns portent toute la configuration : gestion des utilisateurs avec des permissions par rôle (les admins approuvent, les analystes préparent), un centre documentaire avec le statut d’analyse de chaque fichier, et la Database — le registre brut des fournisseurs, types de services et pays derrière chaque chiffre affiché plus haut.',
          },
        ],
        grid: {
          title: 'Autour de la configuration',
        },
      },

      analytics: {
        eyebrow: 'Section 05',
        titleLead: 'Analyses.',
        titleRest: 'Quatre regards sur le même argent.',
        rationale:
          'Des données denses, ce n’est pas un seul problème — produits, fournisseurs, services et usage posent chacun une question différente. Chaque regard a reçu le graphique que sa question méritait : Sankey pour les flux, carte pour la géographie, jauge pour les forfaits.',
        pos: {
          problem:
            'Un parc télécom, ce sont des milliers de services chez des dizaines de fournisseurs et de pays. Une page de graphiques générique noierait l’utilisateur ou appauvrirait les données — le dilemme de toute surface analytique, à l’échelle d’une grande entreprise.',
          opportunity:
            'Les équipes finance ne demandent pas « montrez-moi tout » ; elles demandent où va l’argent (produits), qui facture quoi (fournisseurs), ce qui tourne où (services) et qui consomme combien (usage). Quatre questions — quatre regards conçus sur mesure, sur un seul jeu de données.',
          solution:
            'Products suit les dépenses dans un **Sankey** — du type de service au pays, au fournisseur, puis au produit ; Suppliers compare le coût facturé aux totaux de compte par fournisseur ; Services cartographie le parc sur une carte du monde et par centre de coûts ; Usage distingue national, international et roaming — jusqu’à une carte des arcs de roaming entre pays. Des filtres partagés partout : pays, type de service, date, centre de coûts.',
        },
        hero: {
          caption: 'Là où l’argent circule vraiment. (Données de démo.)',
        },
        showcase: [
          {
            heading: 'L’usage, à trois niveaux de zoom',
            text: 'Par service (jauges et totaux), par zone (national / international / roaming) et par lieu — une carte du monde des arcs de roaming qui montre exactement quelles routes brûlent le budget. Plus on zoome, plus l’économie est précise.',
          },
          {
            heading: 'Des tableaux qui se déplient au lieu de submerger',
            text: 'La vue des services par centre de coûts garde des lignes d’une seule hauteur — centre de coûts, appels, data, nombre, total — et laisse chacune se déplier sur place pour le détail. Le même pattern de divulgation progressive que j’ai réutilisé plus tard pour les analyses mobiles de Backgammon Galaxy.',
          },
        ],
      },

      navigation: {
        eyebrow: 'Phase 2',
        titleLead: 'Navigation.',
        titleRest: 'La plateforme avait dépassé sa propre carte.',
        rationale:
          'La phase 1 a construit les pièces ; la phase 2, les couloirs. Nous avons tout réorganisé autour de ce que font les clients — Overview, Optimize, Negotiate, Audit, Workflow, Database — plutôt qu’autour de ce qu’est le logiciel.',
        pos: {
          problem:
            'Des mois après la sortie de la phase 1, le client est revenu avec un autre problème : la plateforme avait grandi — plus de services, plus de modules, plus de types de documents — et les utilisateurs ne trouvaient plus ce dont ils avaient besoin. Pire, passer d’un service à un autre obligeait à revenir en arrière à travers tout ce qui se trouvait entre les deux.',
          opportunity:
            'Les modules étaient organisés selon la façon dont le logiciel avait été construit, pas selon la façon dont les clients travaillent. La journée d’une équipe finance est une suite de verbes — avoir une vue d’ensemble, optimiser les dépenses, négocier les contrats, auditer, gérer le workflow, consulter les registres. Nommez la navigation d’après ces verbes, et chaque page trouve sa place évidente.',
          solution:
            'Un système de navigation, pas un menu : une barre latérale par tâches (six verbes, chacun se dépliant en catégories et en pages), un annuaire **Site Navigation** consultable et accessible depuis chaque écran, un fil d’Ariane avec des onglets par page, et un encart « About This Page » sur chaque page — pour qu’aucun écran ne soit jamais une impasse.',
        },
        hero: {
          caption: 'Toute la plateforme sur une page : groupée par tâche, étiquetée par catégorie, consultable. (Données de démo.)',
        },
        showcase: [
          {
            heading: 'Organisé par verbe, pas par module',
            text: 'La nouvelle barre latérale nomme ce que fait le client, pas ce que contient le logiciel : **Overview, Optimize, Negotiate, Audit, Workflow, Database**. Chaque verbe se déplie en catégories — Spend, Telecom, IT Hardware — et en pages : une arborescence à deux niveaux qui contient la plateforme agrandie sans l’enterrer. Les six mêmes verbes structurent l’annuaire, si bien que la barre latérale et la carte sont toujours d’accord.',
          },
          {
            heading: 'Aucune page n’est une impasse',
            text: 'Chaque page porte sa propre signalétique : un fil d’Ariane vers son service, un encart **About This Page** et des visites guidées — « How the filtering works », pas à pas, avec précédent et suivant — écrites dans l’interface elle-même. Et quand la signalétique ne suffit pas, les issues de secours sont toujours à portée : « Can’t find the page you’re looking for? », « Ask AI Expert », « Get insights from this table ». La documentation vit là où naît la confusion.',
          },
          {
            heading: 'La refonte en dessous',
            text: 'Résoudre honnêtement la navigation voulait dire toucher à tout ce qu’elle relie : la phase 2 est donc devenue une nouvelle version de la plateforme — un pipeline documentaire reconstruit, affiché comme un stepper en direct (décompression, conversion, détection de doublons, chaque étape avec sa progression et ses états), et un système de thèmes qui a permis de livrer tout le produit **en marque blanche** sous l’identité d’un partenaire.',
          },
        ],
        grid: {
          title: 'Autour de la seconde mission',
        },
      },
    },

    reflection: {
      title: 'Ce que la densité m’a appris',
      text: 'Une centaine d’écrans de facturation d’entreprise m’ont appris que la densité ne se résout pas en cachant des données — elle se résout par la structure : des états, des files, des hiérarchies et des graphiques qui répondent chacun à une seule question. Ils m’ont aussi appris comment les produits d’IA gagnent la confiance : pas en revendiquant leur précision, mais en montrant leur raisonnement — des files de revue où des humains valident, des pages de méthodologie qui expliquent les trouvailles, un avertissement qui cartographie ses propres angles morts. Les patterns de tableaux construits ici sont devenus des réflexes ; quand Backgammon Galaxy m’a plus tard confié un écran de téléphone et une montagne de statistiques de joueurs, je savais déjà ce qui mérite le premier écran et ce qui attend derrière un appui.',
    },
  },
};
