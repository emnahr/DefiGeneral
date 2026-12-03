export function getIllustratedCityEra(year) {
  if (year < 2010) return 'early';
  if (year < 2020) return 'growth';
  if (year <= 2026) return 'present';
  return 'possible';
}

export const CITY_DISCOVERIES = [
  {
    id: 'brick-tower',
    type: 'building',
    availableFrom: 2006,
    bounds: 'M 532 252 H 640 V 511 H 532 Z',
    label: {
      fr: 'Tour de brique, repère du quartier',
      en: 'Brick tower, a neighborhood landmark',
    },
    title: {
      fr: 'Une tour qui reste',
      en: 'A tower that stays',
    },
    story: {
      fr: 'Sa silhouette veille sur le quai. Les façades et les usages changent autour d’elle, mais son emplacement reste familier.',
      en: 'Its silhouette watches over the riverbank. Facades and daily life change around it, while its place remains familiar.',
    },
  },
  {
    id: 'river-market',
    type: 'building',
    availableFrom: 2006,
    bounds: 'M 411 414 H 552 V 552 H 411 Z',
    label: {
      fr: 'Marché au bord du fleuve',
      en: 'Riverside market',
    },
    title: {
      fr: 'Le marché du quai',
      en: 'The riverbank market',
    },
    story: {
      fr: 'Les volets se lèvent tôt ici. Le marché devient peu à peu un lieu de rencontre, de réparation et de partage.',
      en: 'The shutters open early here. Over time, the market becomes a place to meet, repair, and share.',
    },
  },
  {
    id: 'garden-roof',
    type: 'building',
    availableFrom: 2022,
    bounds: 'M 1088 249 H 1232 V 515 H 1088 Z',
    label: {
      fr: 'Toit-jardin au-dessus du quai',
      en: 'Riverside rooftop garden',
    },
    title: {
      fr: 'Un toit qui fleurit',
      en: 'A roof that blooms',
    },
    story: {
      fr: 'Des jardins gagnent les toits et les terrasses. À partir de 2027, leur développement devient un scénario possible.',
      en: 'Gardens spread across roofs and terraces. From 2027 onward, their growth is a possible scenario.',
    },
  },
  {
    id: 'little-car',
    type: 'vehicle',
    availableFrom: 2006,
    bounds: 'M 689 686 H 866 V 790 H 689 Z',
    label: {
      fr: 'Voiture sur la route du premier plan',
      en: 'Car on the foreground road',
    },
    title: {
      fr: 'Un trajet quotidien',
      en: 'An everyday journey',
    },
    story: {
      fr: 'Les véhicules changent avec leur époque : moteurs thermiques, mobilité électrique, puis de nouvelles formes encore incertaines.',
      en: 'Vehicles change with their era: combustion engines, electric mobility, and then forms of transport still uncertain.',
    },
  },
  {
    id: 'little-plane',
    type: 'aircraft',
    availableFrom: 2006,
    label: {
      fr: 'Petit avion en papier dans le ciel',
      en: 'Little paper airplane in the sky',
    },
    title: {
      fr: 'À vos marques…',
      en: 'Ready for take-off…',
    },
    story: {
      fr: 'Touchez l’avion pour le voir filer au-dessus de la ville.',
      en: 'Tap the airplane and watch it sail over the city.',
    },
  },
];
