import { useEffect, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { RoomShell } from '../components/RoomShell';
import './FinalExhibitionSection.css';

const STORAGE_KEY = 'musee-humanite-2046-vision';

export function FinalExhibitionSection({
  selectedYear,
  onSelectSection,
  onReturnToHall,
  copy,
}) {
  const { lang } = useLanguage();
  const [vision, setVision] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      setVision(localStorage.getItem(STORAGE_KEY) || '');
    } catch {
      setVision('');
    }
  }, []);

  function saveVision(event) {
    event.preventDefault();
    try {
      localStorage.setItem(STORAGE_KEY, vision);
      setSaved(true);
    } catch {
      setSaved(false);
    }
  }

  const text = copy.finalExhibition;

  return (
    <RoomShell
      sectionId="final-exhibition"
      variant="future"
      architecturalTag={text.architecturalTag}
      atmosphereNote={text.atmosphereNote}
      selectedYear={selectedYear}
      onSelectSection={onSelectSection}
      onReturnToHall={onReturnToHall}
      copy={copy}
    >
      <section className="final-exhibition">
        <p className="final-exhibition__year">2046</p>
        <h2>{text.title}</h2>
        <p className="final-exhibition__intro">{text.intro}</p>
        <form onSubmit={saveVision}>
          <label htmlFor="humanity-2046-vision">{text.prompt}</label>
          <textarea
            id="humanity-2046-vision"
            value={vision}
            maxLength={800}
            onChange={(event) => {
              setVision(event.target.value);
              setSaved(false);
            }}
            placeholder={text.placeholder}
          />
          <div className="final-exhibition__actions">
            <button type="submit">{text.save}</button>
            <span>{vision.length}/800 · {lang.toUpperCase()}</span>
          </div>
          {saved && <p role="status" className="final-exhibition__saved">{text.saved}</p>}
        </form>
      </section>
    </RoomShell>
  );
}
