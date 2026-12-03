// Oar Health — French text. Structure, images and numbers stay in
// content.js. LinkedIn recommendations stay in their original
// English (quoted verbatim).
export default {
  hook: '23 % de personnes en plus ont accédé aux soins.',
  title: 'Concevoir l’expérience membre chez Oar Health',
  subtitle: 'Oar Health • Télémédecine • Product Design',
  tag: 'Étude de cas',

  summary:
    'Oar Health aide les gens à changer leur rapport à l’alcool grâce à un traitement médicamenteux accompagné. J’ai conçu le tableau de bord membre, l’espace Care+, le parcours d’inscription et le centre de messagerie — et mené la recherche qui a augmenté de 23 % la conversion de ce parcours.',
  role: 'Product Designer',
  team: 'Design, Produit, Clinique, Ingénierie',
  tools: 'Figma, Userlytics',
  outcome: '+23 % de conversion sur le parcours d’inscription. Un seul design system pour le web et le mobile.',

  metrics: [
    { label: 'de hausse sur le tunnel de conversion de l’inscription' },
    { label: 'surfaces produit : tableau de bord, Care+, inscription, messagerie' },
    { label: 'design system, porté du web jusqu’à l’app mobile' },
  ],

  testimonials: [
    { role: 'Product Manager, Oar Health', source: 'via LinkedIn' },
    { role: 'Product Designer, Oar Health', source: 'via LinkedIn' },
  ],

  nav: {
    overview: { label: 'Aperçu' },
    dashboard: { label: 'Tableau de bord' },
    careplus: { label: 'Care+' },
    intake: { label: 'Inscription' },
    research: { label: 'Recherche' },
    messaging: { label: 'Messagerie' },
    system: { label: 'Système' },
    process: { label: 'Process' },
    reflection: { label: 'Bilan' },
  },

  sections: {
    overview: {
      problemEyebrow: 'Le problème',
      problemParagraphs: [
        'S’inscrire à un traitement contre l’alcool est un moment chargé d’émotion. Le produit ne lui faisait pas honneur : un tableau de bord plat sans chemin guidé vers une première consultation, une inscription qui demandait des centaines de dollars avant qu’un clinicien ait dit oui, et un seul canal indifférencié pour toutes les questions.',
        'Des personnes motivées abandonnaient sur le pas de la porte.',
      ],
      eyebrow: 'La réponse',
      titleLead: 'Un seul système.',
      titleRest: 'De l’inscription au traitement, personne ne se perd.',
      rationale:
        'Chaque décision de cette page sert un seul objectif : réduire l’incertitude à un moment chargé d’émotion. Quand quelqu’un cherche de l’aide pour sa consommation d’alcool, la confusion est une raison d’abandonner.',
      paragraphs: [
        'Sur plusieurs cycles de livraison, j’ai repensé chaque surface que touche un membre — et je les ai reliées par un design system commun et par une recherche qui a changé notre façon de facturer les soins.',
      ],
      ownership: {
        rows: [
          { term: 'Tableau de bord membre', detail: 'D’une mise en page plate à une expérience qui tient compte de l’état du membre' },
          { term: 'Care+', detail: 'Un nouvel espace pour les ressources, les consultations et les questionnaires' },
          { term: 'Parcours d’inscription', detail: 'Refonte du tunnel de conversion, validée par des tests' },
          { term: 'Centre de messagerie', detail: 'Doorknob — un support à deux canaux' },
          { term: 'Recherche', detail: 'Étude A/B modérée → +23 %' },
          { term: 'Design system', detail: 'Des composants partagés entre web et mobile' },
          { term: 'Mentorat', detail: 'Accompagnement d’un designer junior sur l’app mobile' },
        ],
      },
    },

    work: {
      dashboard: {
        eyebrow: 'Section 01',
        titleLead: 'Le tableau de bord.',
        titleRest: 'Toujours une prochaine étape claire.',
        rationale:
          'J’ai choisi un tableau de bord qui tient compte de l’état du membre plutôt qu’un tableau plat, parce que les nouveaux membres n’ont pas besoin de plus d’informations — ils ont besoin de la seule prochaine étape vers les soins, impossible à manquer.',
        pos: {
          problem:
            'L’ancien tableau de bord était la même mise en page plate pour tout le monde. Les tâches de configuration obligatoires côtoyaient les données de traitement sans hiérarchie — les nouveaux membres ne savaient pas quoi faire ensuite, et bloquaient avant leur première consultation.',
          opportunity:
            'Si le tableau de bord comprenait où en était un membre dans son parcours, il pourrait guider au lieu de simplement afficher — et chaque étape terminée le rapprocherait des soins.',
          solution:
            'Un tableau de bord conscient de l’état du membre. Un écran d’accueil chaleureux et un suivi « 1 of 2 — Please Complete » guident la configuration ; une fois le compte actif, livraison, ordonnance et abonnement vivent dans des cartes faciles à parcourir, sous une barre de progression personnelle : membre depuis, date d’arrêt, jours sans alcool.',
        },
        hero: {
          caption: 'L’état actif : le traitement d’un coup d’œil.',
        },
        showcase: [
          {
            heading: 'Impossible à manquer',
            text: 'L’écran d’accueil et le suivi de progression guident les nouveaux membres à travers les antécédents médicaux et la vérification d’identité — avec « Finished » et « Incomplete » écrits en toutes lettres, jamais signalés par la seule couleur.',
          },
          {
            heading: 'Une consultation où l’on ne se perd pas',
            text: 'Se préparer avec les qualifications d’un clinicien nommé, rejoindre l’examen, et repartir en sachant exactement comment fonctionne la pharmacie.',
          },
          {
            heading: 'D’un tableau plat à un tableau qui vous connaît',
            text: 'L’ancien tableau de bord montrait la même chose à tout le monde. La refonte vous rejoint là où vous en êtes.',
          },
        ],
        grid: {
          title: 'Sur toutes les tailles d’écran',
        },
      },

      careplus: {
        eyebrow: 'Section 02',
        titleLead: 'Care+.',
        titleRest: 'Un lieu pour tout ce qui dépasse les tâches du jour.',
        rationale:
          'Care+ existe parce que le traitement est long. Le tableau de bord sert le présent ; le travail plus discret et continu du soin avait besoin de son propre espace.',
        pos: {
          problem:
            'Le tableau de bord était construit autour du jour même : tâches, livraisons, prochaine consultation. Tout le reste — comptes rendus de consultation, questionnaires, guides, articles d’aide — n’avait pas de place, et les membres quittaient le produit pour trouver des réponses.',
          opportunity:
            'Le traitement est long. Un espace dédié au travail plus discret et continu du soin pouvait maintenir l’engagement des membres entre les consultations — et répondre aux questions avant qu’elles ne deviennent des tickets de support.',
          solution:
            'Care+, un nouvel onglet conçu de zéro : Meetings & Surveys (comptes rendus de consultation, questionnaires) et un Help Center (FAQ, blog, guides et conseils, contact) dans une mise en page calme et facile à parcourir.',
        },
        hero: {
          caption: 'Care+ : le travail continu du traitement, à un onglet de distance.',
        },
        showcase: [
          {
            heading: 'D’une grille de cartes à deux sections claires',
            text: 'Soixante frames d’exploration ont fait passer Care+ d’une grille de cartes plate à une mise en page en deux sections qui sépare « mes soins » de « aidez-moi à comprendre ».',
          },
        ],
        grid: {
          title: 'À l’intérieur de l’espace',
        },
      },

      intake: {
        eyebrow: 'Section 03',
        titleLead: 'L’inscription.',
        titleRest: 'La confiance avant l’argent.',
        rationale:
          'Nous avons inversé l’ordre des paiements parce que la confiance devait venir d’abord : personne ne devrait parier son argent sur un médicament qu’un médecin n’a pas encore approuvé.',
        pos: {
          problem:
            'L’inscription demandait aux membres de s’engager sur des centaines de dollars de médicaments avant qu’un clinicien ait examiné leur dossier. Pour quelqu’un déjà anxieux à l’idée du traitement, c’était un mur — et le tunnel le montrait.',
          opportunity:
            'Et si le premier paiement correspondait à la première promesse ? Les membres étaient prêts à payer pour un examen clinique — ils n’étaient simplement pas prêts à parier sur un médicament qu’un médecin n’avait pas approuvé.',
          solution:
            'Inverser l’ordre : 15 $ aujourd’hui pour l’examen clinique, le médicament facturé seulement après l’approbation clinique. Afficher chaque total noir sur blanc, à l’écran, avec le moment du prélèvement sur chaque option de forfait.',
        },
        hero: {
          caption: 'Chaque forfait dit quand vous serez réellement débité.',
        },
        showcase: [
          {
            heading: 'Pas de calcul mental',
            text: 'L’écran récapitulatif affiche le total calculé : 15 $ à régler aujourd’hui, le forfait facturé après approbation. Pendant les tests, le groupe témoin devait le calculer lui-même.',
          },
          {
            heading: 'Tout le parcours, du début à la fin',
            text: 'De la page d’arrivée à la confirmation d’une traite : choix du forfait, compte, paiement de l’examen clinique, et une vision claire de la suite. Chaque étape indique où vous en êtes et ce qu’elle coûte.',
          },
        ],
      },

      research: {
        eyebrow: 'Section 04',
        titleLead: 'La recherche.',
        titleRest: 'Huit personnes, une hésitation, 23 %.',
        rationale:
          'J’ai testé avant de construire parce que l’écran le plus cher est celui que l’ingénierie construit deux fois. Huit sessions modérées ont trouvé l’insight qui a fait progresser le tunnel de 23 %.',
        lede: 'La refonte de l’inscription n’était pas une intuition. J’ai mené une étude A/B modérée sur Userlytics avec des participants correspondant à notre vrai public — des personnes qui voulaient changer et étaient ouvertes aux options.',
        studyMeta: [
          { term: 'Méthode', detail: 'Sessions modérées + variante A/B, Userlytics' },
          { term: 'Témoin (A)', detail: 'Forfait complet facturé d’emblée' },
          { term: 'Variante (B)', detail: '15 $ aujourd’hui, médicament après approbation' },
        ],
        chartEase: {
          title: 'Ont trouvé la décision d’achat facile',
          note: 'Seule différence entre les groupes : le moment où le médicament est facturé.',
          bars: [
            { label: 'Groupe A — paiement d’emblée', display: '0 %' },
            { label: 'Groupe B — paiement après approbation', display: '84 %' },
          ],
        },
        chartPlans: {
          title: 'Quel forfait les participants préféraient-ils ?',
          note: '« Je veux commencer petit avant de m’engager sur le long terme. »',
          bars: [
            { label: 'Forfait 3 mois', display: '66 %' },
            { label: 'Forfait 6 mois', display: '20 %' },
            { label: 'Forfait 12 mois', display: '14 %' },
          ],
        },
        findings: [
          {
            display: '80 %',
            title: 'Voulaient une formule sans engagement, au mois',
            text: 'Pour voir si ça marche avant de s’engager — une formule que nous ne proposions pas.',
          },
          {
            display: '100 %',
            title: 'Ont compris les coûts — quand ils étaient affichés',
            text: 'Le total calculé de la variante supprimait le calcul mental.',
          },
          {
            display: '64 %',
            title: 'Ont trouvé le prix élevé',
            text: 'Le moment du paiement et le paiement différé sont devenus les leviers de friction.',
          },
        ],
        result: {
          display: '23 %',
          strong: 'de hausse sur le tunnel de conversion de l’inscription',
          text: 'après la mise en production de la refonte : prélèvement différé, totaux affichés, délais d’examen et de livraison explicites.',
        },
        hero: {
          caption: 'La variante testée, annotations comprises.',
        },
      },

      messaging: {
        eyebrow: 'Section 05',
        titleLead: 'Doorknob.',
        titleRest: 'La bonne question atteint la bonne équipe.',
        rationale:
          'Deux canaux, parce qu’une question de facturation et une question sur un effet secondaire n’ont pas les mêmes enjeux — orienter selon l’intention respecte à la fois le membre et le clinicien.',
        pos: {
          problem:
            'Les membres n’avaient qu’un seul moyen indifférencié de nous joindre. Une question sur un effet secondaire pouvait attendre dans la même file qu’une question de facturation — la mauvaise attente, auprès de la mauvaise équipe.',
          opportunity:
            'Les questions administratives et médicales n’ont ni les mêmes enjeux, ni la même urgence, ni les mêmes personnes pour y répondre. Le centre de messagerie pouvait orienter selon l’intention dès le tout premier appui.',
          solution:
            'Doorknob : un centre de messagerie en panneau coulissant avec deux canaux — Customer Service pour l’abonnement et le compte, Medical Care pour le dosage et les effets secondaires — avec un historique des conversations en fils.',
        },
        hero: {
          caption: 'Deux canaux, un panneau, tout l’historique.',
        },
        showcase: [
          {
            heading: 'Chaque canal pose les bonnes questions',
            text: 'Customer Service s’ouvre sur un message libre. Medical Care demande d’abord : avez-vous commencé votre traitement, ressentez-vous des symptômes d’alerte — pour que l’équipe clinique trie avant même de lire un mot.',
          },
          {
            heading: 'Une conversation, pas un ticket',
            text: 'Un historique en fils avec un interlocuteur nommé, une mention de confidentialité dès le départ, et des attentes posées dans le fil lui-même : une réponse sous 72 heures.',
          },
          {
            heading: 'Des réponses cliniques lisibles d’un coup d’œil',
            text: 'L’équipe clinique transmet les plans de traitement dans le fil — dosage, horaires, livraison — avec un « Read Full Version » pour le détail qui ne tient pas dans une bulle.',
          },
          {
            heading: 'Il a fallu 287 frames pour y arriver',
            text: 'Tout a commencé par une simple barre latérale d’activité. Deux tours complets d’exploration — dont un concept de conseiller médical intégré au chat — ont convergé vers le modèle à canaux.',
          },
        ],
      },

      system: {
        eyebrow: 'Section 06',
        titleLead: 'Le système.',
        titleRest: 'Concevoir une fois, tenir partout.',
        rationale:
          'Le système existe pour que quatre surfaces ne puissent pas diverger : des états nommés en mots, jamais la couleur seule, des composants partagés du desktop jusqu’à l’app native.',
        pos: {
          problem:
            'Quatre surfaces, trois breakpoints et une app mobile en cours — conçues au cas par cas, elles auraient divergé en quelques mois.',
          opportunity:
            'Les mêmes composants qui rendaient le tableau de bord lisible — badges de statut, cartes, steppers, fils de messages — pouvaient devenir un langage commun à toutes les surfaces, mobile compris.',
          solution:
            'Une bibliothèque de composants qui sous-tend l’ensemble : des badges de statut qui associent toujours le mot à la couleur, des patterns de cartes, le stepper de consultation, les composants de messagerie, et des tokens de typographie et de couleur — réutilisés du desktop en 1440 px jusqu’à l’app native.',
        },
        hero: {
          caption: 'Le langage commun derrière chaque écran.',
        },
      },
    },

    process: {
      eyebrow: 'Derrière les écrans',
      titleLead: 'Le process.',
      titleRest: 'Comment le travail passait du mur Figma à la production.',
      rationale:
        'Une exploration large d’abord, une validation avant l’ingénierie — converger n’est honnête que s’il y avait de vraies alternatives entre lesquelles choisir.',
      intro:
        'Rien de tout cela n’a été livré par un designer seul. Chaque surface est passée par la même boucle : explorer large, converger avec ceux qui savent ce que j’ignore, valider avec des membres, transmettre avec précision, et rester présent après le lancement.',
      steps: [
        {
          title: 'Explorer large, volontairement',
          text: '129 frames pour le parcours de consultation, 287 pour Doorknob, 60 pour Care+. Diverger d’abord à moindre coût, pour que la convergence ait de vraies options entre lesquelles choisir.',
        },
        {
          title: 'Converger avec la clinique et le produit',
          text: 'Des revues hebdomadaires où les cliniciens corrigeaient le vocabulaire médical et les hypothèses de parcours, et où le produit reliait les décisions aux métriques du tunnel. Le modèle de messagerie à deux canaux est né dans l’une de ces réunions.',
        },
        {
          title: 'Valider avec de vrais membres',
          text: 'Des sessions modérées et une variante A/B sur Userlytics avant d’engager du temps d’ingénierie — l’étude sur l’inscription qui a révélé l’insight sur le moment du paiement.',
        },
        {
          title: 'Transmettre sans ambiguïté',
          text: 'Des specs annotées pour chaque état — Incomplete, Finished, Pending, vide, erreur — plus le comportement responsive en 1440, 1200 et 375, et des tokens que les ingénieurs pouvaient consommer directement. Les statuts des fichiers (« In review — not ready for development ») gardaient tout le monde honnête sur ce qui était définitif.',
        },
        {
          title: 'Rester présent après la transmission',
          text: 'Une QA design sur l’interface construite, côte à côte avec les ingénieurs — pour rattraper les écarts d’espacement, d’état et de texte avant que les membres ne les voient.',
        },
      ],
      image: {
        caption: 'Des specs annotées état par état, pour que l’ingénierie n’ait jamais à deviner.',
      },
      partners: {
        title: 'Qui était dans la pièce',
        items: [
          { label: 'Ingénierie', text: 'Vérifications de faisabilité avant le polish, transmissions annotées, et QA design partagée après chaque livraison.' },
          { label: 'Équipe clinique', text: 'Revoyait chaque parcours et chaque mot touchant au traitement — textes sur le dosage, étapes de consultation, consignes sur les médicaments.' },
          { label: 'Produit', text: 'Les données du tunnel cadraient les problèmes ; les résultats de recherche retournaient dans la roadmap sous forme de changements priorisés.' },
          { label: 'Design', text: 'Une critique hebdomadaire avec le designer junior que j’accompagnais — l’app mobile a gardé le même modèle d’états parce que nous l’avions raisonné ensemble.' },
        ],
      },
      teamPhoto: {
        caption: 'L’équipe design derrière l’expérience membre.',
      },
    },

    leadership: {
      eyebrow: 'Au-delà des écrans',
      title: 'Accompagner la déclinaison mobile',
      text: 'Pendant que l’expérience web était livrée, j’ai accompagné un designer junior qui adaptait le système à l’app mobile native — critiques hebdomadaires, décisions de composants partagées, et travail en binôme sur la façon dont le modèle d’états du tableau de bord se traduit en patterns mobiles. Les mêmes quatre états ont traversé les plateformes, ce qui nous a confirmé que le modèle était le bon.',
    },

    reflection: {
      title: 'Ce que j’en ai retenu',
      text: 'Le changement le plus impactant n’était pas un écran — c’était un ordre de paiement, trouvé en regardant huit personnes hésiter au même moment. Les moments de design les plus forts réduisaient l’incertitude : un total affiché, un clinicien nommé, une prochaine étape visible, un message orienté vers la bonne équipe. Et le mentorat m’a appris qu’un design system ne vaut que par le raisonnement qu’on peut transmettre à quelqu’un d’autre.',
    },
  },
};
