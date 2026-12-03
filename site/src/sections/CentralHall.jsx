import { lazy, Suspense, useState } from 'react';
import './CentralHall.css';

const TimeMachineExperience = lazy(() =>
  import('../world/TimeMachineExperience').then((module) => ({
    default: module.TimeMachineExperience,
  }))
);
const LegacyWorldMuseum = lazy(() =>
  import('../world/WorldMuseum').then((module) => ({
    default: module.WorldMuseum,
  }))
);

export function CentralHall({ selectedYear, onSelectYear, onSelectSection, copy }) {
  const [showLegacyWorld, setShowLegacyWorld] = useState(false);

  return (
    <>
      <Suspense
        fallback={
          <div className="world-museum__loading" role="status">
            {copy.machine.loading}
          </div>
        }
      >
        {showLegacyWorld ? (
          <LegacyWorldMuseum
            selectedYear={selectedYear}
            onSelectYear={onSelectYear}
            onSelectSection={onSelectSection}
            copy={copy}
          />
        ) : (
          <TimeMachineExperience
            selectedYear={selectedYear}
            copy={copy}
            onOpenLegacy={() => setShowLegacyWorld(true)}
          />
        )}
      </Suspense>
      {showLegacyWorld && (
        <button
          type="button"
          className="central-hall__return-to-machine"
          onClick={() => setShowLegacyWorld(false)}
        >
          {copy.machine.returnToMachine}
        </button>
      )}
    </>
  );
}
