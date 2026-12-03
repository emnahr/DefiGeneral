# PROJECT_STATUS.md

## Current Milestone
- **Layered paper-cut Central Hall — Implemented; awaiting visual review**
- The approved redesign makes the 2D illustrated city the main Central Hall experience. Existing museum sections and the earlier walkable 3D world remain available.

## Paper-Cut City Experience
- Replaced the Central Hall's fixed-view 3D scene with a 2D layered SVG paper-cut panorama; the city fills the window and stays in the same geographic composition across years.
- Connected the shared 2006–2046 timeline to atmosphere, architecture, greenery, road traffic, and speculative future transport.
- Added animated clouds, trees, birds, cars, a bus, and a paper airplane, plus a future autonomous pod; reduced-motion preferences are respected.
- Added bilingual, keyboard-accessible discoveries for landmarks, the market, a rooftop garden, a vehicle, and the airplane.
- Kept years after 2026 explicitly speculative and retained a route back to the earlier walkable 3D world.
- Improved the narrow-screen composition and replaced a river vehicle with a small paper-cut boat.
- The implementation is ready for visual review; wait for feedback before expanding the redesign.

## Completed Work
- **Central Hall Paper-Cut Redesign:**
  - Added `src/assets/paper-cut-cityscape.svg` as the layered 16:9 base city illustration.
  - Added `src/world/IllustratedCity.jsx` and its stylesheet for era-dependent architecture, city animations, responsive composition, reduced-motion support, and accessible discoveries.
  - Replaced the former Central Hall 3D presentation with the 2D city while preserving the previous walkable world as an option.
  - Made the Central Hall header and timeline compact without changing their presentation in other museum sections.
- **Redesign Milestone 6 (District Streaming and Interior Foundation):**
  - Added year-aware mounting for chronological districts so distant territory groups are not rendered.
  - Connected timeline jumps to representative camera positions across the continuous route.
  - Added a distinct 2007 internet-café interior and a 2012 connected-café interior.
  - Added the 2010 café door as an in-world entry action.
- **Redesign Milestone 7 (Destination Exhibitions):**
  - Added a data-driven archive catalog backed by existing historical exhibit records.
  - Implemented the 2046 Final Exhibition as a bilingual visitor-contribution form.
  - Persisted 2046 vision text locally and surfaced save confirmation.
- **Redesign Milestone 8 (Living World and Sound):**
  - Added an interactive museum companion character to the arrival area.
  - Added bilingual companion dialogue for documented and speculative periods.
  - Added opt-in Web Audio ambience with a visible enable/mute control.
- **Redesign Milestone 9 (Final Integration and Documentation):**
  - Kept all existing React DOM museum routes runnable alongside the 3D world.
  - Preserved lazy loading of the 3D world from the main application bundle.
  - Ran the production build and verified the local server response.
- **Redesign Milestone 5 (Destinations and Collision Foundation):**
  - Added a data-driven world destination registry for the Archives and Final Exhibition.
  - Added clickable 3D portals that reuse the existing React section navigation.
  - Added collision volumes for major buildings and towers using lightweight AABB checks.
  - Restored the previous camera position when a movement attempt intersects a collider.
  - Passed section navigation into the lazy-loaded world so 3D destinations remain inside the existing app architecture.
- **Redesign Milestone 4 (Modular Navigation Foundation):**
  - Lazy-loaded the React Three Fiber world so it is split from the main museum interface bundle.
  - Added bilingual loading and mobile-control text.
  - Added touch controls for forward, backward, strafing and turning.
  - Enforced road and chronological bounds in the first-person controller.
  - Added `src/data/worldTerritories.js` as a data-driven territory/zone registry.
  - Retained keyboard, arrow and pointer-lock navigation for desktop.
- **Redesign Milestone 3 (2023–2046 World Extension):**
  - Extended the continuous route through the contemporary transition, possible future and unknown horizon.
  - Added a 2023–2026 district with research, green infrastructure and innovation space.
  - Added a clearly marked speculative 2027–2035 possible-future district with vertical gardens and future education.
  - Added a clearly marked speculative 2036–2046 habitat district with experimental architecture and integrated ecosystems.
  - Extended movement and camera territory mapping through 2046.
  - Added bilingual interaction descriptions and visible speculative-future labeling in the 3D HUD.
  - Continued to preserve the existing React DOM timeline and museum routes.
