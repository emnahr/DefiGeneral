import { useEffect, useMemo, useState } from 'react';
import { MuseumHeader } from './components/MuseumHeader';
import { TimelineBar } from './components/TimelineBar';
import { CentralHall } from './sections/CentralHall';
import { PastGallerySection } from './sections/PastGallerySection';
import { FutureGallerySection } from './sections/FutureGallerySection';
import { ArchivesSection } from './sections/ArchivesSection';
import { SpecialExhibitionsSection } from './sections/SpecialExhibitionsSection';
import { FinalExhibitionSection } from './sections/FinalExhibitionSection';
import { MuseumPlaceholder } from './sections/MuseumPlaceholder';
import { MUSEUM_SECTIONS, getSectionById } from './data/museumSections';
import { getYearCssVariables, isSpeculativeYear } from './data/timeEvolution';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';

function getInitialSectionId() {
  const hashId = window.location.hash.replace('#', '');
  const match = MUSEUM_SECTIONS.find((section) => section.id === hashId);
  return match ? match.id : 'central-hall';
}

function MuseumAppShell() {
  const { copy } = useLanguage();
  const [selectedYear, setSelectedYear] = useState(() => {
    const initialSection = getSectionById(getInitialSectionId());
    return initialSection.defaultYear || 2026;
  });
  const [activeSectionId, setActiveSectionId] = useState(getInitialSectionId);

  const eraStyle = useMemo(() => getYearCssVariables(selectedYear), [selectedYear]);

  useEffect(() => {
    function handleHashChange() {
      const nextId = getInitialSectionId();
      const nextSection = getSectionById(nextId);
      setActiveSectionId(nextSection.id);
      if (nextSection.defaultYear) {
        setSelectedYear(nextSection.defaultYear);
      }
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  function navigateToSection(section) {
    setActiveSectionId(section.id);

    // Keep the visitor's selected year unless they enter an era-specific wing from the opposite era
    if (section.id === 'historical-galleries' && isSpeculativeYear(selectedYear)) {
      setSelectedYear(section.defaultYear);
    } else if (section.id === 'future-galleries' && !isSpeculativeYear(selectedYear)) {
      setSelectedYear(section.defaultYear);
    }

    if (window.location.hash !== `#${section.id}`) {
      window.history.pushState(null, '', `#${section.id}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleReturnToHall() {
    navigateToSection(getSectionById('central-hall'));
  }

  function renderActiveSection() {
    switch (activeSectionId) {
      case 'central-hall':
        return (
          <CentralHall
            selectedYear={selectedYear}
            onSelectYear={setSelectedYear}
            onSelectSection={navigateToSection}
            copy={copy}
          />
        );
      case 'historical-galleries':
        return (
          <PastGallerySection
            selectedYear={selectedYear}
            onSelectYear={setSelectedYear}
            onSelectSection={navigateToSection}
            onReturnToHall={handleReturnToHall}
            copy={copy}
          />
        );
      case 'future-galleries':
        return (
          <FutureGallerySection
            selectedYear={selectedYear}
            onSelectYear={setSelectedYear}
            onSelectSection={navigateToSection}
            onReturnToHall={handleReturnToHall}
            copy={copy}
          />
        );
      case 'archives':
        return (
          <ArchivesSection
            selectedYear={selectedYear}
            onSelectSection={navigateToSection}
            onReturnToHall={handleReturnToHall}
            copy={copy}
          />
        );
      case 'special-exhibitions':
        return (
          <SpecialExhibitionsSection
            selectedYear={selectedYear}
            onSelectSection={navigateToSection}
            onReturnToHall={handleReturnToHall}
            copy={copy}
          />
        );
      case 'final-exhibition':
        return (
          <FinalExhibitionSection
            selectedYear={selectedYear}
            onSelectSection={navigateToSection}
            onReturnToHall={handleReturnToHall}
            copy={copy}
          />
        );
      default:
        return (
          <MuseumPlaceholder
            activeSectionId={activeSectionId}
            selectedYear={selectedYear}
            onSelectSection={navigateToSection}
            onReturnToHall={handleReturnToHall}
            copy={copy}
          />
        );
    }
  }

  return (
    <div className="museum-shell" style={eraStyle} data-year={selectedYear}>
      <MuseumHeader
        selectedYear={selectedYear}
        activeSectionId={activeSectionId}
        onSelectSection={navigateToSection}
        onReturnToHall={handleReturnToHall}
        immersive={activeSectionId === 'central-hall'}
      />

      <main className="museum-main">
        <div key={activeSectionId} className="museum-stage">
          {renderActiveSection()}
        </div>
      </main>

      <TimelineBar
        selectedYear={selectedYear}
        onSelectYear={setSelectedYear}
        copy={copy}
        immersive={activeSectionId === 'central-hall'}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <MuseumAppShell />
    </LanguageProvider>
  );
}
