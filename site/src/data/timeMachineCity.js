import { Color } from 'three';

export const CITY_BUILDINGS = [
  {
    id: 'river-warehouse-west',
    x: -8.5,
    z: -25,
    width: 4.8,
    height: 7,
    depth: 5.5,
    built: 1990,
    replaced: 2015,
    facade: '#8b6550',
    renewedFacade: '#a18e78',
    kind: { fr: 'Entrepôt des quais', en: 'Riverfront warehouse' },
    story: {
      fr: 'Un bâtiment industriel bas accompagne les quais avant sa transformation progressive.',
      en: 'A low industrial building anchors the riverfront before its gradual redevelopment.',
    },
  },
  {
    id: 'river-warehouse-east',
    x: 8.8,
    z: -24,
    width: 4.4,
    height: 6,
    depth: 5,
    built: 1990,
    replaced: 2019,
    facade: '#806451',
    renewedFacade: '#9b8872',
    kind: { fr: 'Ancien bâtiment des quais', en: 'Former riverfront building' },
    story: {
      fr: 'Les matériaux et les façades changent tandis que les quais conservent leur place.',
      en: 'Materials and façades change while the riverfront retains its place.',
    },
  },
  {
    id: 'west-river-apartments',
    x: -13.6,
    z: -37,
    width: 5.2,
    height: 9,
    depth: 5.5,
    built: 1990,
    renovated: 2016,
    facade: '#927157',
    renewedFacade: '#8a9995',
    kind: { fr: 'Immeubles du quai ouest', en: 'West bank apartments' },
    story: {
      fr: 'Des immeubles de quartier composent le front urbain initial et sont rénovés au fil du temps.',
      en: 'Neighborhood apartments form the early riverfront and are renovated over time.',
    },
  },
  {
    id: 'east-river-apartments',
    x: 13.4,
    z: -38,
    width: 5.4,
    height: 11,
    depth: 5.2,
    built: 1990,
    renovated: 2014,
    facade: '#856d5b',
    renewedFacade: '#85999a',
    kind: { fr: 'Immeuble du quai est', en: 'East bank apartment block' },
    story: {
      fr: 'Le quartier conserve son emplacement tandis que les façades et les usages évoluent.',
      en: 'The neighborhood stays in place while façades and uses evolve.',
    },
  },
  {
    id: 'west-office-block',
    x: -15,
    z: -51,
    width: 4.8,
    height: 14,
    depth: 4.8,
    built: 1990,
    renovated: 2019,
    facade: '#75685e',
    renewedFacade: '#687e89',
    kind: { fr: 'Bureaux du quai ouest', en: 'West bank offices' },
    story: {
      fr: 'Un repère de bureaux ancien est réhabilité à mesure que le quartier se densifie.',
      en: 'An established office landmark is renewed as the district becomes denser.',
    },
  },
  {
    id: 'east-office-block',
    x: 15.1,
    z: -53,
    width: 5,
    height: 16,
    depth: 5,
    built: 1990,
    renovated: 2020,
    facade: '#7d6a5a',
    renewedFacade: '#748d98',
    kind: { fr: 'Tour de bureaux est', en: 'East bank office tower' },
    story: {
      fr: 'La tour reste un repère géographique stable malgré ses rénovations successives.',
      en: 'The tower remains a stable geographic landmark through successive renovations.',
    },
  },
  {
    id: 'landmark-tower',
    x: -1.6,
    z: -47,
    width: 3.4,
    height: 19,
    depth: 4.2,
    built: 1990,
    renovated: 2018,
    facade: '#776c64',
    renewedFacade: '#728b96',
    kind: { fr: 'Tour repère', en: 'Landmark tower' },
    story: {
      fr: 'La tour reste au même emplacement et conserve une silhouette familière, tandis que sa façade est rénovée.',
      en: 'The tower stays in the same place with a familiar silhouette as its façade is renovated.',
    },
  },
  {
    id: 'brick-midrise',
    x: 5.6,
    z: -35,
    width: 3.3,
    height: 10,
    depth: 4.4,
    built: 1990,
    renovated: 2012,
    facade: '#945f49',
    renewedFacade: '#9b8c7c',
    kind: { fr: 'Immeuble en brique', en: 'Brick mid-rise' },
    story: {
      fr: 'Une structure ancienne est réhabilitée sans déplacer son empreinte urbaine.',
      en: 'An older structure is refurbished without changing its urban footprint.',
    },
  },
  {
    id: 'glass-tower-north',
    x: -6.3,
    z: -39,
    width: 3.8,
    height: 15,
    depth: 4.5,
    built: 2010,
    facade: '#55727e',
    renewedFacade: '#668994',
    kind: { fr: 'Tour de verre', en: 'Glass tower' },
    story: {
      fr: 'Une nouvelle tour apparaît dans les années 2010, au-delà du même quai.',
      en: 'A new tower rises in the 2010s beyond the same riverbank.',
    },
  },
  {
    id: 'glass-tower-east',
    x: 10.2,
    z: -42,
    width: 4.2,
    height: 18,
    depth: 4.8,
    built: 2015,
    facade: '#597781',
    renewedFacade: '#77979b',
    kind: { fr: 'Tour du front d’eau', en: 'Riverfront tower' },
    story: {
      fr: 'La tour s’élève progressivement et reflète l’évolution des matériaux urbains.',
      en: 'The tower rises gradually and reflects changing urban materials.',
    },
  },
  {
    id: 'loft-conversion',
    x: -10.3,
    z: -34,
    width: 3.5,
    height: 8,
    depth: 4.1,
    built: 1998,
    renovated: 2013,
    facade: '#815f4c',
    renewedFacade: '#a48a6f',
    kind: { fr: 'Atelier réhabilité', en: 'Converted workshop' },
    story: {
      fr: 'Un atelier de quartier est réutilisé comme espace de vie et de création.',
      en: 'A neighborhood workshop is reused as a place for living and making.',
    },
  },
  {
    id: 'green-tower-west',
    x: -11.2,
    z: -53,
    width: 4.5,
    height: 17,
    depth: 4.5,
    built: 2022,
    facade: '#658778',
    renewedFacade: '#82a58d',
    kind: { fr: 'Tour-jardin', en: 'Garden tower' },
    story: {
      fr: 'Une tour contemporaine intègre davantage de terrasses végétalisées.',
      en: 'A contemporary tower introduces more planted terraces.',
    },
  },
  {
    id: 'green-tower-east',
    x: 11.6,
    z: -56,
    width: 4.2,
    height: 20,
    depth: 4.3,
    built: 2027,
    speculative: true,
    facade: '#759b87',
    renewedFacade: '#a0baa1',
    kind: { fr: 'Tour-jardin possible', en: 'Possible garden tower' },
    story: {
      fr: 'Scénario spéculatif : une tour-jardin pourrait prolonger la trame urbaine.',
      en: 'Speculative scenario: a garden tower could extend the urban fabric.',
    },
  },
  {
    id: 'horizon-tower',
    x: 2.8,
    z: -65,
    width: 4.8,
    height: 24,
    depth: 4.8,
    built: 2037,
    speculative: true,
    facade: '#718a9a',
    renewedFacade: '#a1bdc0',
    kind: { fr: 'Tour de l’horizon', en: 'Horizon tower' },
    story: {
      fr: 'Scénario spéculatif : une nouvelle silhouette apparaît derrière les repères établis.',
      en: 'Speculative scenario: a new silhouette appears beyond established landmarks.',
    },
  },
  {
    id: 'far-future-spire',
    x: -5.8,
    z: -70,
    width: 3.6,
    height: 27,
    depth: 3.8,
    built: 2040,
    speculative: true,
    facade: '#829eaa',
    renewedFacade: '#b2c8c0',
    kind: { fr: 'Flèche de l’horizon', en: 'Horizon spire' },
    story: {
      fr: 'Scénario spéculatif : une architecture plus élancée complète le paysage de 2040.',
      en: 'Speculative scenario: a more slender structure joins the 2040 skyline.',
    },
  },
];

