export const WORLD_TERRITORIES = [
  { id: 'familiar-world', startYear: 2006, endYear: 2009, startZ: 10, endZ: -7 },
  { id: 'connected-city', startYear: 2010, endYear: 2014, startZ: -7, endZ: -29 },
  { id: 'digital-metropolis', startYear: 2015, endYear: 2019, startZ: -29, endZ: -43 },
  { id: 'interrupted-world', startYear: 2020, endYear: 2022, startZ: -43, endZ: -60 },
  { id: 'transition-world', startYear: 2023, endYear: 2026, startZ: -60, endZ: -78 },
  { id: 'possible-future', startYear: 2027, endYear: 2035, startZ: -78, endZ: -98 },
  { id: 'unknown-horizon', startYear: 2036, endYear: 2046, startZ: -98, endZ: -114 },
];

export function getTerritoryForPosition(positionZ) {
  return WORLD_TERRITORIES.find(
    (territory) => positionZ <= territory.startZ && positionZ >= territory.endZ
  ) || WORLD_TERRITORIES[0];
}

export function getRepresentativeYear(positionZ) {
  const territory = getTerritoryForPosition(positionZ);
  if (territory.id === 'unknown-horizon') return 2040;
  if (territory.id === 'possible-future') return 2030;
  if (territory.id === 'transition-world') return 2024;
  if (territory.id === 'interrupted-world') return 2020;
  if (territory.id === 'digital-metropolis') return 2016;
  if (territory.id === 'connected-city') return 2010;
  return 2006;
}
