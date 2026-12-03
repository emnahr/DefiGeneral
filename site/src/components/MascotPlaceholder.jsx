import { useState } from 'react';
import { getYearVisualProfile } from '../data/timeEvolution';
import './MascotPlaceholder.css';

export function MascotPlaceholder({ selectedYear, copy }) {
  const [isOpen, setIsOpen] = useState(false);
  const visualProfile = getYearVisualProfile(selectedYear);
  const speculative = visualProfile.isSpeculative;
  const { mascotRingRadius, mascotDialAngle } = visualProfile.metrics;

  return (
    <aside className="mascot-plinth" aria-label={copy.name}>
      <div className="mascot-plinth__figure" aria-hidden="true">
        <svg viewBox="0 0 64 64" fill="none" className="mascot-plinth__svg">
          <circle
            cx="32"
            cy="30"
            r="22"
            stroke="currentColor"
            strokeWidth="1"
            strokeOpacity="0.28"
          />
          <circle
            cx="32"
            cy="30"
            r={mascotRingRadius}
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray={speculative ? '4 4' : '2 2'}
            strokeOpacity="0.58"
            style={{
              transformOrigin: '32px 30px',
              transform: `rotate(${mascotDialAngle}deg)`,
              transition: 'transform var(--era-transition)',
            }}
          />
          <path
            d="M23 30c0-5 4-9 9-9s9 4 9 9c0 4.2-2.6 7.5-6 8.6V43h-6v-4.4c-3.4-1.1-6-4.4-6-8.6Z"
            stroke="currentColor"
            strokeWidth="1.35"
          />
          <circle cx="29" cy="29" r="1.4" fill="currentColor" />
          <circle cx="35" cy="29" r="1.4" fill="currentColor" />
          <path d="M24 47h16" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      </div>

      <div className="mascot-plinth__body">
        <span className="mascot-plinth__tag">{copy.tag}</span>
        <h3 className="mascot-plinth__name">{copy.name}</h3>
        <button
          type="button"
          className="mascot-plinth__toggle"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
        >
          {isOpen ? copy.closeHint : copy.toggleHint}
        </button>

        {isOpen && (
          <p className="mascot-plinth__whisper">
            {speculative ? copy.futureWhisper : copy.pastWhisper}
          </p>
        )}
      </div>
    </aside>
  );
}
