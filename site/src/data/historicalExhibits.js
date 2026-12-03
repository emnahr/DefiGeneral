import pocketDeviceImg from '../assets/exhibits/exhibit-2007-pocket-device.svg';
import higgsCernImg from '../assets/exhibits/exhibit-2012-higgs-cern.svg';
import parisClimateImg from '../assets/exhibits/exhibit-2015-paris-climate.svg';
import jwstMirrorImg from '../assets/exhibits/exhibit-2022-jwst-mirror.svg';

/**
 * Data-driven registry for Historical Galleries (2006–2026).
 * New exhibits can be appended here without modifying UI components.
 *
 * Each entry explicitly separates:
 * - `description`: verified historical facts
 * - `historicalContext`: museum context and curatorial interpretation
 */
export const HISTORICAL_CATEGORIES = ['all', 'everyday', 'science', 'environment'];

export const HISTORICAL_EXHIBITS = [
  {
    id: 'pocket-touch-computer-2007',
    year: 2007,
    category: 'everyday',
    image: pocketDeviceImg,
    content: {
      fr: {
        title: "L'ordinateur de poche tactile entre dans le quotidien",
        description:
          "En janvier 2007, Apple présente le premier iPhone à San Francisco et le commercialise en juin 2007 aux États-Unis, réunissant téléphone mobile, navigation web et interface entièrement tactile dans un seul objet de poche.",
        historicalContext:
          "Lecture muséale : Si des assistants personnels et écrans tactiles existaient déjà, cette convergence transforme durablement les gestes quotidiens — photographier, s'orienter dans une rue inconnue ou échanger des nouvelles à tout moment.",
        imageAlt:
          "Illustration archivistique d'un téléphone à écran tactile rectangulaire de 2007",
        imageCaption: 'Objet témoin · Convergence tactile de poche (2007)',
        source:
          'Archives de présentation Apple Macworld San Francisco (9 janvier 2007) ; Computer History Museum.',
        interactiveDetail: {
          label: 'Comparer les gestes quotidiens',
          title: 'Objets réunis dans la poche après 2007',
          summary:
            'Avant 2007, un trajet ou un voyage mobilisait souvent plusieurs objets distincts : téléphone à touches, lecteur audio dédié, carte routière papier et appareil photo compact.',
        },
      },
      en: {
        title: 'Pocket Touch Computing Enters Everyday Life',
        description:
          'In January 2007, Apple unveiled the first iPhone in San Francisco and released it in June 2007, combining a mobile phone, internet communicator, and multi-touch screen in a single pocket-sized device.',
        historicalContext:
          'Curatorial interpretation: Although earlier touchscreens and PDAs existed, this convergence visibly reshaped everyday human habits—putting street maps, cameras, and instant correspondence into ordinary pockets worldwide.',
        imageAlt:
          'Archival plate illustrating a 2007 rectangular touchscreen handheld device',
        imageCaption: 'Witness object · Pocket touch convergence (2007)',
        source:
          'Apple Inc. Macworld San Francisco Keynote Archive (January 9, 2007); Computer History Museum.',
        interactiveDetail: {
          label: 'Compare everyday habits',
          title: 'Separate pocket tools before and after',
          summary:
            'Before 2007, everyday travel commonly relied on separate single-purpose items: a keypad phone, portable music player, printed map, and compact camera.',
        },
      },
    },
  },
  {
    id: 'higgs-boson-cern-2012',
    year: 2012,
    category: 'science',
    image: higgsCernImg,
    content: {
      fr: {
        title: 'Confirmation du boson de Higgs au CERN',
        description:
          "Le 4 juillet 2012, les collaborations scientifiques ATLAS et CMS du Grand collisionneur de hadrons (LHC) au CERN annoncent l'observation d'une nouvelle particule compatible avec le boson de Higgs, confirmant un mécanisme théorisé dès 1964.",
        historicalContext:
          "Lecture muséale : Au-delà de la physique des particules, cette découverte illustre la capacité humaine à coopérer pacifiquement sur plusieurs générations, entre milliers de chercheurs, ingénieurs et techniciens venus de dizaines de pays.",
        imageAlt:
          'Diagramme archivistique de trajectoires de particules issues de collisions au LHC',
        imageCaption: 'Plaque scientifique · Détection ATLAS & CMS (4 juillet 2012)',
        source:
          'CERN — Communiqué officiel (4 juillet 2012), collaborations ATLAS et CMS.',
        interactiveDetail: {
          label: 'Voir la chronologie scientifique',
          title: 'De l’hypothèse à l’expérience',
          summary:
            '1964 : formulations théoriques du mécanisme de masse · 2008 : mise en service du LHC près de Genève · 4 juillet 2012 : annonce publique de l’observation expérimentale.',
        },
      },
      en: {
        title: 'Experimental Observation of the Higgs Boson at CERN',
        description:
          'On July 4, 2012, the ATLAS and CMS collaborations at CERN’s Large Hadron Collider announced the observation of a new particle consistent with the Higgs boson, confirming a mechanism first proposed theoretically in 1964.',
        historicalContext:
          'Curatorial interpretation: Beyond particle physics, the milestone stands as an achievement of peaceful, multi-generational international cooperation uniting thousands of scientists and engineers across borders.',
        imageAlt:
          'Archival scientific diagram showing concentric collision trajectories',
        imageCaption: 'Scientific plate · ATLAS & CMS detection (July 4, 2012)',
        source:
          'CERN Official Press Release (July 4, 2012), ATLAS and CMS Collaborations.',
        interactiveDetail: {
          label: 'View scientific timeline',
          title: 'From theory to observation',
          summary:
            '1964: theoretical mechanism proposed · 2008: LHC operations begin near Geneva · July 4, 2012: experimental observation announced.',
        },
      },
    },
  },
  {
    id: 'paris-climate-agreement-2015',
    year: 2015,
    category: 'environment',
    image: parisClimateImg,
    content: {
      fr: {
        title: "Adoption de l'Accord de Paris sur le climat (COP21)",
        description:
          "Le 12 décembre 2015, lors de la COP21, 196 Parties à la Convention-cadre des Nations unies sur les changements climatiques adoptent l'Accord de Paris, visant à contenir le réchauffement climatique nettement en dessous de 2 °C et à poursuivre les efforts pour le limiter à 1,5 °C.",
        historicalContext:
          "Lecture muséale : Cet accord ne constitue pas une victoire achevée, mais un point d'appui diplomatique inédit montrant que l'humanité peut formuler des objectifs communs face à un défi planétaire, tout en laissant son application aux choix politiques et citoyens.",
        imageAlt:
          'Illustration géométrique représentant un globe terrestre entouré de méridiens',
        imageCaption: 'Repère planétaire · COP21, Le Bourget (12 décembre 2015)',
        source:
          'Convention-cadre des Nations unies sur les changements climatiques (CCNUCC) — Accord de Paris (12 décembre 2015).',
        interactiveDetail: {
          label: 'Distinguer texte et mise en œuvre',
          title: 'Un cadre diplomatique, pas un automatisme',
          summary:
            "L'accord fixe un cadre juridique international et des révisions périodiques des contributions nationales, mais la trajectoire réelle des émissions dépend des actions concrètes engagées après 2015.",
        },
      },
      en: {
        title: 'Adoption of the Paris Climate Agreement (COP21)',
        description:
          'On December 12, 2015, at COP21 in Paris, 196 Parties to the United Nations Framework Convention on Climate Change adopted the Paris Agreement, aiming to hold global warming well below 2 °C and pursue efforts to limit it to 1.5 °C.',
        historicalContext:
          'Curatorial interpretation: Rather than a finished victory, the treaty marks a shared diplomatic baseline—showing humanity can articulate collective planetary goals while leaving real-world delivery to ongoing human choices.',
        imageAlt:
          'Geometric archival illustration of a meridian globe beneath a horizon arc',
        imageCaption: 'Planetary milestone · COP21, Paris (December 12, 2015)',
        source:
          'United Nations Framework Convention on Climate Change (UNFCCC) — Paris Agreement (December 12, 2015).',
        interactiveDetail: {
          label: 'Distinguish treaty from outcome',
          title: 'A diplomatic framework, not an automatic result',
          summary:
            'The treaty established international review cycles and national commitments, while actual emissions trajectories continue to depend on real policy and societal transitions after 2015.',
        },
      },
    },
  },
  {
    id: 'jwst-first-images-2022',
    year: 2022,
    category: 'science',
    image: jwstMirrorImg,
    content: {
      fr: {
        title: 'Premières images scientifiques du télescope James Webb',
        description:
          "Les 11 et 12 juillet 2022, la NASA, l'ESA et l'ASC dévoilent les premières images et spectres scientifiques du télescope spatial James Webb (lancé le 25 décembre 2021), observant l'univers dans l'infrarouge depuis le point de Lagrange L2.",
        historicalContext:
          "Lecture muséale : En captant la lumière d'étoiles et de galaxies formées peu après les débuts de l'univers, cet observatoire rappelle à la fois la fragilité de la Terre et la portée de la curiosité humaine.",
        imageAlt:
          'Schéma géométrique de segments hexagonaux inspirés du miroir primaire du James Webb',
        imageCaption: 'Observatoire spatial · Premières données scientifiques (juillet 2022)',
        source:
          'NASA / Agence spatiale européenne (ESA) / Agence spatiale canadienne (ASC) — Publication des premières images du JWST (juillet 2022).',
        interactiveDetail: {
          label: 'Comprendre la vision infrarouge',
          title: 'Pourquoi observer dans l’infrarouge ?',
          summary:
            "L'expansion de l'univers étire la lumière des galaxies très lointaines vers l'infrarouge ; cette longueur d'onde permet aussi de traverser des nuages de poussière opaques à la lumière visible.",
        },
      },
      en: {
        title: 'First Scientific Images from the James Webb Space Telescope',
        description:
          'On July 11–12, 2022, NASA, ESA, and CSA released the first full-color scientific images and spectroscopic data from the James Webb Space Telescope (launched December 25, 2021), observing the infrared universe from the Sun–Earth L2 point.',
        historicalContext:
          'Curatorial interpretation: Capturing light stretched across billions of years reminds humanity both of its small scale in the cosmos and its enduring capacity for patience, wonder, and shared engineering.',
        imageAlt:
          'Geometric plate depicting hexagonal mirror segments of the James Webb observatory',
        imageCaption: 'Space observatory · First scientific release (July 2022)',
        source:
          'NASA / European Space Agency (ESA) / Canadian Space Agency (CSA) — JWST First Images Release (July 2022).',
        interactiveDetail: {
          label: 'Understand infrared observation',
          title: 'Why observe in the infrared?',
          summary:
            'Cosmic expansion stretches light from distant early galaxies into infrared wavelengths, which also pierce dense dust clouds opaque to visible-light telescopes.',
        },
      },
    },
  },
];
