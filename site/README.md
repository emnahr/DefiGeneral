# Musée de la Réussite — Paper City Time Machine (2006–2046)

An interactive React museum for the **Nuit de l'Info**, centered on a panoramic, layered paper-cut city. Visitors use the shared **2006–2046** timeline to watch the same illustrated riverfront evolve.

---

## 1. Overview

The Central Hall is a time-travel machine looking through a panoramic window onto a handcrafted 2D city. Its SVG paper layers, river, bridges, terrain, and major landmarks remain in a consistent layout while buildings, transport, atmosphere, and city activity evolve with the selected year.

The documented timeline runs from **2006 to 2026**. Years **2027–2046** are explicitly presented as speculative scenarios, not historical facts. The earlier walkable 3D city remains available through the Central Hall's legacy-exploration control.

---

## 2. The Museum's Concept

Visitors start in the Central Hall and move through time with the compact timeline. The main city is a layered SVG illustration animated and made interactive with React and CSS; the retained walkable city uses React Three Fiber and Three.js. Existing museum galleries remain available through the application navigation.

The experience is divided into two distinct periods:

### The Past — 2006 to 2026
Real historical information, documented memories, and human milestones, including:
- Major world events
- Scientific and technological discoveries
- Cultural movements and entertainment
- Everyday objects and lifestyle changes
- Social and environmental developments
- Sports and international achievements
- Important human accomplishments

### The Future — 2027 to 2046
Speculative scenarios exploring possible futures for humanity:
- Societal transformations, ideas, and everyday life hypotheses
- Technological possibilities
- Environmental and cultural developments

> **Note:** Future exhibits are explicitly framed as **speculative scenarios**, never as established historical facts.

---

## 3. Visitor Experience

Visitors can:
- Observe the city through a fixed panoramic window and select any year from **2006–2046**
- See the same river, bridges, and landmarks alongside evolving buildings, vehicles, and atmosphere
- Discover short stories by selecting illustrated buildings, a foreground car, or the animated paper airplane
- Switch back to the earlier walkable 3D exploration
- Visit the historical, speculative-future, archives, special-exhibitions, and final-exhibition sections

---

## 4. Visual Identity & City Evolution

The Central Hall uses a **handmade paper-cut storybook style** with overlapping illustrated layers, soft paper shadows, warm colors, and subtle ambient motion. The panorama changes visibly across the timeline while preserving recognizable geography.

### Key Principle: Same Place, Different Time (2006 → 2046)
The year selection controls the city's atmosphere, building presence and renovations, road traffic, and future transport. The fixed camera and core geography provide continuity.

- Documented years depict historical city development.
- Years after 2026 are labeled speculative.
- Comparing distant years reveals a clear transformation without moving the visitor's viewpoint.

---

## 5. Planned Museum Sections

1. **Central Hall** — Entry point and temporal orientation
2. **Historical Galleries (2006–2026)** — Real historical events, culture, science, and everyday life
3. **Future Galleries (2027–2046)** — Speculative scenarios and possible futures
4. **Special Exhibitions** — Integrated interactive challenges (see below)
5. **Archives** — Curated objects, traces, and fragments of human life
6. **Final Exhibition (2046)** — Participatory reflection where visitors share the humanity they want to shape

---

## 6. Special Interactive Experiences (Future Integration)

Four interactive challenges will be woven directly into the museum's narrative and environment:
- **Bug dans la matrice** — Hidden inconsistencies and anomalies for visitors to investigate.
- **Mascot d'antan** — An original museum mascot that reacts to visitor actions, offers contextual guidance, and evolves subtly across eras.
- **Cyber Escape Challenge** — A cybersecurity-themed escape experience integrated into the museum's story.
- **TO AI or not to BE** — An interactive AI detective investigating whether visitor responses appear human or AI-generated, while acknowledging uncertainty.

---

## 7. Final Experience & Overall Goal

After traveling through the past and possible futures, visitors reflect on humanity's trajectory and contribute their own vision for **2046**—reinforcing the museum's core message:

> **The future is not predetermined: it is shaped by human choices.**

---

## 8. Technical Stack & Languages

- **Frontend:** React, Vite, JavaScript (JSX), layered SVG, and modular CSS animations
- **Retained walkable 3D world:** Three.js, React Three Fiber, and Drei
- **Bilingual Support:** French (`FR`) and English (`EN`) powered by `src/i18n/translations.js`
- **Project Tracking:** See [PROJECT_STATUS.md](./PROJECT_STATUS.md) for current milestone progress and folder structure.

### Running Locally

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```
