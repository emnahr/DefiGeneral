import { MUSEUM_SECTIONS, getSectionById } from '../data/museumSections';
import { isSpeculativeYear } from '../data/timeEvolution';
import './RoomShell.css';

export function RoomShell({
  sectionId,
  variant,
  architecturalTag,
  atmosphereNote,
  selectedYear,
  onSelectSection,
  onReturnToHall,
  copy,
  children,
}) {
  const sectionMeta = getSectionById(sectionId);
  const sectionCopy = copy.sections[sectionId];
  const speculative = isSpeculativeYear(selectedYear);

  const currentIndex = MUSEUM_SECTIONS.findIndex((item) => item.id === sectionId);
  const prevSection =
    currentIndex > 0 ? MUSEUM_SECTIONS[currentIndex - 1] : null;
  const nextSection =
    currentIndex >= 0 && currentIndex < MUSEUM_SECTIONS.length - 1
      ? MUSEUM_SECTIONS[currentIndex + 1]
      : null;

  function handleWalkRoom() {
    const interior = document.getElementById(`room-interior-${sectionId}`);
    if (interior) {
      interior.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <section
      className={`room-shell room-shell--${variant}`}
      aria-labelledby={`room-title-${sectionId}`}
    >
      {/* Top threshold bar with explicit Return to Central Hall */}
      <div className="room-shell__threshold">
        <button
          type="button"
          className="room-shell__return"
          onClick={onReturnToHall}
        >
          ← {copy.returnToHall}
        </button>

        <span className="room-shell__coord">
          {sectionMeta.code} · {architecturalTag}
        </span>
      </div>

      {/* Architectural Room Entrance */}
      <header className="room-shell__entrance">
        <div className="room-shell__glow" aria-hidden="true" />
        <div className="room-shell__entrance-main">
          <p className="room-shell__eyebrow">{sectionCopy.subtitle}</p>
          <h1 id={`room-title-${sectionId}`} className="room-shell__title">
            {sectionCopy.title}
          </h1>
          <p className="room-shell__desc">{sectionCopy.description}</p>
          <p className="room-shell__atmosphere">{atmosphereNote}</p>

          <button
            type="button"
            className="room-shell__scroll-cue"
            onClick={handleWalkRoom}
          >
            {copy.roomShell.scrollDownCue} ↓
          </button>
        </div>

        <aside className="room-shell__plaque">
          <span className="room-shell__plaque-label">
            {copy.placeholder.atmosphereLabel}
          </span>
          <span className="room-shell__plaque-year">{selectedYear}</span>
          <span className="room-shell__plaque-era">
            {speculative ? copy.era.futureLabel : copy.era.pastLabel}
          </span>
          {speculative && (
            <p className="room-shell__speculative">{copy.era.speculativeNotice}</p>
          )}
        </aside>
      </header>

      {/* Scrollable Room Interior */}
      <div id={`room-interior-${sectionId}`} className="room-shell__interior">
        {children}
      </div>

      {/* Bottom Passage Navigation */}
      <nav className="room-shell__corridor" aria-label={copy.roomShell.corridorLabel}>
        <div className="room-shell__corridor-side">
          {prevSection && (
            <button
              type="button"
              className="room-shell__passage-btn"
              onClick={() => onSelectSection(prevSection)}
            >
              <span className="room-shell__passage-dir">
                ← {copy.roomShell.previousWing}
              </span>
              <span className="room-shell__passage-name">
                {prevSection.code} · {copy.sections[prevSection.id].title}
              </span>
            </button>
          )}
        </div>

        <button
          type="button"
          className="room-shell__hall-anchor"
          onClick={onReturnToHall}
        >
          {copy.returnToHall}
        </button>

        <div className="room-shell__corridor-side is-right">
          {nextSection && (
            <button
              type="button"
              className="room-shell__passage-btn is-right"
              onClick={() => onSelectSection(nextSection)}
            >
              <span className="room-shell__passage-dir">
                {copy.roomShell.nextWing} →
              </span>
              <span className="room-shell__passage-name">
                {nextSection.code} · {copy.sections[nextSection.id].title}
              </span>
            </button>
          )}
        </div>
      </nav>
    </section>
  );
}
