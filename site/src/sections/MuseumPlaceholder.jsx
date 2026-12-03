import { MUSEUM_SECTIONS } from '../data/museumSections';
import { isSpeculativeYear } from '../data/timeEvolution';
import './MuseumPlaceholder.css';

export function MuseumPlaceholder({
  activeSectionId,
  selectedYear,
  onSelectSection,
  onReturnToHall,
  copy,
}) {
  const activeMeta = MUSEUM_SECTIONS.find((section) => section.id === activeSectionId);
  const activeCopy = copy.sections[activeSectionId];
  const speculative = isSpeculativeYear(selectedYear);

  return (
    <section className="museum-placeholder" aria-labelledby="placeholder-heading">
      <div className="museum-placeholder__hero">
        <p className="museum-placeholder__eyebrow">{copy.wingPlaceholder.eyebrow}</p>
        <h1 id="placeholder-heading" className="museum-placeholder__title">
          {activeMeta?.code} · {activeCopy.title}
        </h1>
        <p className="museum-placeholder__room-subtitle">{activeCopy.subtitle}</p>
        <p className="museum-placeholder__lead">{activeCopy.description}</p>
        <p className="museum-placeholder__curation-note">{copy.wingPlaceholder.lead}</p>
      </div>

      <div className="museum-placeholder__status-panel">
        <div className="museum-placeholder__status-block">
          <span className="museum-placeholder__label">
            {copy.placeholder.activeRoomLabel}
          </span>
          <p className="museum-placeholder__room-desc">
            {copy.wingPlaceholder.backHint}
          </p>
          <button
            type="button"
            className="museum-placeholder__return-btn"
            onClick={onReturnToHall}
          >
            ← {copy.returnToHall}
          </button>
        </div>

        <div className="museum-placeholder__status-block">
          <span className="museum-placeholder__label">
            {copy.placeholder.atmosphereLabel}
          </span>
          <p className="museum-placeholder__year-display">{selectedYear}</p>
          <p className="museum-placeholder__era-pill">
            {speculative ? copy.era.futureLabel : copy.era.pastLabel}
          </p>
          {speculative && (
            <p className="museum-placeholder__speculative-note">
              {copy.era.speculativeNotice}
            </p>
          )}
        </div>
      </div>

      {activeMeta?.plannedChallenges && (
        <div className="museum-placeholder__challenges">
          <h2 className="museum-placeholder__section-heading">
            {copy.wingPlaceholder.challengesHeading}
          </h2>
          <ul className="museum-placeholder__challenge-list">
            {activeMeta.plannedChallenges.map((challenge) => (
              <li key={challenge.id}>{challenge.title}</li>
            ))}
          </ul>
        </div>
      )}

      <nav
        className="museum-placeholder__rooms"
        aria-label={copy.centralHall.wingsHeading}
      >
        <div className="museum-placeholder__room-list">
          {MUSEUM_SECTIONS.map((section) => {
            const sectionCopy = copy.sections[section.id];
            const isSelected = section.id === activeSectionId;

            return (
              <button
                key={section.id}
                type="button"
                className={`museum-placeholder__room-item ${isSelected ? 'is-selected' : ''}`}
                onClick={() => onSelectSection(section)}
                aria-current={isSelected ? 'page' : undefined}
              >
                <span className="museum-placeholder__room-code">{section.code}</span>
                <span className="museum-placeholder__room-name">{sectionCopy.title}</span>
                <span className="museum-placeholder__room-meta">
                  {section.yearRange || sectionCopy.subtitle}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      <p className="museum-placeholder__footer-note">{copy.placeholder.footerNote}</p>
    </section>
  );
}
