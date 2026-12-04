import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Compass,
  Focus,
  Globe,
  Layers,
  Menu,
  RotateCcw,
  Search,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import {
  CHARACTERS,
  FACTION_META,
  RELATIONSHIPS,
  RELATION_META,
  STORY_NODES,
} from '../data/gtaData';
import {
  SIDE_MISSIONS,
  SIDE_MISSION_CATEGORY_META,
} from '../data/sideMissionsData';
import { loc, UI_TEXT } from '../i18n/translations';
import { CameraPreset } from '../three/UniverseScene';
import {
  Language,
  LayerVisibility,
  SelectionState,
  ViewMode,
} from '../types/universe';
import { getCharacterById } from '../utils/graphTraversal';

interface TopHudProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  viewMode: ViewMode;
  onChangeViewMode: (mode: ViewMode) => void;
  onSelect: (sel: SelectionState) => void;
  onFocusPreset: (preset: CameraPreset) => void;
  onClearSelection: () => void;
  hasSelection: boolean;
  autoZoomOnClick: boolean;
  onToggleAutoZoom: () => void;
  layers: LayerVisibility;
  onToggleMainStory: () => void;
  onToggleSideMissions: () => void;
}

interface SearchEntry {
  kind: 'character' | 'relationship' | 'story' | 'sideMission';
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  color: string;
  searchText: string;
}

