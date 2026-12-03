import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { getCityMilestone } from '../data/timeMachineCity';
import { IllustratedCity } from './IllustratedCity';
import './TimeMachineExperience.css';

export function TimeMachineExperience({ selectedYear, copy, onOpenLegacy }) {
  const [activeDiscovery, setActiveDiscovery] = useState(null);
  const [fastFlight, setFastFlight] = useState(false);
  const [flightMessage, setFlightMessage] = useState('');
  const flightTimer = useRef(null);
  const { lang } = useLanguage();
  const milestone = getCityMilestone(selectedYear);
  const isSpeculative = selectedYear > 2026;

  useEffect(
    () => () => {
      if (flightTimer.current) clearTimeout(flightTimer.current);
    },
    []
  );

  function handleDiscover(discovery) {
    if (discovery.type === 'aircraft') {
      setActiveDiscovery(null);
      setFlightMessage(discovery.story[lang]);
      setFastFlight(true);
      if (flightTimer.current) clearTimeout(flightTimer.current);
      flightTimer.current = setTimeout(() => {
        setFastFlight(false);
        setFlightMessage('');
      }, 5200);
      return;
    }

    setActiveDiscovery(discovery);
  }

  return (
    <div className="time-machine time-machine--paper">
      <IllustratedCity
        year={selectedYear}
        lang={lang}
        onDiscover={handleDiscover}
        fastFlight={fastFlight}
      />

      <section className="time-machine__readout" aria-live="polite">
        <p>{copy.machine.locationLabel}</p>
        <strong>{selectedYear}</strong>
        <span className={isSpeculative ? 'is-speculative' : ''}>
          {isSpeculative ? copy.machine.speculativeLabel : copy.machine.historicalLabel}
        </span>
      </section>

      <button
        type="button"
        className="time-machine__legacy-link"
        onClick={onOpenLegacy}
      >
        <span aria-hidden="true">↗</span>
        {copy.machine.openLegacy}
      </button>

      {activeDiscovery && (
        <aside
          key={activeDiscovery.id}
          className={`time-machine__discovery time-machine__discovery--${activeDiscovery.type}`}
          role="status"
          aria-live="polite"
        >
          <button
            type="button"
            className="time-machine__discovery-close"
            onClick={() => setActiveDiscovery(null)}
            aria-label={copy.world.close}
          >
            ×
          </button>
          <p className="time-machine__discovery-date">
            {activeDiscovery.type === 'building'
              ? milestone.label[lang]
              : copy.machine.timeReadout}
          </p>
          <h2>{activeDiscovery.title[lang]}</h2>
          <p>{activeDiscovery.story[lang]}</p>
        </aside>
      )}

      {fastFlight && (
        <p className="time-machine__flight-note" role="status" aria-live="polite">
          {flightMessage}
        </p>
      )}
    </div>
  );
}
