export const WORLD_DESTINATIONS = [
  {
    id: 'archives',
    sectionId: 'archives',
    position: [-5.2, 1.3, -20],
    label: { fr: 'Entrer aux Archives', en: 'Enter the Archives' },
  },
  {
    id: 'final-exhibition',
    sectionId: 'final-exhibition',
    position: [0, 1.5, -112],
    label: { fr: 'Entrer dans l’Exposition Finale', en: 'Enter the Final Exhibition' },
  },
];

export const WORLD_COLLIDERS = [
  { id: 'internet-cafe', minX: -6.9, maxX: -1.9, minZ: -3.1, maxZ: 3.1 },
  { id: 'connected-cafe', minX: 1.2, maxX: 7.2, minZ: -15.1, maxZ: -8.9 },
  { id: 'digital-towers', minX: -6.1, maxX: -2.3, minZ: -37.2, maxZ: -30.8 },
  { id: 'digital-towers-east', minX: 2.3, maxX: 6.1, minZ: -37.2, maxZ: -30.8 },
  { id: 'interrupted-homes-west', minX: -6.25, maxX: -2.95, minZ: -51.1, maxZ: -44.9 },
  { id: 'interrupted-homes-east', minX: 2.95, maxX: 6.25, minZ: -51.1, maxZ: -44.9 },
  { id: 'transition-west', minX: -6.0, maxX: -2.4, minZ: -69.2, maxZ: -62.8 },
  { id: 'transition-east', minX: 2.4, maxX: 6.0, minZ: -69.2, maxZ: -62.8 },
  { id: 'future-west', minX: -6.2, maxX: -2.8, minZ: -87.2, maxZ: -80.8 },
  { id: 'future-east', minX: 2.8, maxX: 6.2, minZ: -87.2, maxZ: -80.8 },
];

export function resolveWorldCollision(positionX, positionZ) {
  const insideCollider = WORLD_COLLIDERS.some(
    (collider) =>
      positionX >= collider.minX &&
      positionX <= collider.maxX &&
      positionZ >= collider.minZ &&
      positionZ <= collider.maxZ
  );

  return insideCollider ? null : { x: positionX, z: positionZ };
}