export const TopHud: React.FC<TopHudProps> = ({
  lang,
  onChangeLang,
  viewMode,
  onChangeViewMode,
  onSelect,
  onFocusPreset,
  onClearSelection,
  hasSelection,
  autoZoomOnClick,
  onToggleAutoZoom,
  layers,
  onToggleMainStory,
  onToggleSideMissions,
}) => {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuWrapRef = useRef<HTMLDivElement | null>(null);
  const searchWrapRef = useRef<HTMLDivElement | null>(null);
  const mobileSearchBtnRef = useRef<HTMLButtonElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const t = UI_TEXT[lang];

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (menuWrapRef.current && !menuWrapRef.current.contains(target)) {
        setMenuOpen(false);
      }
      if (
        searchWrapRef.current &&
        !searchWrapRef.current.contains(target) &&
        !mobileSearchBtnRef.current?.contains(target)
      ) {
        setMobileSearchOpen(false);
        setFocused(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setMobileSearchOpen(false);
        setFocused(false);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (mobileSearchOpen) {
      requestAnimationFrame(() => {
        searchInputRef.current?.focus();
      });
    }
  }, [mobileSearchOpen]);

  const searchEntries = useMemo<SearchEntry[]>(() => {
    const entries: SearchEntry[] = [];

    for (const c of CHARACTERS) {
      const fac = FACTION_META[c.faction];
      entries.push({
        kind: 'character',
        id: c.id,
        title: loc(c.name, lang),
        subtitle: loc(c.role, lang),
        badge: t.badges.star,
        color: fac.color,
        searchText: `${c.name.en} ${c.name.es} ${c.alias ?? ''} ${c.role.en} ${c.role.es} ${fac.label.en} ${fac.label.es}`.toLowerCase(),
      });
    }

    for (const r of RELATIONSHIPS) {
      const from = getCharacterById(r.fromId);
      const to = getCharacterById(r.toId);
      const meta = RELATION_META[r.type];
      const fromTitle = from ? loc(from.name, lang) : '';
      const toTitle = to ? loc(to.name, lang) : '';
      entries.push({
        kind: 'relationship',
        id: r.id,
        title: `${fromTitle} ↔ ${toTitle}`,
        subtitle: loc(r.title, lang),
        badge: t.badges.cube,
        color: meta.color,
        searchText: `${from?.name.en ?? ''} ↔ ${to?.name.en ?? ''} ${from?.name.es ?? ''} ↔ ${to?.name.es ?? ''} ${from?.name.en ?? ''} ${to?.name.en ?? ''} ${r.title.en} ${r.title.es} ${r.summary.en} ${r.summary.es} ${meta.label.en} ${meta.label.es}`.toLowerCase(),
      });
    }

    for (const s of STORY_NODES) {
      entries.push({
        kind: 'story',
        id: s.id,
        title: loc(s.title, lang),
        subtitle: loc(s.subtitle, lang),
        badge:
          s.kind === 'ending'
            ? t.badges.ending
            : s.kind === 'decision'
              ? t.badges.decision
              : t.badges.story,
        color: s.color,
        searchText: `${s.title.en} ${s.title.es} ${s.subtitle.en} ${s.subtitle.es} ${s.chapter.en} ${s.chapter.es} ${s.description.en} ${s.description.es}`.toLowerCase(),
      });
    }

    for (const sm of SIDE_MISSIONS) {
      const cat = SIDE_MISSION_CATEGORY_META[sm.category];
      entries.push({
        kind: 'sideMission',
        id: sm.id,
        title: loc(sm.title, lang),
        subtitle: `${loc(sm.chapter, lang)} · ${loc(sm.location, lang)}`,
        badge: sm.missable ? t.badges.missable : t.badges.side,
        color: cat.color,
        searchText: `${sm.title.en} ${sm.title.es} ${sm.shortLabel.en} ${sm.shortLabel.es} ${sm.chapter.en} ${sm.chapter.es} ${sm.location.en} ${sm.location.es} ${sm.summary.en} ${sm.summary.es} ${sm.mainStoryRelation.en} ${sm.mainStoryRelation.es} ${cat.label.en} ${cat.label.es}`.toLowerCase(),
      });
    }

    return entries;
  }, [lang, t]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return searchEntries.slice(0, 12);
    return searchEntries.filter((e) => e.searchText.includes(q)).slice(0, 16);
  }, [query, searchEntries]);

  return (
    <header className="top-hud">
      {/* Brand Badge */}
      <div className="brand-card vice-glass">
        <svg width="30" height="30" viewBox="0 0 48 48" aria-hidden="true">
          <defs>
            <linearGradient id="hudSun" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ff2e97" />
              <stop offset="55%" stopColor="#ff7b3a" />
              <stop offset="100%" stopColor="#ffb347" />
            </linearGradient>
          </defs>
          <circle cx="24" cy="24" r="21" fill="url(#hudSun)" />
          <rect x="4" y="25" width="40" height="2.4" fill="#0d061b" />
          <rect x="6" y="30" width="36" height="2.6" fill="#0d061b" />
          <rect x="10" y="35" width="28" height="2.8" fill="#0d061b" />
        </svg>
        <div>
          <div className="brand-title">GTA VI // LEONIDA</div>
          <div className="brand-sub">{t.brandSub}</div>
        </div>
      </div>

      {/* Mode Switcher + Search */}
      <div className="hud-center">
        <div className="mode-pills vice-glass">
          <button
            type="button"
            className={`mode-btn ${viewMode === 'all' ? 'is-active' : ''}`}
            onClick={() => onChangeViewMode('all')}
          >
            {t.modeAll}
          </button>
          <button
            type="button"
            className={`mode-btn ${viewMode === 'characters' ? 'is-active' : ''}`}
            onClick={() => onChangeViewMode('characters')}
          >
            {t.modeChars}
          </button>
          <button
            type="button"
            className={`mode-btn ${viewMode === 'story' ? 'is-active' : ''}`}
            onClick={() => onChangeViewMode('story')}
          >
            {t.modeStory}
          </button>
        </div>

        <div
          ref={searchWrapRef}
          className={`search-wrap ${mobileSearchOpen ? 'is-mobile-open' : ''}`}
        >
          <div className="search-input-box vice-glass">
            <Search size={14} color="#00f0ff" />
            <input
              ref={searchInputRef}
              id="universe-search"
              name="universe-search"
              aria-label={t.searchAria}
              type="text"
              className="search-input"
              placeholder={t.searchPlaceholder}
              value={query}
              onFocus={() => setFocused(true)}
              onBlur={() => setTimeout(() => setFocused(false), 180)}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
              <button
                type="button"
                aria-label={t.clearSearchAria}
                onClick={() => setQuery('')}
                style={{
                  border: 0,
                  background: 'transparent',
                  color: '#a699c4',
                  cursor: 'pointer',
                  padding: 0,
                  display: 'grid',
                }}
              >
                <X size={13} />
              </button>
            )}
          </div>

          {(focused || mobileSearchOpen) && filtered.length > 0 && (
            <div className="search-results vice-glass">
              {filtered.map((item) => (
                <button
                  key={`${item.kind}:${item.id}`}
                  type="button"
                  className="search-item"
                  onPointerDown={(e) => {
                    e.preventDefault();
                    onSelect({ kind: item.kind, id: item.id });
                    setQuery('');
                    setFocused(false);
                    setMobileSearchOpen(false);
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <div
                      className="search-item-title"
                      style={{
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {item.title}
                    </div>
                    <div
                      className="search-item-sub"
                      style={{
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {item.subtitle}
                    </div>
                  </div>
                  <span
                    className="search-kind-badge"
                    style={{
                      color: item.color,
                      background: `${item.color}22`,
                      border: `1px solid ${item.color}55`,
                    }}
                  >
                    {item.badge}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Right-aligned Mobile Search & Hamburger Menu */}
      <div className="hud-right-actions">
        <button
          ref={mobileSearchBtnRef}
          type="button"
          className={`mobile-search-btn vice-glass ${mobileSearchOpen ? 'is-open' : ''}`}
          aria-label={t.openSearchAria}
          aria-expanded={mobileSearchOpen}
          onClick={() => {
            setMenuOpen(false);
            setMobileSearchOpen((v) => !v);
          }}
        >
          {mobileSearchOpen ? <X size={17} /> : <Search size={17} />}
        </button>

        <div className="hamburger-wrap" ref={menuWrapRef}>
          <button
            type="button"
            className={`hamburger-btn vice-glass ${menuOpen ? 'is-open' : ''}`}
            aria-label={t.menuOpenAria}
            aria-expanded={menuOpen}
            onClick={() => {
              setMobileSearchOpen(false);
              setMenuOpen((v) => !v);
            }}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>

        {menuOpen && (
          <div className="hamburger-menu vice-glass" role="menu">
            <div className="menu-section">
              <div className="menu-section-title">
                <Layers size={12} color="#00f0ff" />
                {t.menuLayersTitle}
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={layers.mainStory}
                className={`menu-switch-row ${layers.mainStory ? 'is-on' : ''}`}
                onClick={onToggleMainStory}
              >
                <span className="menu-switch-label">
                  <Sparkles size={13} color="#ff2e97" />
                  <span>{t.layerMainStory}</span>
                </span>
                <span className="zoom-switch-track" aria-hidden="true">
                  <span className="zoom-switch-thumb" />
                </span>
              </button>

              <button
                type="button"
                role="switch"
                aria-checked={layers.sideMissions}
                className={`menu-switch-row ${layers.sideMissions ? 'is-on' : ''}`}
                onClick={onToggleSideMissions}
              >
                <span className="menu-switch-label">
                  <Star size={13} color="#c77dff" />
                  <span>{t.layerSideMissions}</span>
                </span>
                <span className="zoom-switch-track" aria-hidden="true">
                  <span className="zoom-switch-thumb" />
                </span>
              </button>
            </div>

            <div className="menu-divider" />

            <div className="menu-section">
              <div className="menu-section-title">
                <Compass size={12} color="#ffb347" />
                {t.menuCameraTitle}
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={autoZoomOnClick}
                className={`menu-switch-row ${autoZoomOnClick ? 'is-on' : ''}`}
                onClick={onToggleAutoZoom}
              >
                <span className="menu-switch-label">
                  <Focus size={13} color="#00f0ff" />
                  <span>{t.zoomOnClick}</span>
                </span>
                <span className="zoom-switch-track" aria-hidden="true">
                  <span className="zoom-switch-thumb" />
                </span>
              </button>

              <div className="menu-preset-grid">
                <button
                  type="button"
                  className="preset-btn"
                  onClick={() => {
                    onFocusPreset('overview');
                    setMenuOpen(false);
                  }}
                >
                  <Compass size={12} />
                  {t.presetOverview}
                </button>
                <button
                  type="button"
                  className="preset-btn"
                  onClick={() => {
                    onFocusPreset('prologue');
                    setMenuOpen(false);
                  }}
                >
                  {t.presetKeys}
                </button>
                <button
                  type="button"
                  className="preset-btn"
                  onClick={() => {
                    onFocusPreset('vicecity');
                    setMenuOpen(false);
                  }}
                >
                  {t.presetViceCity}
                </button>
                <button
                  type="button"
                  className="preset-btn"
                  onClick={() => {
                    onFocusPreset('endings');
                    setMenuOpen(false);
                  }}
                >
                  {t.presetEndings}
                </button>
              </div>

              {hasSelection && (
                <button
                  type="button"
                  className="clear-btn"
                  style={{ width: '100%', justifyContent: 'center', marginTop: 6 }}
                  onClick={() => {
                    setQuery('');
                    onClearSelection();
                    setMenuOpen(false);
                  }}
                >
                  <RotateCcw size={12} />
                  {t.clearSelection}
                </button>
              )}
            </div>

            <div className="menu-divider" />

            <div className="menu-section">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 8,
                }}
              >
                <span className="menu-section-title" style={{ marginBottom: 0 }}>
                  <Globe size={12} color="#38ef7d" />
                  {t.menuLanguageTitle}
                </span>
                <div
                  className="lang-toggle-group"
                  role="group"
                  aria-label={t.menuLanguageTitle}
                >
                  <button
                    type="button"
                    className={`lang-pill-btn ${lang === 'en' ? 'is-active' : ''}`}
                    onClick={() => onChangeLang('en')}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    className={`lang-pill-btn ${lang === 'es' ? 'is-active' : ''}`}
                    onClick={() => onChangeLang('es')}
                  >
                    ES
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
        </div>
      </div>
    </header>
  );
};