- **Redesign Milestone 2 (2015–2022 World Extension):**
  - Extended the continuous street beyond the 2006–2014 prototype.
  - Added a 2015–2019 digital metropolis with glass-like towers, illuminated façades and an interactive media studio.
  - Added a 2020–2022 interrupted-world district with quieter residential buildings, remote-working homes and a research center.
  - Extended first-person movement to the new districts and mapped camera position to 2006, 2010, 2016 or 2020 territory indicators.
  - Added bilingual interaction descriptions for the digital studio, remote-working home and research center.
  - Added an uninterrupted road surface from the 2006 arrival through the 2022 district.
- **Redesign Milestone 1 (Continuous World Prototype):**
  - Preserved React/Vite and all existing hash-routed museum galleries.
  - Replaced the Central Hall presentation with a full-screen React Three Fiber world.
  - Added Three.js, `@react-three/fiber`, and `@react-three/drei`.
  - Added a recognizable 2006–2009 arrival street and a visible connected transition toward 2010–2014.
  - Added an internet café building, mobile-phone and music-player objects, display markers, and an enterable café interior.
  - Added modular keyboard/arrow navigation, mouse-look pointer lock, a 2006/2010 position-based year indicator, and DOM HUD/panels.
  - Reused the existing French/English context and added bilingual world-interface copy.
  - Kept the historical/future/archive/special galleries intact beneath the new Central Hall route.
- **Milestone 1 (Foundation):** Initialized Vite + React project, structured `src/` (`components/`, `sections/`, `data/`, `assets/`, `styles/`), CSS variables, and layout shell.
- **Milestone 2 (Central Hall):** Built architectural Central Hall (`src/sections/CentralHall.jsx` & `.css`) with rotunda, dual temporal axis, and `MascotPlaceholder.jsx`.
- **Milestone 3 (Museum Navigation System):** Built persistent navigation bar (`MuseumHeader.jsx`), shared `RoomShell.jsx`, URL hash sync, and distinct spatial sections.
- **Milestone 4 (Interactive Museum Timeline):** Built accessible `2006–2046` timeline scrubber (`TimelineBar.jsx`) with Past vs. Speculative Future distinction and keyboard support.
- **Milestone 5 (Gradual Visual Evolution System):** Built continuous 41-year visual profile engine (`src/data/timeEvolution.js`) across lighting temperature, interface materials, typography, display technology patina, architectural accents, and mascot dial geometry.
- **Milestone 6 (French & English Language Support):** Created `src/i18n/translations.js` and `src/i18n/LanguageContext.jsx` with French-first default, `localStorage` persistence, and accessible header language switcher.
- **Milestone 7 (First Historical Exhibition):** Created data-driven historical exhibits (`src/data/historicalExhibits.js`), `HistoricalExhibitCard.jsx`, local SVG plates, category filtering, and timeline sync inside `PastGallerySection.jsx`.
- **Milestone 8 (Future Exhibition Architecture):**
  - Created extensible speculative futures registry (`src/data/futureScenarios.js`) covering `2027–2033`, `2034–2039`, and `2040–2046`, including **multiple branching scenarios for the same period** (`2034–2039` Paths A & B; `2040–2046` Paths A & B).
  - Created bespoke speculative SVG observatory plates in `src/assets/futures/`.
  - Built reusable `src/components/FutureScenarioCard.jsx` & `.css` supporting `periodLabel` / `anchorYear`, `title`, `description`, `humanImpact`, `category`, `image`, explicit `Speculative Possibility · Not a Fact` badges, branching path labels, and expandable `assumptions` lists.
  - Upgraded `src/sections/FutureGallerySection.jsx` & `.css` with prominent observatory disclaimer, period & category filters, active timeline-period highlight, and clickable period/year sync (`onSelectYear`) connected to the museum's visual evolution system.

## Pending Work
- User review of the fixed-view city prototype before proceeding to another redesign milestone.
- After review: refine city composition and add further time-dependent urban details as requested.
- Future optional enhancements to the retained walkable world:
  - Split remaining district geometry into independently loaded modules.
  - Replace rectangle colliders with detailed navigation meshes.
  - Extend real indoor models and character animation beyond the prototype.

