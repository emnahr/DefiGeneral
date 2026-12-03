export const SUPPORTED_LANGUAGES = [
  { code: 'fr', label: 'Français', shortCode: 'FR' },
  { code: 'en', label: 'English', shortCode: 'EN' },
];

export const TRANSLATIONS = {
  fr: {
    documentTitle: "Le Musée de la Réussite de l'Humanité (2006–2046)",
    museumTitle: "Le Musée de la Réussite de l'Humanité",
    museumShortTitle: 'Musée 2006–2046',
    milestoneBadge: 'Jalon 6 · Bilingue FR / EN',
    returnToHall: 'Retour au Hall Central',
    returnToHallShort: 'Hall Central',
    languageLabel: 'Choix de la langue',
    nav: {
      label: 'Navigation du musée',
      menuToggle: 'Salles',
      closeMenu: 'Fermer',
      shortLabels: {
        'central-hall': 'Hall Central',
        'historical-galleries': 'Le Passé',
        'future-galleries': 'Le Futur',
        'special-exhibitions': 'Expositions',
        archives: 'Archives',
        'final-exhibition': '2046',
      },
    },
    era: {
      pastLabel: 'Le Passé · Faits historiques (2006–2026)',
      futureLabel: 'Le Futur · Scénarios spéculatifs (2027–2046)',
      speculativeNotice:
        'Cet horizon présente des scénarios possibles et non des faits établis.',
    },
    timeline: {
      label: 'Ligne temporelle 2006–2046',
      yearLabel: 'Année sélectionnée',
      previousYear: 'Année précédente',
      nextYear: 'Année suivante',
      pastBadge: 'Passé · Documenté',
      futureBadge: 'Futur · Spéculatif',
      pastSpan: '2006 — Passé',
      pivotSpan: '2026 / 2027',
      futureSpan: 'Futur — 2046',
      jumpToYear: 'Aller en',
    },
    machine: {
      loading: 'Initialisation de la machine temporelle…',
      locationLabel: 'Chicago · fenêtre temporelle',
      historicalLabel: 'Faits documentés · 2006–2026',
      speculativeLabel: 'Scénario spéculatif · 2027–2046',
      fixedViewNote:
        'Position fixe · Le fleuve, les ponts et les repères géographiques restent en place.',
      openLegacy: 'Ouvrir l’ancienne exploration à pied',
      returnToMachine: 'Retour à la machine temporelle',
      timeReadout: 'ANNÉE',
      windowLabel: 'FENÊTRE PANORAMIQUE TEMPORELLE',
    },
    centralHall: {
      atriumLabel: 'Rotonde d’accueil · 2006 — 2046',
      subtitle: "Quarante ans d'histoire humaine, d'imagination et de possibles.",
      intro:
        "Bienvenue au cœur du musée. Ici se croisent quarante années de mémoire vécue, de créativité quotidienne et d'horizons ouverts. Parcourez la nef à votre rythme, glissez le long de la ligne temporelle et franchissez les seuils des différentes ailes.",
      scrollCue: 'Parcourir les ailes du musée',
      yearInscription: 'Atmosphère de la salle',
      dualAxisEyebrow: 'Architecture temporelle',
      dualAxisHeading: 'Deux versants d’une même traversée humaine',
      pastAxisTitle: '2006 – 2026 · La Mémoire',
      pastAxisBody:
        'Faits historiques vérifiés, révolutions culturelles, découvertes scientifiques, gestes du quotidien et élans collectifs qui ont façonné notre présent.',
      futureAxisTitle: '2027 – 2046 · Les Possibles',
      futureAxisBody:
        'Scénarios spéculatifs et pistes de réflexion sur la société, l’écologie et la culture. Rien ici n’est figé : ce ne sont que des futurs envisageables.',
      mascot: {
        tag: 'Mascot d’antan · Compagnon en veille',
        name: 'Veilleur du Hall',
        pastWhisper:
          "Je veille sur les souvenirs entre 2006 et 2026. Déplacez le curseur temporel pour observer la lumière du hall évoluer imperceptiblement.",
        futureWhisper:
          "Au-delà de 2026, nous entrons dans les hypothèses. Mes repères deviennent plus légers — l'expérience complète arrivera bientôt.",
        toggleHint: 'Écouter le veilleur',
        closeHint: 'Refermer',
      },
      wingsEyebrow: 'Orientation',
      wingsHeading: 'Découvrir les espaces du musée',
      wingsLead:
        'Chaque porte ouvre sur une aile dédiée. Vous pouvez revenir au Hall Central à tout moment.',
      enterWing: 'Entrer dans cette aile',
      majorWingsLabel: 'Ailes temporelles principales',
      adjacentRoomsLabel: 'Espaces complémentaires',
      reservedNote: 'Exposition en préparation',
    },
    world: {
      eraLabel: 'Territoire chronologique',
      periodLabel: 'Mondes reliés',
      controls: 'Clic · regarder · ZQSD / flèches · avancer',
      loadingWorld: 'Chargement du monde chronologique',
      mobileControls: 'Commandes de déplacement',
      moveForward: 'Avancer',
      moveBackward: 'Reculer',
      moveLeft: 'Aller à gauche',
      moveRight: 'Aller à droite',
      turnLeft: 'Tourner à gauche',
      turnRight: 'Tourner à droite',
      enterCafe: 'Entrer dans le cybercafé',
      exitCafe: 'Sortir dans la rue',
      interiorTitle: 'Ordinateurs publics · musique en ligne · vie locale',
      cafeDescription:
        "À l'intérieur, des écrans collectifs et des objets du quotidien rendent visible la manière dont les habitants découvrent les premiers réseaux sociaux.",
      modernCafeDescription:
        'La devanture plus contemporaine annonce les écrans tactiles, les espaces publics connectés et les usages mobiles de 2010–2014.',
      mobilePhone: 'Téléphone mobile',
      mobilePhoneDescription:
        'Objet du quotidien de la fin des années 2000 : appel, SMS, photographie naissante et premiers usages mobiles.',
      musicPlayer: 'Lecteur numérique',
      musicPlayerDescription:
        'La musique portable accompagne les déplacements, les fêtes et les nouvelles pratiques individuelles.',
      poster: 'Panneau de transition',
      posterDescription:
        'La rue évolue doucement : enseignes, matériaux, écrans et usages passent progressivement vers la ville connectée.',
      transitionPanel: {
        eyebrow: 'Repère chronologique',
        title: '2009 → 2010',
        description:
          'La rue se modernise : les enseignes lumineuses apparaissent, les écrans gagnent l’espace public et les objets mobiles deviennent plus présents.',
      },
      close: 'Fermer',
      modernCafe: 'Café connecté',
      digitalStudio: 'Studio créatif',
      digitalStudioDescription:
        'Streaming, création numérique, universités et studios donnent à la métropole de 2015–2019 une culture en ligne toujours plus visible.',
      remoteHome: 'Maison en travail à distance',
      remoteHomeDescription:
        'Les fenêtres éclairées racontent la transformation de 2020–2022 : enseignement à distance, travail depuis chez soi et solidarités locales.',
      researchCenter: 'Centre de recherche',
      researchCenterDescription:
        'La coopération scientifique devient un point central du paysage : recherches, vaccins et réseaux de travail se renforcent.',
      innovationSpace: 'Espace d’innovation',
      innovationDescription:
        'En 2023–2026, l’IA, la robotique, les initiatives climatiques et l’exploration spatiale deviennent des champs visibles de recherche et de culture.',
      futureSchool: 'École du futur',
      futureSchoolDescription:
        'Hypothèse spéculative : les écoles pourraient associer jardins, apprentissage collectif, accompagnement humain et collaboration avec l’IA.',
      habitat: 'Habitat expérimental',
      habitatDescription:
        'Hypothèse spéculative : habitats avancés, écosystèmes intégrés et coopération spatiale pourraient redéfinir les nouvelles formes de civilisation.',
      speculativeBadge: 'Scénario spéculatif · Non établi',
      futureDisclaimer: 'Ces lieux montrent des possibles, pas des faits.',
      archiveDestination: 'Archives',
      finalDestination: 'Exposition finale · 2046',
      companionName: 'Veilleur d’antan',
      companionTag: 'Compagnon du musée',
      companionPast:
        'Je garde les gestes du quotidien et les découvertes qui ont façonné ces territoires.',
      companionFuture:
        'Au-delà de 2026, je suis aussi votre guide : ces lieux sont des possibles, pas des certitudes.',
      soundOn: 'Activer l’ambiance',
      soundOff: 'Couper l’ambiance',
    },
    roomShell: {
      corridorLabel: 'Passage entre les salles',
      previousWing: 'Aile précédente',
      nextWing: 'Aile suivante',
      scrollDownCue: 'Parcourir cet espace',
      awaitingCuration: 'Espace en attente de contenu curatorial',
    },
    exhibit: {
      verifiedFactLabel: 'Fait historique vérifié',
      contextLabel: 'Contexte & interprétation muséale',
      sourceLabel: 'Source / référence',
      inspectYear: 'Observer cette année dans le musée',
      activeTimelineMatch: 'Année active sur la ligne temporelle',
      closeDetail: 'Refermer le détail',
      filterLabel: 'Filtrer les vitrines par thème',
      sampleNotice:
        'Sélection inaugurale : quatre repères vérifiés entre 2006 et 2026. De nouvelles pièces peuvent être ajoutées directement dans les données.',
      categories: {
        all: 'Toutes les vitrines',
        everyday: 'Vie quotidienne',
        science: 'Science & exploration',
        environment: 'Climat & coopération',
      },
    },
    future: {
      speculativeBadge: 'Hypothèse spéculative · Non garantie',
      observatoryNotice:
        "Avertissement curatorial : ces scénarios explorent des futurs possibles entre 2027 et 2046. Ce ne sont ni des faits établis ni des prédictions certaines — une même période peut ouvrir plusieurs chemins.",
      branchLabel: 'Piste',
      multipleFuturesNote: 'Plusieurs trajectoires possibles pour cette période',
      previewPeriodYear: 'Basculer la ligne temporelle vers',
      possibilityLabel: 'Scénario envisageable',
      humanImpactLabel: 'Impact humain potentiel',
      showAssumptions: 'Voir les hypothèses sous-jacentes',
      hideAssumptions: 'Masquer les hypothèses',
      periodFilterLabel: 'Filtrer par période',
      categoryFilterLabel: 'Filtrer par thème',
      allPeriodsLabel: 'Toutes les périodes (2027–2046)',
      emptyState: 'Aucun scénario ne correspond à ce filtre pour cette période.',
      categories: {
        all: 'Tous les thèmes',
        society: 'Société & communs',
        environment: 'Villes & environnement',
        culture: 'Culture & attention',
        care: 'Santé & soin',
      },
    },
    rooms: {
      past: {
        architecturalTag: 'Aile Ouest · Galeries de Mémoire (2006–2026)',
        atmosphereNote:
          'Lumière chaude d’archive. Chaque vitrine distingue clairement les faits historiques vérifiés de leur lecture muséale.',
        baysHeading: 'Première exposition · Repères de 2006 à 2026',
        bays: [
          {
            span: '2006 – 2012',
            title: 'Première travée · Basculements & quotidien',
            note: 'Emplacement prêt pour les événements mondiaux, objets familiers et repères culturels de la décennie.',
          },
          {
            span: '2013 – 2019',
            title: 'Deuxième travée · Connexions & culture',
            note: 'Emplacement prêt pour les découvertes scientifiques, mouvements citoyens et créations marquantes.',
          },
          {
            span: '2020 – 2026',
            title: 'Troisième travée · Transformations récentes',
            note: 'Emplacement prêt pour la mémoire contemporaine, l’adaptation humaine et les réalisations récentes.',
          },
        ],
      },
      future: {
        architecturalTag: 'Aile Est · Observatoire des Possibles (2027–2046)',
        atmosphereNote:
          'Volume aérien sous verrière minérale. Chaque scénario reste une hypothèse ouverte, conditionnelle aux choix humains.',
        baysHeading: 'Horizons possibles de 2027 à 2046',
        bays: [
          {
            span: '2027 – 2033',
            title: 'Horizon proche · Équilibres en gestation',
            note: 'Espace réservé aux évolutions sociales, écologiques et quotidiennes envisageables à court terme.',
          },
          {
            span: '2034 – 2039',
            title: 'Horizon médian · Nouvelles coopérations',
            note: 'Espace réservé aux hypothèses culturelles, urbaines et scientifiques de la décennie suivante.',
          },
          {
            span: '2040 – 2046',
            title: 'Horizon 2046 · Vers une humanité choisie',
            note: 'Espace réservé aux visions d’avenir précédant la salle finale participative.',
          },
        ],
      },
      archives: {
        architecturalTag: 'Sous-sol calme · Salle de Conservation',
        atmosphereNote:
          'Silence documentaire, rayonnages numérotés et vitrines en veille. Aucune fiche n’est encore déposée.',
        baysHeading: 'Fonds d’archives en préparation',
        bays: [
          {
            span: 'FONDS A',
            title: 'Objets du quotidien',
            note: 'Tiroirs réservés aux objets matériels qui ont accompagné la vie ordinaire entre 2006 et 2026.',
          },
          {
            span: 'FONDS B',
            title: 'Traces culturelles & récits',
            note: 'Rayonnages réservés aux affiches, musiques, expressions et mémoires collectives.',
          },
          {
            span: 'FONDS C',
            title: 'Fragments numériques & témoins',
            note: 'Boîtiers réservés aux artefacts technologiques et documents de transition.',
          },
        ],
      },
      specialExhibitions: {
        architecturalTag: 'Pavillon expérimental · Installations interactives',
        atmosphereNote:
          'Quatre alcôves voilées attendent les expériences interactives du musée. Elles seront activées progressivement.',
        baysHeading: 'Quatre installations réservées',
        reservedStatus: 'Installation en attente d’activation',
        challengeNotes: {
          'bug-matrice':
            'Alcôve dédiée à l’observation d’anomalies et d’incohérences cachées dans le musée.',
          'mascot-antan':
            'Alcôve dédiée au compagnon contextuel réagissant aux choix du visiteur.',
          'cyber-escape':
            'Alcôve dédiée à une traversée d’énigmes de cybersécurité ancrée dans le récit muséal.',
          'to-ai-or-not':
            'Alcôve dédiée à l’enquête sur l’expression humaine face à l’IA, avec reconnaissance d’incertitude.',
        },
      },
    },
    finalExhibition: {
      architecturalTag: 'Exposition finale · 2046',
      atmosphereNote:
        'Une salle participative qui transforme les possibles du futur en réflexion personnelle.',
      title: 'Quelle humanité voulons-nous façonner ?',
      intro:
        'Après avoir parcouru le passé, le présent et les possibles, rédigez votre vision de l’humanité en 2046.',
      prompt: 'Votre vision pour 2046',
      placeholder: 'Décrivez les lieux, les liens humains et les choix que vous souhaitez voir naître...',
      save: 'Conserver ma vision',
      saved: 'Votre vision a été conservée sur cet appareil.',
    },
    wingPlaceholder: {
      eyebrow: 'Seuil de la salle · En cours d’aménagement',
      lead: "Cette aile est prête dans l'architecture du musée et accueillera son contenu complet lors des prochains jalons.",
      challengesHeading: 'Expériences interactives prévues dans cette aile',
      backHint: 'Poursuivre l’exploration depuis la rotonde principale :',
    },
    placeholder: {
      activeRoomLabel: 'Salle sélectionnée',
      atmosphereLabel: 'Atmosphère temporelle active',
      footerNote:
        "Le futur n'est pas figé : il se construit à travers nos choix humains.",
    },
    sections: {
      'central-hall': {
        title: 'Hall Central',
        subtitle: "Point d'entrée et orientation temporelle",
        description:
          "Le cœur architectural du musée, reliant la mémoire de 2006–2026 aux horizons possibles de 2027–2046.",
      },
      'historical-galleries': {
        title: 'Le Passé · Galeries Historiques',
        subtitle: '2006–2026 · Mémoire et accomplissements',
        description:
          'Événements marquants, découvertes, cultures, vie quotidienne et avancées humaines documentées.',
      },
      'future-galleries': {
        title: 'Le Futur · Galeries des Possibles',
        subtitle: '2027–2046 · Horizons spéculatifs',
        description:
          'Hypothèses de société, transformations environnementales, culturelles et technologiques possibles.',
      },
      'special-exhibitions': {
        title: 'Expositions Spéciales',
        subtitle: 'Expériences interactives intégrées',
        description:
          'Aile consacrée aux quatre expériences muséales interactives qui seront intégrées au fil des prochains jalons.',
      },
      archives: {
        title: 'Les Archives',
        subtitle: 'Objets, traces et fragments du quotidien',
        description:
          'Conservation documentaire des artefacts matériels et numériques qui racontent notre époque.',
      },
      'final-exhibition': {
        title: 'Exposition Finale · 2046',
        subtitle: "Votre vision de l'humanité",
        description:
          "Espace participatif où les visiteurs imaginent l'humanité qu'ils souhaitent voir éclore en 2046.",
      },
    },
  },
  en: {
    documentTitle: "Le Musée de la Réussite de l'Humanité · Museum (2006–2046)",
    museumTitle: "Le Musée de la Réussite de l'Humanité",
    museumShortTitle: 'Museum 2006–2046',
    milestoneBadge: 'Milestone 6 · Bilingual FR / EN',
    returnToHall: 'Return to Central Hall',
    returnToHallShort: 'Central Hall',
    languageLabel: 'Language selection',
    nav: {
      label: 'Museum navigation',
      menuToggle: 'Rooms',
      closeMenu: 'Close',
      shortLabels: {
        'central-hall': 'Central Hall',
        'historical-galleries': 'The Past',
        'future-galleries': 'The Future',
        'special-exhibitions': 'Exhibitions',
        archives: 'Archives',
        'final-exhibition': '2046',
      },
    },
    era: {
      pastLabel: 'The Past · Historical Record (2006–2026)',
      futureLabel: 'The Future · Speculative Scenarios (2027–2046)',
      speculativeNotice:
        'This horizon explores possible futures rather than established historical facts.',
    },
    timeline: {
      label: 'Timeline 2006–2046',
      yearLabel: 'Selected Year',
      previousYear: 'Previous year',
      nextYear: 'Next year',
      pastBadge: 'Past · Historical',
      futureBadge: 'Future · Speculative',
      pastSpan: '2006 — Past',
      pivotSpan: '2026 / 2027',
      futureSpan: 'Future — 2046',
      jumpToYear: 'Jump to',
    },
    machine: {
      loading: 'Initializing time machine…',
      locationLabel: 'Chicago · temporal viewing window',
      historicalLabel: 'Documented history · 2006–2026',
      speculativeLabel: 'Speculative scenario · 2027–2046',
      fixedViewNote:
        'Fixed viewing position · The river, bridges and geographic landmarks stay in place.',
      openLegacy: 'Open the earlier walkable experience',
      returnToMachine: 'Return to the time machine',
      timeReadout: 'YEAR',
      windowLabel: 'PANORAMIC TEMPORAL WINDOW',
    },
    centralHall: {
      atriumLabel: 'Entrance Rotunda · 2006 — 2046',
      subtitle: 'Forty years of human history, imagination and possibility.',
      intro:
        'Welcome to the architectural heart of the museum. Across forty years of lived memory, everyday creativity, and open horizons, move along the hall at your own pace, shift through time below, and step into any gallery wing.',
      scrollCue: 'Explore the museum wings',
      yearInscription: 'Hall Atmosphere',
      dualAxisEyebrow: 'Temporal Architecture',
      dualAxisHeading: 'Two wings of one continuous human journey',
      pastAxisTitle: '2006 – 2026 · Memory',
      pastAxisBody:
        'Documented world events, cultural shifts, scientific breakthroughs, everyday objects, and shared human accomplishments that shaped our present.',
      futureAxisTitle: '2027 – 2046 · Possibility',
      futureAxisBody:
        'Speculative scenarios and hypotheses on society, environment, and culture. Nothing here is predetermined—these are possible futures, not facts.',
      mascot: {
        tag: "Mascot d'antan · Standby Companion",
        name: 'Hall Sentinel',
        pastWhisper:
          'I watch over memories between 2006 and 2026. Slide the timeline below to notice the hall lighting shift imperceptibly year by year.',
        futureWhisper:
          'Beyond 2026, we enter open speculation. My silhouette grows lighter here—full companion guidance arrives in a later milestone.',
        toggleHint: 'Listen to sentinel',
        closeHint: 'Close note',
      },
      wingsEyebrow: 'Wayfinding',
      wingsHeading: 'Discover the museum sections',
      wingsLead:
        'Each threshold leads to a dedicated wing. You can return to the Central Hall at any moment.',
      enterWing: 'Enter this wing',
      majorWingsLabel: 'Primary temporal wings',
      adjacentRoomsLabel: 'Adjacent wings',
      reservedNote: 'Exhibition in curation',
    },
    world: {
      eraLabel: 'Chronological territory',
      periodLabel: 'Connected worlds',
      controls: 'Click · look · WASD / arrows · move',
      loadingWorld: 'Loading chronological world',
      mobileControls: 'Movement controls',
      moveForward: 'Move forward',
      moveBackward: 'Move backward',
      moveLeft: 'Move left',
      moveRight: 'Move right',
      turnLeft: 'Turn left',
      turnRight: 'Turn right',
      enterCafe: 'Enter the internet café',
      exitCafe: 'Return to the street',
      interiorTitle: 'Public computers · online music · local life',
      cafeDescription:
        'Inside, shared screens and everyday objects show how early social networks became part of local life.',
      modernCafeDescription:
        'The contemporary storefront reflects touch screens, connected public spaces and the mobile habits of 2010–2014.',
      mobilePhone: 'Mobile phone',
      mobilePhoneDescription:
        'An everyday object of the late 2000s: calls, text messages, emerging photography and first mobile habits.',
      musicPlayer: 'Digital music player',
      musicPlayerDescription:
        'Portable music accompanied travel, gatherings and increasingly individual listening habits.',
      poster: 'Transition marker',
      posterDescription:
        'The street changes gradually: signs, materials, displays and everyday habits lead into the connected city.',
      transitionPanel: {
        eyebrow: 'Chronological marker',
        title: '2009 → 2010',
        description:
          'The street modernizes as illuminated signs, public displays and mobile devices become more visible.',
      },
      close: 'Close',
      modernCafe: 'Connected café',
      digitalStudio: 'Creative studio',
      digitalStudioDescription:
        'Streaming, digital creation, universities and creative studios make the 2015–2019 metropolis increasingly connected.',
      remoteHome: 'Remote-working home',
      remoteHomeDescription:
        'Lit windows recall the transformation of 2020–2022: remote education, working from home and local community solidarity.',
      researchCenter: 'Research center',
      researchCenterDescription:
        'Scientific cooperation becomes central to the landscape through research, vaccines and connected work networks.',
      innovationSpace: 'Innovation space',
      innovationDescription:
        'In 2023–2026, AI, robotics, climate initiatives and space exploration become visible fields of research and culture.',
      futureSchool: 'Future school',
      futureSchoolDescription:
        'Speculative possibility: future schools could combine gardens, collective learning, human guidance and human-AI collaboration.',
      habitat: 'Experimental habitat',
      habitatDescription:
        'Speculative possibility: advanced habitats, integrated ecosystems and space cooperation could redefine new forms of civilisation.',
      speculativeBadge: 'Speculative scenario · Not established',
      futureDisclaimer: 'These places show possibilities, not facts.',
      archiveDestination: 'Archives',
      finalDestination: 'Final Exhibition · 2046',
      companionName: 'Hall Sentinel',
      companionTag: 'Museum companion',
      companionPast:
        'I keep watch over everyday gestures and discoveries that shaped these territories.',
      companionFuture:
        'Beyond 2026, I remain beside you: these places are possibilities, not certainties.',
      soundOn: 'Enable ambience',
      soundOff: 'Mute ambience',
    },
    roomShell: {
      corridorLabel: 'Gallery passage',
      previousWing: 'Previous wing',
      nextWing: 'Next wing',
      scrollDownCue: 'Walk through this room',
      awaitingCuration: 'Architectural bay awaiting curatorial content',
    },
    exhibit: {
      verifiedFactLabel: 'Verified Historical Fact',
      contextLabel: 'Context & Curatorial Interpretation',
      sourceLabel: 'Source / Reference',
      inspectYear: 'Inspect this year in the museum',
      activeTimelineMatch: 'Active on timeline',
      closeDetail: 'Close detail',
      filterLabel: 'Filter exhibits by category',
      sampleNotice:
        'Inaugural sample: four verified exhibits spanning 2006–2026. Additional exhibits can be added directly via data without rewriting components.',
      categories: {
        all: 'All exhibits',
        everyday: 'Everyday life',
        science: 'Science & exploration',
        environment: 'Climate & cooperation',
      },
    },
    future: {
      speculativeBadge: 'Speculative Possibility · Not a Fact',
      observatoryNotice:
        'Curatorial note: these scenarios explore possible futures between 2027 and 2046. They are neither confirmed facts nor guaranteed predictions—a single period can branch into multiple outcomes.',
      branchLabel: 'Path',
      multipleFuturesNote: 'Multiple branching possibilities for this period',
      previewPeriodYear: 'Shift timeline atmosphere to',
      possibilityLabel: 'Plausible Scenario',
      humanImpactLabel: 'Potential Human Impact',
      showAssumptions: 'View scenario assumptions',
      hideAssumptions: 'Hide assumptions',
      periodFilterLabel: 'Filter by period',
      categoryFilterLabel: 'Filter by category',
      allPeriodsLabel: 'All periods (2027–2046)',
      emptyState: 'No scenarios match this filter combination.',
      categories: {
        all: 'All themes',
        society: 'Society & commons',
        environment: 'Cities & environment',
        culture: 'Culture & attention',
        care: 'Health & care',
      },
    },
    rooms: {
      past: {
        architecturalTag: 'West Wing · Memory Galleries (2006–2026)',
        atmosphereNote:
          'Warm archival lighting. Each exhibit clearly separates verified historical facts from museum context and interpretation.',
        baysHeading: 'First Exhibition · Milestones from 2006 to 2026',
        bays: [
          {
            span: '2006 – 2012',
            title: 'First Bay · Shifts & Everyday Life',
            note: 'Prepared space for major world events, familiar objects, and cultural touchstones of the opening years.',
          },
          {
            span: '2013 – 2019',
            title: 'Second Bay · Connections & Culture',
            note: 'Prepared space for scientific breakthroughs, civic movements, and shared creative milestones.',
          },
          {
            span: '2020 – 2026',
            title: 'Third Bay · Recent Transformations',
            note: 'Prepared space for contemporary memory, human resilience, and recent collective achievements.',
          },
        ],
      },
      future: {
        architecturalTag: 'East Wing · Horizon Observatory (2027–2046)',
        atmosphereNote:
          'Elevated mineral skylight and open horizon lines. Every scenario remains an open hypothesis shaped by human choices.',
        baysHeading: 'Possible Horizons from 2027 to 2046',
        bays: [
          {
            span: '2027 – 2033',
            title: 'Near Horizon · Emerging Balances',
            note: 'Prepared space for plausible social, environmental, and everyday shifts in the near decade.',
          },
          {
            span: '2034 – 2039',
            title: 'Mid Horizon · New Collaborations',
            note: 'Prepared space for cultural, civic, and scientific hypotheses of the middle decade.',
          },
          {
            span: '2040 – 2046',
            title: 'Horizon 2046 · Toward a Chosen Humanity',
            note: 'Prepared space for speculative futures leading toward the participatory final exhibition.',
          },
        ],
      },
      archives: {
        architecturalTag: 'Quiet Vault · Conservation Room',
        atmosphereNote:
          'Hushed conservation atmosphere with numbered vitrines and index drawers awaiting physical and digital artifacts.',
        baysHeading: 'Archive collections in preparation',
        bays: [
          {
            span: 'COLLECTION A',
            title: 'Everyday Objects',
            note: 'Drawers reserved for material artifacts that shaped daily human routines from 2006 to 2026.',
          },
          {
            span: 'COLLECTION B',
            title: 'Cultural Traces & Stories',
            note: 'Shelves reserved for music, expressions, design fragments, and collective memories.',
          },
          {
            span: 'COLLECTION C',
            title: 'Digital Fragments & Records',
            note: 'Cases reserved for technological milestones and transitional documents.',
          },
        ],
      },
      specialExhibitions: {
        architecturalTag: 'Experimental Pavilion · Interactive Installations',
        atmosphereNote:
          'Four veiled alcoves await the museum’s integrated interactive experiences. They will be activated in dedicated milestones.',
        baysHeading: 'Four reserved installations',
        reservedStatus: 'Installation awaiting activation',
        challengeNotes: {
          'bug-matrice':
            'Alcove reserved for investigating hidden anomalies and inconsistencies across the museum.',
          'mascot-antan':
            'Alcove reserved for the contextual companion reacting to visitor exploration.',
          'cyber-escape':
            'Alcove reserved for a cybersecurity escape narrative integrated into the museum.',
          'to-ai-or-not':
            'Alcove reserved for exploring human vs. AI expression while acknowledging uncertainty.',
        },
      },
    },
    finalExhibition: {
      architecturalTag: 'Final Exhibition · 2046',
      atmosphereNote:
        'A participatory gallery that turns possible futures into personal reflection.',
      title: 'What kind of humanity do we want to shape?',
      intro:
        'After travelling through the past, present and possible futures, write your vision of humanity in 2046.',
      prompt: 'Your vision for 2046',
      placeholder: 'Describe the places, human bonds and choices you want to help shape...',
      save: 'Save my vision',
      saved: 'Your vision has been saved on this device.',
    },
    wingPlaceholder: {
      eyebrow: 'Gallery Threshold · Under Curation',
      lead: 'This wing is anchored in the museum layout and will receive its full exhibits and interactions in upcoming milestones.',
      challengesHeading: 'Interactive experiences planned in this wing',
      backHint: 'Continue exploring from the main rotunda:',
    },
    placeholder: {
      activeRoomLabel: 'Selected Room',
      atmosphereLabel: 'Active Temporal Atmosphere',
      footerNote:
        'The future is not predetermined: it is shaped by human choices.',
    },
    sections: {
      'central-hall': {
        title: 'Central Hall',
        subtitle: 'Entry point & temporal orientation',
        description:
          'The architectural core of the museum, connecting the memory of 2006–2026 with the possibilities of 2027–2046.',
      },
      'historical-galleries': {
        title: 'The Past · Historical Galleries',
        subtitle: '2006–2026 · Memory & milestones',
        description:
          'Documented world events, discoveries, culture, everyday life, and human accomplishments.',
      },
      'future-galleries': {
        title: 'The Future · Possibility Galleries',
        subtitle: '2027–2046 · Speculative horizons',
        description:
          'Possible societal, environmental, cultural, and technological scenarios ahead.',
      },
      'special-exhibitions': {
        title: 'Special Exhibitions',
        subtitle: 'Integrated interactive experiences',
        description:
          'Dedicated wing reserved for the four integrated interactive museum challenges in upcoming milestones.',
      },
      archives: {
        title: 'The Archives',
        subtitle: 'Objects, traces & everyday fragments',
        description:
          'Preserved physical and digital artifacts that capture how humanity lived and evolved.',
      },
      'final-exhibition': {
        title: 'Final Exhibition · 2046',
        subtitle: 'Your vision of humanity',
        description:
          'Participatory space inviting visitors to contribute their vision of humanity in 2046.',
      },
    },
  },
};
