import { RoomShell } from '../components/RoomShell';
import { getSectionById } from '../data/museumSections';

export function SpecialExhibitionsSection({
  selectedYear,
  onSelectSection,
  onReturnToHall,
  copy,
}) {
  const sectionMeta = getSectionById('special-exhibitions');
  const exhibitionsCopy = copy.rooms.specialExhibitions;

  return (
    <RoomShell
      sectionId="special-exhibitions"
      variant="exhibitions"
      architecturalTag={exhibitionsCopy.architecturalTag}
      atmosphereNote={exhibitionsCopy.atmosphereNote}
      selectedYear={selectedYear}
      onSelectSection={onSelectSection}
      onReturnToHall={onReturnToHall}
      copy={copy}
    >
      <h2 className="room-bays-heading">{exhibitionsCopy.baysHeading}</h2>
      <div className="room-bays-grid room-bays-grid--two">
        {sectionMeta.plannedChallenges.map((challenge) => (
          <article
            key={challenge.id}
            className="room-bay-alcove room-bay-alcove--veiled"
          >
            <span className="room-bay-alcove__span">{challenge.code}</span>
            <h3 className="room-bay-alcove__title">{challenge.title}</h3>
            <p className="room-bay-alcove__note">
              {exhibitionsCopy.challengeNotes[challenge.id]}
            </p>
            <span className="room-bay-alcove__status">
              {exhibitionsCopy.reservedStatus}
            </span>
          </article>
        ))}
      </div>
    </RoomShell>
  );
}