## Project Structure
```text
nuitdinfo/
├── README.md
├── index.html
├── package.json
├── vite.config.js
├── PROJECT_STATUS.md
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── assets/
    │   ├── museum-mark.svg
    │   ├── paper-cut-cityscape.svg
    │   ├── exhibits/
    │   │   ├── exhibit-2007-pocket-device.svg
    │   │   ├── exhibit-2012-higgs-cern.svg
    │   │   ├── exhibit-2015-paris-climate.svg
    │   │   └── exhibit-2022-jwst-mirror.svg
    │   └── futures/
    │       ├── future-civic-time.svg
    │       ├── future-digital-slowdown.svg
    │       ├── future-living-cities.svg
    │       ├── future-open-care.svg
    │       └── future-repair-commons.svg
    ├── components/
    │   ├── FutureScenarioCard.css
    │   ├── FutureScenarioCard.jsx
    │   ├── HistoricalExhibitCard.css
    │   ├── HistoricalExhibitCard.jsx
    │   ├── MascotPlaceholder.css
    │   ├── MascotPlaceholder.jsx
    │   ├── MuseumHeader.css
    │   ├── MuseumHeader.jsx
    │   ├── RoomShell.css
    │   ├── RoomShell.jsx
    │   ├── TimelineBar.css
    │   └── TimelineBar.jsx
    ├── data/
    │   ├── futureScenarios.js
    │   ├── historicalExhibits.js
    │   ├── museumSections.js
    │   ├── illustratedCity.js
    │   ├── timeMachineCity.js
    │   ├── timeEvolution.js
    │   └── translations.js
    ├── i18n/
    │   ├── LanguageContext.jsx
    │   └── translations.js
    ├── sections/
    │   ├── ArchivesSection.jsx
    │   ├── CentralHall.css
    │   ├── CentralHall.jsx
    │   ├── FutureGallerySection.css
    │   ├── FutureGallerySection.jsx
    │   ├── MuseumPlaceholder.css
    │   ├── MuseumPlaceholder.jsx
    │   ├── PastGallerySection.css
    │   ├── PastGallerySection.jsx
    │   └── SpecialExhibitionsSection.jsx
    ├── styles/
    │   ├── global.css
    │   └── variables.css
    └── world/
        ├── IllustratedCity.jsx
        ├── IllustratedCity.css
        ├── TimeMachineExperience.jsx
        ├── TimeMachineExperience.css
        ├── WorldMuseum.jsx
        └── WorldMuseum.css
```

## Important Technical Decisions
- **World / DOM Separation:** The fixed-view time machine and retained walkable world live under `src/world/`; React DOM continues to own the language switcher, shared timeline, HUD, and interaction overlays.
- **Stable Geography:** The river, bridges, fixed camera, and building locations provide continuity; year-dependent data controls building presence/facades, atmosphere, and transport.
- **Progressive Migration:** The fixed-view time machine is the Central Hall default; visitors can still return to the earlier walkable city. Existing gallery routes remain intact.
- **Legacy Navigation:** The retained walkable mode uses keyboard/arrow movement plus pointer-lock mouse look. Existing museum sections remain reachable through navigation.
- **Branching Futures Grouping:** `FutureGallerySection` groups scenarios by period (`2027–2033`, `2034–2039`, `2040–2046`) and renders side-by-side branching layouts when multiple scenarios share a period, visually reinforcing that the future is not predetermined.
- **Explicit Speculative Framing:** Every scenario uses dashed observatory borders, an explicit *Speculative Possibility · Not a Fact* badge, conditional `assumptions`, and non-deterministic modal wording.

## How to Run the Application
```bash
npm install
npm run dev
```
To verify a production bundle:
```bash
npm run build
```

## Known Issues
- Google Fonts load from Google Fonts when online and fall back cleanly to local serif/sans/monospace stacks when offline.
- The world chunk currently exceeds Vite's 500 kB advisory threshold; it is now lazily loaded separately, and territorial streaming remains pending.
- Districts are currently distance-mount optimized, but the geometry definitions still share one lazy-loaded world module.
- The companion ambience uses Web Audio and begins only after explicit visitor consent.
- Special Exhibition challenges remain separate planned experiences; their navigation shells remain available.
- Mouse-look uses the browser Pointer Lock API and remains best suited to desktop; touch controls are available for movement and turning.
- Building collision checks use lightweight rectangular volumes and do not model detailed geometry.
- The 2010 building has not yet received a real interior experience.
