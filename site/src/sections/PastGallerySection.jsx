import { useState } from 'react';
import { HistoricalExhibitCard } from '../components/HistoricalExhibitCard';
import { RoomShell } from '../components/RoomShell';
import {
  HISTORICAL_CATEGORIES,
  HISTORICAL_EXHIBITS,
} from '../data/historicalExhibits';
import { useLanguage } from '../i18n/LanguageContext';
import './PastGallerySection.css';

export function PastGallerySection({
  selectedYear,
  onSelectYear,
  onSelectSection,
  onReturnToHall,
  copy,
}) {
  const { lang } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');
  const pastCopy = copy.rooms.past;
  const exhibitCopy = copy.exhibit;

  const visibleExhibits =
    activeCategory === 'all'
      ? HISTORICAL_EXHIBITS
      : HISTORICAL_EXHIBITS.filter((item) => item.category === activeCategory);

  return (
    <RoomShell
      sectionId="historical-galleries"
      variant="past"
      architecturalTag={pastCopy.architecturalTag}
      atmosphereNote={pastCopy.atmosphereNote}
      selectedYear={selectedYear}
      onSelectSection={onSelectSection}
      onReturnToHall={onReturnToHall}
      copy={copy}
    >
      <div className="past-gallery__intro">
        <h2 className="room-bays-heading">{pastCopy.baysHeading}</h2>
        <p className="past-gallery__notice">{exhibitCopy.sampleNotice}</p>

        <div
          className="past-gallery__filters"
          role="group"
          aria-label={exhibitCopy.filterLabel}
        >
          {HISTORICAL_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                className={`past-gallery__filter-btn ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(category)}
                aria-pressed={isActive}
              >
                {exhibitCopy.categories[category]}
              </button>
            );
          })}
        </div>
      </div>

      <div className="past-gallery__exhibits">
        {visibleExhibits.map((exhibit) => (
          <HistoricalExhibitCard
            key={exhibit.id}
            exhibit={exhibit}
            lang={lang}
            isYearMatch={selectedYear === exhibit.year}
            onSelectYear={onSelectYear}
            copy={copy}
          />
        ))}
      </div>
    </RoomShell>
  );
}
