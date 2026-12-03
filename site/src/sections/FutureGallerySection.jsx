import { useState } from 'react';
import { FutureScenarioCard } from '../components/FutureScenarioCard';
import { RoomShell } from '../components/RoomShell';
import {
  FUTURE_CATEGORIES,
  FUTURE_PERIODS,
  FUTURE_SCENARIOS,
} from '../data/futureScenarios';
import { useLanguage } from '../i18n/LanguageContext';
import './FutureGallerySection.css';

export function FutureGallerySection({
  selectedYear,
  onSelectYear,
  onSelectSection,
  onReturnToHall,
  copy,
}) {
  const { lang } = useLanguage();
  const [selectedPeriod, setSelectedPeriod] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const futureRoomCopy = copy.rooms.future;
  const futureCopy = copy.future;

  const periodGroups = FUTURE_PERIODS.filter((period) => period.id !== 'all')
    .filter((period) => selectedPeriod === 'all' || period.id === selectedPeriod)
    .map((period) => {
      const scenarios = FUTURE_SCENARIOS.filter(
        (scenario) =>
          scenario.periodId === period.id &&
          (selectedCategory === 'all' || scenario.category === selectedCategory)
      );
      return { period, scenarios };
    })
    .filter((group) => group.scenarios.length > 0);

  function handleSelectPeriod(period) {
    setSelectedPeriod(period.id);
    if (period.id !== 'all') {
      const midYear = Math.round((period.startYear + period.endYear) / 2);
      onSelectYear(midYear);
    }
  }

  return (
    <RoomShell
      sectionId="future-galleries"
      variant="future"
      architecturalTag={futureRoomCopy.architecturalTag}
      atmosphereNote={futureRoomCopy.atmosphereNote}
      selectedYear={selectedYear}
      onSelectSection={onSelectSection}
      onReturnToHall={onReturnToHall}
      copy={copy}
    >
      <div className="future-gallery__intro">
        <h2 className="room-bays-heading">{futureRoomCopy.baysHeading}</h2>

        <p className="future-gallery__disclaimer" role="note">
          {futureCopy.observatoryNotice}
        </p>

        <div className="future-gallery__controls">
          <div
            className="future-gallery__filter-row"
            role="group"
            aria-label={futureCopy.periodFilterLabel}
          >
            {FUTURE_PERIODS.map((period) => {
              const isActive = selectedPeriod === period.id;
              return (
                <button
                  key={period.id}
                  type="button"
                  className={`future-gallery__filter-btn ${isActive ? 'is-active' : ''}`}
                  onClick={() => handleSelectPeriod(period)}
                  aria-pressed={isActive}
                >
                  {period.id === 'all' ? futureCopy.allPeriodsLabel : period.label}
                </button>
              );
            })}
          </div>

          <div
            className="future-gallery__filter-row"
            role="group"
            aria-label={futureCopy.categoryFilterLabel}
          >
            {FUTURE_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  className={`future-gallery__filter-btn ${isActive ? 'is-active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={isActive}
                >
                  {futureCopy.categories[category]}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {periodGroups.length === 0 ? (
        <p className="future-gallery__empty">{futureCopy.emptyState}</p>
      ) : (
        <div className="future-gallery__groups">
          {periodGroups.map(({ period, scenarios }) => {
            const isPeriodActive =
              selectedYear >= period.startYear && selectedYear <= period.endYear;
            const hasMultipleBranches = scenarios.length > 1;

            return (
              <section
                key={period.id}
                className={`future-period-group ${isPeriodActive ? 'is-active-period' : ''}`}
                aria-labelledby={`period-heading-${period.id}`}
              >
                <div className="future-period-group__header">
                  <h3
                    id={`period-heading-${period.id}`}
                    className="future-period-group__title"
                  >
                    {period.label}
                  </h3>
                  {hasMultipleBranches && (
                    <span className="future-period-group__branch-note">
                      {futureCopy.multipleFuturesNote}
                    </span>
                  )}
                </div>

                <div
                  className={`future-period-group__grid ${
                    hasMultipleBranches ? 'is-branching' : ''
                  }`}
                >
                  {scenarios.map((scenario) => (
                    <FutureScenarioCard
                      key={scenario.id}
                      scenario={scenario}
                      lang={lang}
                      isPeriodActive={isPeriodActive}
                      hasMultipleBranches={hasMultipleBranches}
                      onSelectYear={onSelectYear}
                      copy={copy}
                    />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </RoomShell>
  );
}
