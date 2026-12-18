// ─────────────────────────────────────────────────────────────
// Version française — TEXT ONLY.
//
// Same shape as content.js; anything left out falls back to the
// English. Images, themes, links and numbers stay in content.js.
// Arrays of projects / sections / nav pills / experience / other
// works are keyed by slug / id / company / title (see
// src/i18n/merge.js), so reordering in content.js is safe.
// Write with ordinary spaces before : ; ? ! — French typography
// (narrow no-break spaces) is applied automatically.
// ─────────────────────────────────────────────────────────────

import thinkingMachine from './thinking-machine.js';
import backgammonGalaxy from './backgammon-galaxy.js';
import laSuite from './la-suite-numerique.js';
import oarHealth from './oar-health.js';
import otherWorks from './other-works.js';

const fr = {
  profile: {
    role: 'Product Designer',
    heroStatement: '**Je suis Dani.** Je conçois le produit — puis je construis l’interface.',
    homeNote: {
      hello: ['Bonjour', 'Bonjour', 'Bonsoir'],
      title: 'voici tout ce qui ne tenait pas dans mon CV.',
      body: 'Je suis Dani, **product designer** et je code aussi le front-end. Je livre de vrais produits depuis 2016, et aujourd’hui je fais de la recherche en IHM à l’Inria, à Paris. Commencez par les projets ci-dessous — chacun s’ouvre sur l’histoire complète.',
      sign: 'Dani',
    },
    heroLines: [
      'Aujourd’hui, je fais de la recherche en interaction humain–machine dans l’équipe de Wendy Mackay à [Inria](https://ex-situ.lri.fr) — Université Paris-Saclay.',
      'Avant, j’ai conçu et développé pour [Oar Health](/projects/oar-health-member-experience), [Thinking Machine](/projects/thinking-machine) et [Backgammon Galaxy](/projects/backgammon-galaxy) — top 3 % sur [Toptal](https://www.toptal.com/designers/resume/daniyal-nasiri-bavil).',
      'Ouvert aux stages en product design et en recherche IHM.',
    ],
    headline: 'Product Designer & Design Engineer',
    tagline:
      'Designer depuis 2016, ingénieur de formation — je conçois des produits, puis je les construis au pixel près.',
    location: 'Paris, France',
    status: 'Ouvert aux stages en product design et en recherche IHM',
    intro:
      'Product designer et développeur front-end, dans le top 3 % de **Toptal**. J’ai conçu pour **Oar Health**, **Thinking Machine** et **Backgammon Galaxy** (dont j’ai aussi écrit le front-end), et je fais aujourd’hui de la recherche en interaction humain–machine dans l’équipe de **Wendy Mackay** à l’Université Paris-Saclay.',
    focus: 'Product design · Design systems · Front-end · Recherche en IHM',
  },

  experience: {
    'Inria / LISN, ex)situ': {
      role: 'Chercheur en IHM, équipe de Wendy Mackay',
      note: 'J’étudie comment les scientifiques collaborent réellement d’un outil à l’autre. J’apprends à traiter les affirmations de design comme les chercheurs traitent leurs hypothèses — testées, pas assénées.',
    },
    'Université Paris-Saclay': {
      role: 'Master Interaction Humain–Machine',
      note: 'La théorie derrière l’instinct : modèles d’interaction, méthodes de recherche, et des études que je sais défendre question par question.',
    },
    'Backgammon Galaxy': {
      role: 'Product Designer & Développeur front-end',
      note: 'Refonte de l’app mobile, nouvelle identité du site, création du design system — puis je suis entré dans le code pour combler moi-même l’écart entre Figma et la production.',
    },
    'BioComputing UP Lab, Padova, Italy': {
      company: 'BioComputing UP Lab, Padoue, Italie',
      role: 'Chercheur associé',
      note: 'Une année financée à concevoir des bases de données de protéines utilisées par des biologistes. J’y ai appris ce que « utilisateur » veut dire quand l’utilisateur est un scientifique en pleine expérience.',
    },
    Toptal: {
      role: 'Senior UX Designer — Oar Health, Thinking Machine',
      note: 'Des parcours de télémédecine chez Oar Health, une plateforme no-code chez Thinking Machine. Travailler pour des clients à ce niveau apprend à gagner la confiance vite — et à documenter chaque décision.',
    },
    'Nickelfox Technologies': {
      role: 'UI/UX Designer',
      note: 'Membre d’une équipe classée dans le top 100 mondial de Dribbble ; l’un de mes shots a dépassé les 57 000 vues. C’est là que j’ai appris le métier à grande vitesse.',
    },
    CreativeDannies: {
      role: 'Fondateur — design & front-end',
      note: 'Mon propre studio : design et front-end pour des clients de Melbourne à New York. C’est là que concevoir et construire ont cessé d’être deux métiers séparés.',
    },
  },

  projects: {
    'thinking-machine': thinkingMachine,
    'backgammon-galaxy': backgammonGalaxy,
    'la-suite-numerique': laSuite,
    'oar-health-member-experience': oarHealth,
  },

  about: {
    heading: 'Un peu plus sur moi.',
    photoAlt: 'Dani en sweat rouge, bras croisés, devant la tour Eiffel illuminée',
    lead: 'Je suis **product designer et je code aussi le front-end** — je livre de vrais produits depuis 2016, et aujourd’hui je fais de la recherche en IHM à l’Inria.',
    facts: [
      { value: 'Depuis 2016', label: 'je conçois et je livre de vrais produits' },
      { value: 'Top 3 %', label: 'des designers sur Toptal' },
      { value: 'Master IHM', label: 'Université Paris-Saclay' },
      { value: 'Stages', label: 'basé à Paris, ouvert au remote et à la mobilité' },
    ],
    sections: [
      {
        label: 'Mes débuts',
        paragraphs: [
          'En 2016, comme beaucoup de designers venus de l’ingénierie : **en construisant d’abord, et en comprenant ensuite pourquoi ça marchait.** J’ai fondé **CreativeDannies**, mon petit studio, et passé trois ans à concevoir et coder des sites et des applications pour des clients de Melbourne à New York.',
          'Puis **Nickelfox**, une équipe classée dans le top 100 mondial de Dribbble, et enfin **Toptal**, où je fais partie du **top 3 % des designers freelance**, aux côtés d’équipes comme Oar Health, Thinking Machine et Backgammon Galaxy.',
        ],
      },
      {
        label: 'Pourquoi la recherche',
        paragraphs: [
          'En chemin, j’ai compris que **l’instinct ne suffisait pas.** Je suis parti en Italie pour un **diplôme d’ingénierie de l’information à l’Université de Padoue**, avec une bourse complète ; j’y ai écrit un mémoire sur les systèmes d’IA pour les bases de données biologiques, puis je suis resté une année de recherche financée à construire des outils que des biologistes utilisent vraiment.',
          'Aujourd’hui je suis à Paris, en **master Interaction Humain–Machine à l’Université Paris-Saclay**, et je travaille sur l’avenir des espaces de travail collaboratifs dans **l’équipe de Wendy Mackay**.',
        ],
      },
      {
        label: 'Ma façon de travailler',
        paragraphs: [
          'Je ne transmets pas mes maquettes — **je les termine.** Chez Backgammon Galaxy, j’ai repensé l’app mobile, refait l’identité et créé le design system, puis je suis **entré dans le code** pour combler moi-même l’écart entre Figma et la production.',
        ],
        quote: 'Un design n’est pas fini quand la maquette est validée. Il est fini quand il tourne.',
      },
      {
        label: 'En dehors du travail',
        paragraphs: [
          'Je joue à **Counter-Strike** et je suis la scène pro de près. C’est un bon entraînement de designer, sans en avoir l’air : quand un round se gagne ou se perd en une fraction de seconde, on remarque chaque élément d’interface qui aide — ou qui gêne.',
        ],
      },
    ],
  },

  fun: {
    heading: 'En dehors du travail.',
    intro: 'Quelques choses que je fais ou fabrique et qui ne sont pas sur mon CV.',
    items: {
      Cartographer: {
        description:
          'Ce que je construis en ce moment : un espace de travail IA pour explorer des dépôts GitHub inconnus — une recherche aux citations sourcées, des investigations qui se ramifient sur un canevas visuel. Next.js, FastAPI et un LLM local.',
      },
      'Counter-Strike 2': {
        description:
          'Joueur et spectateur assidu — je suis la scène pro des Majors jusqu’aux drames de roster, en salle quand je peux. Concevoir pour la communauté compétitive de Backgammon Galaxy m’a semblé familier, et pour cause.',
      },
      'This website': {
        title: 'Ce site',
        description:
          'Conçu par moi, construit en React avec une IA en binôme — un design system, un écran de chargement et un raccourci clavier (appuyez sur D dans n’importe quelle étude de cas).',
      },
      Teaching: {
        title: 'Enseignement',
        description:
          'J’ai animé un bootcamp de recherche UX à l’Université de Padoue, sur les sessions de revue et la recherche pour les produits SaaS.',
      },
      'ML competitions': {
        title: 'Compétitions de ML',
        description:
          'Kaggle : classé 131e sur 1 172 en prévision des ventes de mini-cours ; prédiction des émissions de CO₂ au Rwanda.',
      },
    },
  },

  otherWorks,

  nowStatus: {
    lines: [
      { text: 'dans le RER B direction Saclay.' },
      { text: 'au labo, en plein débat sur ce que veut dire « interaction ».' },
      { text: 'en train de déjeuner avec des amis, à parler de tout sauf de recherche.' },
      { text: 'dans une réunion qui aurait pu être un commentaire Figma.' },
      { text: 'dans le bus 4506 pour rentrer, en train de repenser son distributeur de tickets.' },
      { text: 'en train de construire Cartographer, mon excuse pour tout apprendre à la fois.' },
      { text: 'devant ma troisième vidéo « l’UX est-elle morte ? » sur YouTube. L’UX va bien, merci.' },
      { text: 'en train de passer une page Figma de « final » à « final-final ».' },
      { text: 'en train de dormir — et de rêver en auto-layout.' },
    ],
  },

  aboutPhotos: [
    {
      alt: 'L’arène Counter-Strike 2 de l’Esports World Cup, les écrans lançant le compte à rebours au-dessus de la foule',
      caption: 'CS2 à l’Esports World Cup 2026, Paris — venu autant pour la foule que pour le jeu.',
    },
  ],
};

export default fr;
