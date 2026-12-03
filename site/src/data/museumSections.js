export const MUSEUM_SECTIONS = [
  {
    id: 'central-hall',
    code: '00',
    defaultYear: 2026,
    showInNav: true,
  },
  {
    id: 'historical-galleries',
    code: '01',
    defaultYear: 2006,
    yearRange: '2006–2026',
    showInNav: true,
  },
  {
    id: 'future-galleries',
    code: '02',
    defaultYear: 2036,
    yearRange: '2027–2046',
    showInNav: true,
  },
  {
    id: 'special-exhibitions',
    code: '03',
    defaultYear: 2026,
    showInNav: true,
    plannedChallenges: [
      {
        id: 'bug-matrice',
        title: 'Bug dans la matrice',
        code: 'EX-01',
      },
      {
        id: 'mascot-antan',
        title: "Mascot d'antan",
        code: 'EX-02',
      },
      {
        id: 'cyber-escape',
        title: 'Cyber Escape Challenge',
        code: 'EX-03',
      },
      {
        id: 'to-ai-or-not',
        title: 'TO AI or not to BE',
        code: 'EX-04',
      },
    ],
  },
  {
    id: 'archives',
    code: '04',
    defaultYear: 2016,
    showInNav: true,
  },
  {
    id: 'final-exhibition',
    code: '05',
    defaultYear: 2046,
    showInNav: true,
  },
];

export function getSectionById(id) {
  return MUSEUM_SECTIONS.find((section) => section.id === id) || MUSEUM_SECTIONS[0];
}
