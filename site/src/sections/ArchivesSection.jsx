import { RoomShell } from '../components/RoomShell';
import { HISTORICAL_EXHIBITS } from '../data/historicalExhibits';
import { useLanguage } from '../i18n/LanguageContext';
import './ArchivesSection.css';

export function ArchivesSection({
  selectedYear,
  onSelectSection,
  onReturnToHall,
  copy,
}) {
  const archivesCopy = copy.rooms.archives;
  const { lang } = useLanguage();

  return (
    <RoomShell
      sectionId="archives"
      variant="archives"
      architecturalTag={archivesCopy.architecturalTag}
      atmosphereNote={archivesCopy.atmosphereNote}
      selectedYear={selectedYear}
      onSelectSection={onSelectSection}
      onReturnToHall={onReturnToHall}
      copy={copy}
    >
      <h2 className="room-bays-heading">{archivesCopy.baysHeading}</h2>
      <div className="archives-section__catalog">
        {HISTORICAL_EXHIBITS.map((exhibit) => (
          <article key={exhibit.id} className="archives-section__item">
            <img src={exhibit.image} alt={exhibit.content[lang].imageAlt} />
            <div>
              <span>{exhibit.year}</span>
              <h3>{exhibit.content[lang].title}</h3>
              <p>{exhibit.content[lang].description}</p>
            </div>
          </article>
        ))}
      </div>
    </RoomShell>
  );
}