export const CITY_MILESTONES = [
  {
    year: 2006,
    label: {
      fr: 'Repère initial · une ville de brique, de quais et de tours familières',
      en: 'Starting point · a city of brick, river docks and familiar towers',
    },
  },
  {
    year: 2015,
    label: {
      fr: '2015 · nouvelles tours et transformations du front d’eau',
      en: '2015 · new towers and a changing riverfront',
    },
  },
  {
    year: 2020,
    label: {
      fr: '2020 · la ville s’adapte à une crise sanitaire mondiale',
      en: '2020 · the city adapts to a global health crisis',
    },
  },
  {
    year: 2026,
    label: {
      fr: 'Présent · les repères bâtis coexistent avec de nouveaux usages',
      en: 'Present · established landmarks coexist with new ways of living',
    },
  },
  {
    year: 2027,
    speculative: true,
    label: {
      fr: 'À partir de 2027 · les changements visibles deviennent des scénarios',
      en: 'From 2027 · visible changes become scenarios, not facts',
    },
  },
];

const CITY_PALETTE = [
  { year: 2006, sky: '#d49a6a', haze: '#cfad8b', water: '#557b88' },
  { year: 2026, sky: '#8094a1', haze: '#aab6b5', water: '#4d7888' },
  { year: 2046, sky: '#809fa7', haze: '#b1c2b9', water: '#488b91' },
];

function smoothstep(value) {
  const clamped = Math.max(0, Math.min(1, value));
  return clamped * clamped * (3 - 2 * clamped);
}

function colorBetween(first, second, progress) {
  return `#${new Color(first).lerp(new Color(second), progress).getHexString()}`;
}

export function getCityPalette(year) {
  const first = year <= 2026 ? CITY_PALETTE[0] : CITY_PALETTE[1];
  const second = year <= 2026 ? CITY_PALETTE[1] : CITY_PALETTE[2];
  const span = second.year - first.year;
  const progress = smoothstep(span ? (year - first.year) / span : 1);
  return {
    sky: colorBetween(first.sky, second.sky, progress),
    haze: colorBetween(first.haze, second.haze, progress),
    water: colorBetween(first.water, second.water, progress),
  };
}

export function getBuildingPresence(building, year) {
  const appearance = smoothstep((year - building.built + 1) / 5);
  const removal = building.replaced
    ? 1 - smoothstep((year - building.replaced + 1) / 7)
    : 1;
  return appearance * removal;
}

export function getBuildingFacade(building, year) {
  if (!building.renovated) return building.facade;
  const progress = smoothstep((year - building.renovated + 2) / 7);
  return colorBetween(building.facade, building.renewedFacade, progress);
}

export function getCityMilestone(year) {
  return CITY_MILESTONES.reduce(
    (current, milestone) => (milestone.year <= year ? milestone : current),
    CITY_MILESTONES[0]
  );
}
