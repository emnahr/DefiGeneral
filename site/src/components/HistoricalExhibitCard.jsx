import { useState } from 'react';
import './HistoricalExhibitCard.css';

export function HistoricalExhibitCard({
  exhibit,
  lang,
  isYearMatch,
  onSelectYear,
  copy,
}) {
  const [detailOpen, setDetailOpen] = useState(false);
  const entry = exhibit.content[lang] || exhibit.content.fr;
  const exhibitCopy = copy.exhibit;
  const categoryLabel = exhibitCopy.categories[exhibit.category] || exhibit.category;

  return (
    <article
      className={`exhibit-card ${isYearMatch ? 'is-year-match' : ''}`}
      aria-labelledby={`exhibit-title-${exhibit.id}`}
    >
      <div className="exhibit-card__media">
        <img
          src={exhibit.image}
          alt={entry.imageAlt}
          className="exhibit-card__img"
          loading="lazy"
        />
        <span className="exhibit-card__caption">{entry.imageCaption}</span>
      </div>

      <div className="exhibit-card__body">
        <header className="exhibit-card__header">
          <div className="exhibit-card__meta">
            <button
              type="button"
              className="exhibit-card__year-btn"
              onClick={() => onSelectYear(exhibit.year)}
              aria-label={`${exhibitCopy.inspectYear}: ${exhibit.year}`}
            >
              {exhibit.year}
            </button>
            <span className="exhibit-card__category">{categoryLabel}</span>
            {isYearMatch && (
              <span className="exhibit-card__active-tag">
                {exhibitCopy.activeTimelineMatch}
              </span>
            )}
          </div>

          <h3 id={`exhibit-title-${exhibit.id}`} className="exhibit-card__title">
            {entry.title}
          </h3>
        </header>

        <div className="exhibit-card__block exhibit-card__block--fact">
          <span className="exhibit-card__block-label">
            {exhibitCopy.verifiedFactLabel}
          </span>
          <p className="exhibit-card__text">{entry.description}</p>
        </div>

        <div className="exhibit-card__block exhibit-card__block--context">
          <span className="exhibit-card__block-label">
            {exhibitCopy.contextLabel}
          </span>
          <p className="exhibit-card__context">{entry.historicalContext}</p>
        </div>

        <footer className="exhibit-card__footer">
          <div className="exhibit-card__source">
            <span className="exhibit-card__source-label">
              {exhibitCopy.sourceLabel}
            </span>
            <p className="exhibit-card__source-text">{entry.source}</p>
          </div>

          {entry.interactiveDetail && (
            <div className="exhibit-card__interactive">
              <button
                type="button"
                className="exhibit-card__detail-toggle"
                onClick={() => setDetailOpen((prev) => !prev)}
                aria-expanded={detailOpen}
              >
                {detailOpen
                  ? exhibitCopy.closeDetail
                  : entry.interactiveDetail.label}
              </button>

              {detailOpen && (
                <div className="exhibit-card__detail-drawer">
                  <p className="exhibit-card__detail-title">
                    {entry.interactiveDetail.title}
                  </p>
                  <p className="exhibit-card__detail-summary">
                    {entry.interactiveDetail.summary}
                  </p>
                </div>
              )}
            </div>
          )}
        </footer>
      </div>
    </article>
  );
}
