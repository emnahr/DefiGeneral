import { useState } from 'react';
import { MUSEUM_SECTIONS } from '../data/museumSections';
import { useLanguage } from '../i18n/LanguageContext';
import './MuseumHeader.css';

export function MuseumHeader({
  selectedYear,
  activeSectionId,
  onSelectSection,
  onReturnToHall,
  immersive = false,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { lang, setLanguage, copy, supportedLanguages } = useLanguage();

  const activeSectionCopy = copy.sections[activeSectionId];
  const isInCentralHall = activeSectionId === 'central-hall';

  function handleNavSelect(section) {
    setMobileMenuOpen(false);
    onSelectSection(section);
  }

  function handleHallReturn() {
    setMobileMenuOpen(false);
    onReturnToHall();
  }

  return (
    <header className={`museum-header${immersive ? ' museum-header--immersive' : ''}`}>
      <div className="museum-header__inner">
        <button
          type="button"
          className="museum-header__brand"
          onClick={handleHallReturn}
          aria-label={copy.returnToHall}
        >
          <span className="museum-header__emblem" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none" width="24" height="24">
              <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.5" />
              <circle cx="16" cy="16" r="9" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2.5" strokeOpacity="0.65" />
              <circle cx="16" cy="16" r="2" fill="currentColor" />
            </svg>
          </span>
          <span className="museum-header__brand-text">
            <span className="museum-header__title">{copy.museumShortTitle}</span>
            <span className="museum-header__subtitle">{activeSectionCopy.title}</span>
          </span>
        </button>

        <nav className="museum-header__nav" aria-label={copy.nav.label}>
          {MUSEUM_SECTIONS.filter((section) => section.showInNav).map((section) => {
            const isActive = section.id === activeSectionId;
            return (
              <button
                key={section.id}
                type="button"
                className={`museum-header__nav-link ${isActive ? 'is-active' : ''}`}
                onClick={() => handleNavSelect(section)}
                aria-current={isActive ? 'page' : undefined}
              >
                <span className="museum-header__nav-code">{section.code}</span>
                <span>{copy.nav.shortLabels[section.id]}</span>
              </button>
            );
          })}
        </nav>

        <div className="museum-header__controls">
          {!isInCentralHall && (
            <button
              type="button"
              className="museum-header__hall-btn"
              onClick={handleHallReturn}
              aria-label={copy.returnToHall}
            >
              ← {copy.returnToHallShort}
            </button>
          )}

          <span className="museum-header__year" aria-label={copy.timeline.yearLabel}>
            {selectedYear}
          </span>

          <div className="museum-header__lang" role="group" aria-label={copy.languageLabel}>
            {supportedLanguages.map((item) => {
              const isSelected = lang === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  className={`museum-header__lang-btn ${isSelected ? 'is-active' : ''}`}
                  onClick={() => setLanguage(item.code)}
                  aria-pressed={isSelected}
                  aria-label={item.label}
                  lang={item.code}
                >
                  <span className="museum-header__lang-full">{item.label}</span>
                  <span className="museum-header__lang-short" aria-hidden="true">
                    {item.shortCode}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="museum-header__menu-btn"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-museum-nav"
          >
            {mobileMenuOpen ? copy.nav.closeMenu : copy.nav.menuToggle}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-museum-nav"
          className="museum-header__mobile-drawer"
          aria-label={copy.nav.label}
        >
          <div className="museum-header__mobile-list">
            {MUSEUM_SECTIONS.filter((section) => section.showInNav).map((section) => {
              const isActive = section.id === activeSectionId;
              return (
                <button
                  key={section.id}
                  type="button"
                  className={`museum-header__mobile-link ${isActive ? 'is-active' : ''}`}
                  onClick={() => handleNavSelect(section)}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span className="museum-header__nav-code">{section.code}</span>
                  <span>{copy.sections[section.id].title}</span>
                </button>
              );
            })}
          </div>

          <div
            className="museum-header__mobile-lang"
            role="group"
            aria-label={copy.languageLabel}
          >
            {supportedLanguages.map((item) => {
              const isSelected = lang === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  className={`museum-header__mobile-lang-btn ${isSelected ? 'is-active' : ''}`}
                  onClick={() => setLanguage(item.code)}
                  aria-pressed={isSelected}
                  lang={item.code}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
