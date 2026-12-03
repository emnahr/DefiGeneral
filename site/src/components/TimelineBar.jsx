import {
  ERA_BOUNDARY_PERCENT,
  MAX_YEAR,
  MIN_YEAR,
  TIMELINE_LANDMARK_YEARS,
  clampYear,
  getYearProgress,
  isSpeculativeYear,
} from '../data/timeEvolution';
import './TimelineBar.css';

export function TimelineBar({ selectedYear, onSelectYear, copy, immersive = false }) {
  const speculative = isSpeculativeYear(selectedYear);
  const progressPercent = (getYearProgress(selectedYear) * 100).toFixed(2);
  const eraLabel = speculative ? copy.era.futureLabel : copy.era.pastLabel;

  function stepYear(delta) {
    onSelectYear(clampYear(selectedYear + delta));
  }

  function handleSliderKeyDown(event) {
    if (event.key === 'PageUp') {
      event.preventDefault();
      stepYear(5);
    } else if (event.key === 'PageDown') {
      event.preventDefault();
      stepYear(-5);
    }
  }

  return (
    <aside
      className={`timeline-bar ${speculative ? 'is-future' : 'is-past'}${
        immersive ? ' timeline-bar--immersive' : ''
      }`}
      aria-label={copy.timeline.label}
    >
      <div className="timeline-bar__inner">
        <div className="timeline-bar__meta">
          <div className="timeline-bar__era-group">
            <span
              className={`timeline-bar__era-badge ${
                speculative ? 'is-future' : 'is-past'
              }`}
            >
              {speculative ? copy.timeline.futureBadge : copy.timeline.pastBadge}
            </span>
            <span className="timeline-bar__era">{eraLabel}</span>
          </div>

          <div className="timeline-bar__controls">
            <button
              type="button"
              className="timeline-bar__step-btn"
              onClick={() => stepYear(-1)}
              disabled={selectedYear <= MIN_YEAR}
              aria-label={`${copy.timeline.previousYear} (${selectedYear - 1})`}
            >
              −
            </button>

            <output
              htmlFor="museum-timeline-slider"
              className="timeline-bar__year-readout"
              aria-live="polite"
              aria-label={copy.timeline.yearLabel}
            >
              {selectedYear}
            </output>

            <button
              type="button"
              className="timeline-bar__step-btn"
              onClick={() => stepYear(1)}
              disabled={selectedYear >= MAX_YEAR}
              aria-label={`${copy.timeline.nextYear} (${selectedYear + 1})`}
            >
              +
            </button>
          </div>
        </div>

        <div className="timeline-bar__track-wrap">
          <div
            className="timeline-bar__visual-track"
            style={{
              '--timeline-boundary': `${ERA_BOUNDARY_PERCENT.toFixed(2)}%`,
              '--timeline-progress': `${progressPercent}%`,
            }}
            aria-hidden="true"
          >
            <span className="timeline-bar__zone timeline-bar__zone--past" />
            <span className="timeline-bar__zone timeline-bar__zone--future" />
            <span className="timeline-bar__boundary-tick" />
            <span className="timeline-bar__active-fill" />
          </div>

          <label className="sr-only" htmlFor="museum-timeline-slider">
            {copy.timeline.label}
          </label>
          <input
            id="museum-timeline-slider"
            className="timeline-bar__slider"
            type="range"
            min={MIN_YEAR}
            max={MAX_YEAR}
            step={1}
            value={selectedYear}
            aria-valuetext={`${selectedYear} — ${eraLabel}`}
            onKeyDown={handleSliderKeyDown}
            onChange={(event) => onSelectYear(Number(event.target.value))}
          />
        </div>

        <div className="timeline-bar__landmarks">
          {TIMELINE_LANDMARK_YEARS.map((year) => {
            const isFutureLandmark = isSpeculativeYear(year);
            const isSelected = selectedYear === year;

            return (
              <button
                key={year}
                type="button"
                className={`timeline-bar__landmark ${
                  isFutureLandmark ? 'is-future' : 'is-past'
                } ${isSelected ? 'is-selected' : ''}`}
                onClick={() => onSelectYear(year)}
                aria-pressed={isSelected}
                aria-label={`${copy.timeline.jumpToYear} ${year}`}
              >
                {year}
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
