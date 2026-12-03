import { useEffect, useRef } from 'react';
import paperCutCity from '../assets/paper-cut-cityscape.svg?raw';
import { CITY_DISCOVERIES, getIllustratedCityEra } from '../data/illustratedCity';
import './IllustratedCity.css';

function PaperCityEvolution({ year }) {
  return (
    <svg
      className="paper-city__evolution"
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <filter id="paper-city-building-shadow" x="-25%" y="-20%" width="150%" height="150%">
          <feDropShadow dx="0" dy="7" stdDeviation="5" floodColor="#50463b" floodOpacity=".24" />
        </filter>
      </defs>
      {year >= 2012 && (
        <g className="paper-city__new-building paper-city__new-building--glass" filter="url(#paper-city-building-shadow)">
          <path d="m356 437 12-140 38-42 41 36 11 146Z" fill="#829ea0" stroke="#586d6a" strokeWidth="4" />
          <path d="m368 300 38-45 41 36 1 17-40-28-39 40Z" fill="#d6b77d" stroke="#586d6a" strokeWidth="3" />
          <path d="m380 322 51 3m-54 34 56 3m-59 32 61 3m-63 31 64 3" stroke="#e9e9d1" strokeWidth="9" strokeDasharray="13 10" />
          <path d="M386 304v122m24-123v125m24-124v126" stroke="#d7e5d7" strokeOpacity=".7" strokeWidth="3" />
          <path d="M375 437h78" stroke="#f0ddba" strokeWidth="5" />
        </g>
      )}
      {year >= 2018 && (
        <g className="paper-city__new-building paper-city__new-building--terraces" filter="url(#paper-city-building-shadow)">
          <path d="M1240 421V311l18-20h84v130Z" fill="#9eaa8b" stroke="#697762" strokeWidth="4" />
          <path d="M1233 311h115v16h-115zm7 34h98v12h-98zm-4 38h108v12h-108z" fill="#e1c98d" stroke="#697762" strokeWidth="3" />
          <path d="M1247 299h36l-9-24h-20Zm42 0h44l-10-25h-24Z" fill="#6c8c68" stroke="#65785d" strokeWidth="3" />
          <path d="M1244 306c10-15 18-16 28-4 9-15 20-16 31-4 10-13 22-13 35 1" stroke="#748f68" strokeWidth="7" strokeLinecap="round" />
          <path d="M1256 335v79m28-79v79m28-79v79" stroke="#f0e2bf" strokeWidth="5" />
        </g>
      )}
      {year >= 2022 && (
        <g className="paper-city__rooftop-greenery">
          <path d="M649 237h89m-76-12c-4-18 10-29 22-18 2-17 20-20 27-4 13-7 26 1 24 16" stroke="#638361" strokeWidth="7" strokeLinecap="round" />
          <path d="M1110 207h112m-95-7c-5-16 8-25 20-16 3-17 20-19 27-3 14-7 25 2 22 17" stroke="#718d68" strokeWidth="7" strokeLinecap="round" />
          <path d="m667 228 3-15m35 18 2-20m414 0 4-16m45 17 2-18" stroke="#9eaf77" strokeWidth="3" strokeLinecap="round" />
        </g>
      )}
      {year >= 2027 && (
        <g className="paper-city__future-buildings" filter="url(#paper-city-building-shadow)">
          <path d="M277 448V327l17-19h39l14 19v121Z" fill="#8caeaa" stroke="#597a78" strokeWidth="4" />
          <path d="m277 327 36-79 34 79Z" fill="#b9c9a0" stroke="#597a78" strokeWidth="4" />
          <path d="M293 354h16v24h-16zm24 0h16v24h-16zm-24 42h16v24h-16zm24 0h16v24h-16z" fill="#f3e4c4" />
          <path d="M1361 433V285l19-24h39l17 24v148Z" fill="#839eaa" stroke="#5d7781" strokeWidth="4" />
          <path d="m1361 285 39-77 36 77Z" fill="#d7b979" stroke="#5d7781" strokeWidth="4" />
          <path d="M1377 318h17v24h-17zm25 0h17v24h-17zm-25 43h17v24h-17zm25 0h17v24h-17z" fill="#f4e4c6" />
          <path d="M282 306h62m1030-20h112" stroke="#ebdba9" strokeWidth="4" />
        </g>
      )}
      {year >= 2036 && (
        <g className="paper-city__sky-bridges" fill="none">
          <path d="M332 360c204-105 353-106 509-38m83 1c182-75 327-50 442 23" stroke="#d3b77c" strokeWidth="8" strokeDasharray="1 18" strokeLinecap="round" />
          <path d="M332 368c204-105 353-106 509-38m83 1c182-75 327-50 442 23" stroke="#f5e6c6" strokeWidth="3" strokeDasharray="1 18" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}

function CityMotion({ year, fastFlight, lang, onDiscover }) {
  const airplane = CITY_DISCOVERIES.find((discovery) => discovery.type === 'aircraft');

  function activateAirplane(event) {
    if (event.type === 'keydown') {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
    }
    onDiscover(airplane);
  }

  return (
    <svg
      className="paper-city__motion"
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
    >
      <g
        className={`paper-city__airplane${fastFlight ? ' is-boosted' : ''}`}
        role="button"
        tabIndex="0"
        aria-label={airplane.label[lang]}
        onClick={activateAirplane}
        onKeyDown={activateAirplane}
      >
        <path d="m0 0 35-8 17-28 9 2-7 24 27 3 22-13 7 3-13 21 9 14-6 4-17-10-27 4-14 20-8-2 4-21L0 7Z" fill="#f6e5c4" stroke="#806a58" strokeWidth="3" />
        <path d="m14 2 48-5m-8 10 18 5" stroke="#c58a67" strokeWidth="3" strokeLinecap="round" />
      </g>
      <g className="paper-city__bird-flock" aria-hidden="true">
        <path d="m0 9 13-9 12 9m15-3 11-8 12 8m16 4 12-8 12 8" stroke="#715e54" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g className="paper-city__moving-car" aria-hidden="true">
        <path d="M0 13 8-4c2-5 5-7 10-7h34c5 0 9 3 12 8l8 15 7 3v10H-4v-9l4-3Z" fill="#cd8066" stroke="#65584d" strokeWidth="3" />
        <path d="m17-7-7 15h19V-8H17Zm17-1V8h26L53-5c-1-2-3-3-6-3H34Z" fill="#c8dfd6" stroke="#65584d" strokeWidth="2" />
        <circle cx="14" cy="24" r="7" fill="#494743" stroke="#e9ddc7" strokeWidth="3" />
        <circle cx="58" cy="24" r="7" fill="#494743" stroke="#e9ddc7" strokeWidth="3" />
      </g>
      {year >= 2010 && (
        <g className="paper-city__moving-bus" aria-hidden="true">
          <path d="M0 0h91v34H0z" fill="#d8ae68" stroke="#665a4d" strokeWidth="3" />
          <path d="M9 5h20v15H9zm28 0h20v15H37zm28 0h18v15H65z" fill="#c8dfd6" stroke="#665a4d" strokeWidth="2" />
          <circle cx="20" cy="34" r="6" fill="#494743" stroke="#e9ddc7" strokeWidth="2" />
          <circle cx="72" cy="34" r="6" fill="#494743" stroke="#e9ddc7" strokeWidth="2" />
        </g>
      )}
      {year >= 2027 && (
        <g className="paper-city__autonomous-pod" aria-hidden="true">
          <path d="M0 18c5-13 18-21 38-21h41c13 0 24 7 28 20v12H0V18Z" fill="#93b9ad" stroke="#5d7974" strokeWidth="3" />
          <path d="M27 1H70c11 0 17 4 22 13H18C20 7 23 3 27 1Z" fill="#d7e8d7" stroke="#5d7974" strokeWidth="2" />
          <path d="M13 21h82" stroke="#f4e3bf" strokeWidth="3" />
          <circle cx="24" cy="30" r="6" fill="#494743" stroke="#e9ddc7" strokeWidth="2" />
          <circle cx="82" cy="30" r="6" fill="#494743" stroke="#e9ddc7" strokeWidth="2" />
        </g>
      )}
      {fastFlight && <circle className="paper-city__flight-spark" cx="800" cy="188" r="20" aria-hidden="true" />}
    </svg>
  );
}

function CityHotspots({ year, lang, onDiscover }) {
  const availableDiscoveries = CITY_DISCOVERIES.filter(
    (discovery) => year >= discovery.availableFrom && discovery.type !== 'aircraft'
  );

  function activate(discovery) {
    return (event) => {
      if (event.type === 'keydown') {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
      }
      onDiscover(discovery);
    };
  }

  return (
    <svg
      className="paper-city__hotspots"
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      aria-label="Interactive city details"
    >
      {availableDiscoveries.map((discovery) => (
        <g
          key={discovery.id}
          className={`paper-city__hotspot paper-city__hotspot--${discovery.type}`}
          role="button"
          tabIndex="0"
          aria-label={discovery.label[lang]}
          onClick={activate(discovery)}
          onKeyDown={activate(discovery)}
        >
          <path d={discovery.bounds} className="paper-city__hotspot-hit" />
          <path d={discovery.bounds} className="paper-city__hotspot-ring" />
          <title>{discovery.label[lang]}</title>
        </g>
      ))}
    </svg>
  );
}

export function IllustratedCity({ year, lang, onDiscover, fastFlight }) {
  const era = getIllustratedCityEra(year);

  return (
    <div className="paper-city" data-era={era} data-year={year}>
      <div
        className="paper-city__art"
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: paperCutCity }}
      />
      <PaperCityEvolution year={year} />
      <CityMotion
        year={year}
        fastFlight={fastFlight}
        lang={lang}
        onDiscover={(discovery) => onDiscover(discovery)}
      />
      <CityHotspots year={year} lang={lang} onDiscover={onDiscover} />
    </div>
  );
}
