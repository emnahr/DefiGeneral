import { useState } from 'react';
import './FutureScenarioCard.css';

export function FutureScenarioCard({
  scenario,
  lang,
  isPeriodActive,
  hasMultipleBranches,
  onSelectYear,
  copy,
}) {
  const [assumptionsOpen, setAssumptionsOpen] = useState(false);
  const entry = scenario.content[lang] || scenario.content.fr;
  const futureCopy = copy.future;
  const categoryLabel = futureCopy.categories[scenario.category] || scenario.category;

  return (
    <article
      className={`scenario-card ${isPeriodActive ? 'is-period-active' : ''}`}
      aria-labelledby={`scenario-title-${scenario.id}`}
    >
      <div className="scenario-card__header-strip">
        <span className="scenario-card__speculative-pill">
          {futureCopy.speculativeBadge}
        </span>

        {hasMultipleBranches && (
          <span className="scenario-card__branch-tag">
            {futureCopy.branchLabel} {scenario.branchCode}
          </span>
        )}
      </div>

      <div className="scenario-card__media">
        <img
          src={scenario.image}
          alt={entry.imageAlt}
          className="scenario-card__img"
          loading="lazy"
        />
        <span className="scenario-card__caption">{entry.imageCaption}</span>
      </div>

      <div className="scenario-card__meta">
        <button
          type="button"
          className="scenario-card__period-btn"
          onClick={() => onSelectYear(scenario.anchorYear)}
          aria-label={`${futureCopy.previewPeriodYear}: ${scenario.anchorYear}`}
        >
          {scenario.periodLabel} · ~{scenario.anchorYear}
        </button>

        <span className="scenario-card__category">{categoryLabel}</span>
      </div>

      <h3 id={`scenario-title-${scenario.id}`} className="scenario-card__title">
        {entry.title}
      </h3>

      <div className="scenario-card__block">
        <span className="scenario-card__block-label">
          {futureCopy.possibilityLabel}
        </span>
        <p className="scenario-card__text">{entry.description}</p>
      </div>

      <div className="scenario-card__block scenario-card__block--impact">
        <span className="scenario-card__block-label">
          {futureCopy.humanImpactLabel}
        </span>
        <p className="scenario-card__impact">{entry.humanImpact}</p>
      </div>

      <div className="scenario-card__assumptions">
        <button
          type="button"
          className="scenario-card__assumptions-toggle"
          onClick={() => setAssumptionsOpen((prev) => !prev)}
          aria-expanded={assumptionsOpen}
        >
          {assumptionsOpen
            ? futureCopy.hideAssumptions
            : `${futureCopy.showAssumptions} (${entry.assumptions.length})`}
        </button>

        {assumptionsOpen && (
          <ul className="scenario-card__assumptions-list">
            {entry.assumptions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
