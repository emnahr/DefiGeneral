import repairCommonsImg from '../assets/futures/future-repair-commons.svg';
import livingCitiesImg from '../assets/futures/future-living-cities.svg';
import digitalSlowdownImg from '../assets/futures/future-digital-slowdown.svg';
import openCareImg from '../assets/futures/future-open-care.svg';
import civicTimeImg from '../assets/futures/future-civic-time.svg';

/**
 * Data-driven registry for Speculative Future Galleries (2027–2046).
 * Multiple scenarios can share the same period to show branching, non-predetermined futures.
 */
export const FUTURE_PERIODS = [
  { id: 'all', label: '2027–2046', startYear: 2027, endYear: 2046 },
  { id: '2027-2033', label: '2027–2033', startYear: 2027, endYear: 2033 },
  { id: '2034-2039', label: '2034–2039', startYear: 2034, endYear: 2039 },
  { id: '2040-2046', label: '2040–2046', startYear: 2040, endYear: 2046 },
];

export const FUTURE_CATEGORIES = ['all', 'society', 'environment', 'culture', 'care'];

export const FUTURE_SCENARIOS = [
  {
    id: 'repair-commons-2030',
    periodId: '2027-2033',
    periodLabel: '2027–2033',
    startYear: 2027,
    endYear: 2033,
    anchorYear: 2030,
    branchCode: 'A',
    category: 'society',
    image: repairCommonsImg,
    content: {
      fr: {
        title: 'Ateliers de quartier et sobriété partagée',
        description:
          "Dans ce scénario envisageable, de nombreuses communes soutiendraient des ateliers de réparation de proximité, des bibliothèques d'outils et des lieux d'entraide intergénérationnelle afin de prolonger la durée de vie des objets du quotidien.",
        humanImpact:
          "Les objets cesseraient d'être purement jetables pour redevenir des supports de transmission de savoir-faire, de rencontres locales et d'autonomie matérielle.",
        imageAlt:
          "Esquisse prospective d'un atelier communautaire reliant savoir-faire et entraide",
        imageCaption: 'Hypothèse A · Communs matériels de proximité (2027–2033)',
        assumptions: [
          'Adoption de normes favorisant le droit à la réparation et les pièces détachées accessibles.',
          'Financement municipal ou associatif durable pour des ateliers ouverts à tous.',
          'Adhésion culturelle à l’usage partagé plutôt qu’à la possession individuelle systématique.',
        ],
      },
      en: {
        title: 'Neighborhood Repair Commons & Shared Sufficiency',
        description:
          'In this plausible scenario, municipalities could expand neighborhood repair workshops, tool libraries, and intergenerational skill-sharing hubs to extend the lifespan of everyday objects.',
        humanImpact:
          'Everyday goods might shift from disposable purchases back into occasions for local connection, practical learning, and shared material resilience.',
        imageAlt:
          'Speculative architectural diagram of a neighborhood repair and skill-sharing commons',
        imageCaption: 'Hypothesis A · Local material commons (2027–2033)',
        assumptions: [
          'Broad right-to-repair standards with accessible spare parts and documentation.',
          'Sustained civic or cooperative funding for open neighborhood workshops.',
          'Cultural willingness to favor shared access over individual ownership for occasional tools.',
        ],
      },
    },
  },
  {
    id: 'living-cities-2036',
    periodId: '2034-2039',
    periodLabel: '2034–2039',
    startYear: 2034,
    endYear: 2039,
    anchorYear: 2036,
    branchCode: 'A',
    category: 'environment',
    image: livingCitiesImg,
    content: {
      fr: {
        title: 'Villes-éponges et corridors vivants',
        description:
          "Une piste possible pour la décennie 2034–2039 verrait les quartiers urbains transformer bitume et places minérales en sols perméables, îlots d'ombre végétalisés et réseaux locaux de rétention d'eau.",
        humanImpact:
          "La vie estivale en ville pourrait rester respirable et conviviale, redessinant les cours d'école, les marchés et les trajets quotidiens autour du vivant.",
        imageAlt:
          'Illustration prospective de bâtiments entourés de végétation et de bassins urbains',
        imageCaption: 'Hypothèse A · Adaptation urbaine au vivant (2034–2039)',
        assumptions: [
          'Réorientation durable des budgets d’infrastructure vers la désimperméabilisation des sols.',
          'Planification urbaine coordonnée sur plusieurs mandats municipaux.',
          'Participation des habitants à l’entretien et à la cohabitation avec la biodiversité urbaine.',
        ],
      },
      en: {
        title: 'Sponge Cities & Living Corridors',
        description:
          'One possible path for 2034–2039 could see urban neighborhoods replace heat-trapping asphalt with permeable soils, shaded tree corridors, and local rainwater retention basins.',
        humanImpact:
          'Summer urban life could remain walkable and welcoming, reshaping schoolyards, public squares, and daily commutes around living shade.',
        imageAlt:
          'Speculative skyline diagram integrating planted canopies and permeable water basins',
        imageCaption: 'Hypothesis A · Urban living infrastructure (2034–2039)',
        assumptions: [
          'Long-term redirection of municipal infrastructure budgets toward permeable urban design.',
          'Multi-decade urban planning continuity across local governance cycles.',
          'Civic participation in caring for shared urban trees and water corridors.',
        ],
      },
    },
  },
  {
    id: 'digital-slowdown-2036',
    periodId: '2034-2039',
    periodLabel: '2034–2039',
    startYear: 2034,
    endYear: 2039,
    anchorYear: 2037,
    branchCode: 'B',
    category: 'culture',
    image: digitalSlowdownImg,
    content: {
      fr: {
        title: 'Ralentissement numérique et présence locale',
        description:
          "Pour la même période 2034–2039, un autre scénario imagine une fatigue collective face à la sollicitation permanente, ouvrant la voie à des outils numériques discrets, sans flux addictifs, et à un regain des rencontres en présence.",
        humanImpact:
          "L'attention humaine deviendrait un bien protégé : davantage de cercles de lecture, d'arts vivants de quartier et de conversations libérées de l'urgence.",
        imageAlt:
          'Diagramme concentrique symbolisant le calme attentionnel et la présence humaine',
        imageCaption: 'Hypothèse B · Écologie de l’attention (2034–2039)',
        assumptions: [
          'Émergence de cadres limitant les mécanismes de captation de l’attention en ligne.',
          'Désir culturel croissant pour des loisirs non médiés par les écrans.',
          'Disponibilité de lieux publics gratuits accueillant la vie culturelle locale.',
        ],
      },
      en: {
        title: 'Digital Slowdown & Local Presence',
        description:
          'For the very same 2034–2039 period, an alternative scenario imagines widespread fatigue with constant notifications, encouraging calmer, non-extractive software and a revival of in-person community spaces.',
        humanImpact:
          'Human attention might become consciously safeguarded, giving room to neighborhood salons, live arts, and unhurried conversation.',
        imageAlt:
          'Concentric calm-geometry illustration symbolizing shared human presence',
        imageCaption: 'Hypothesis B · Ecology of attention (2034–2039)',
        assumptions: [
          'Regulatory and design shifts curbing compulsive engagement feeds.',
          'Growing cultural appetite for unmediated, screen-free social gathering.',
          'Accessible public venues supporting local cultural life.',
        ],
      },
    },
  },
  {
    id: 'open-care-2044',
    periodId: '2040-2046',
    periodLabel: '2040–2046',
    startYear: 2040,
    endYear: 2046,
    anchorYear: 2043,
    branchCode: 'A',
    category: 'care',
    image: openCareImg,
    content: {
      fr: {
        title: 'Santé préventive ouverte et savoirs partagés',
        description:
          "À l'horizon 2040–2046, des réseaux de santé communautaires pourraient combiner diagnostics accessibles, recherche médicale ouverte et accompagnement humain de proximité.",
        humanImpact:
          "La prévention deviendrait moins anxiogène et plus équitable, mettant l'accent sur le temps passé avec les soignants et la qualité de vie à chaque âge.",
        imageAlt:
          'Illustration prospective de soin et de coopération médicale ouverte',
        imageCaption: 'Hypothèse A · Réseaux de soin ouverts (2040–2046)',
        assumptions: [
          'Partage international des données cliniques et brevets essentiels dans un cadre éthique.',
          'Investissement soutenu dans la formation et la reconnaissance des métiers du soin.',
          'Garantie d’accès universel sans tri algorithmique excluant.',
        ],
      },
      en: {
        title: 'Open Preventive Care & Shared Knowledge',
        description:
          'Looking toward 2040–2046, community health networks might pair accessible preventive diagnostics and open medical research with attentive neighborhood caregiving.',
        humanImpact:
          'Healthcare could feel less fragmented and more humane, prioritizing time with caregivers and healthy autonomy across all ages.',
        imageAlt:
          'Speculative emblem representing open medical knowledge and human care',
        imageCaption: 'Hypothesis A · Open care networks (2040–2046)',
        assumptions: [
          'Ethical frameworks enabling open medical research and equitable sharing of essentials.',
          'Sustained public investment in training and supporting human caregivers.',
          'Universal access safeguards preventing algorithmic exclusion.',
        ],
      },
    },
  },
  {
    id: 'civic-time-2046',
    periodId: '2040-2046',
    periodLabel: '2040–2046',
    startYear: 2040,
    endYear: 2046,
    anchorYear: 2046,
    branchCode: 'B',
    category: 'society',
    image: civicTimeImg,
    content: {
      fr: {
        title: 'Semaines modulaires et temps civique',
        description:
          "En parallèle pour 2040–2046, une autre trajectoire possible verrait les gains de productivité traduits en réduction du temps de travail contraint, libérant des plages régulières pour la vie civique, la création et le soin aux proches.",
        humanImpact:
          "La réussite ne se mesurerait plus uniquement au rythme de production, mais à la qualité des liens familiaux, de l'engagement citoyen et de l'apprentissage tout au long de la vie.",
        imageAlt:
          'Cadran prospectif illustrant une nouvelle répartition du temps humain',
        imageCaption: 'Hypothèse B · Temps libéré et vie civique (2040–2046)',
        assumptions: [
          'Partage social équitable des gains de productivité plutôt que concentration.',
          'Sécurisation des revenus permettant de réduire les heures travaillées sans précarité.',
          'Éducation continue ouverte permettant à chacun d’explorer de nouveaux rôles.',
        ],
      },
      en: {
        title: 'Modular Weeks & Civic Time',
        description:
          'Alongside it in 2040–2046, a parallel scenario envisions productivity gains translated into shorter working weeks, freeing regular time for caregiving, creative practice, and neighborhood democracy.',
        humanImpact:
          'Success could be measured less by constant output and more by the depth of family bonds, civic participation, and lifelong curiosity.',
        imageAlt:
          'Speculative dial diagram symbolizing balanced civic and personal time',
        imageCaption: 'Hypothesis B · Shared time & civic life (2040–2046)',
        assumptions: [
          'Equitable social distribution of productivity gains rather than concentration.',
          'Income protections allowing shorter work hours without financial insecurity.',
          'Accessible lifelong learning supporting transitions across civic and creative roles.',
        ],
      },
    },
  },
];
