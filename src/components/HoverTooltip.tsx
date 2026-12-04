import React from 'react';
import { FACTION_META, RELATION_META } from '../data/gtaData';
import { SIDE_MISSION_CATEGORY_META } from '../data/sideMissionsData';
import { loc, UI_TEXT } from '../i18n/translations';
import { HoveredEntity, Language } from '../types/universe';
import {
  getCharacterById,
  getRelationshipById,
  getSideMissionById,
  getStoryNodeById,
} from '../utils/graphTraversal';

interface HoverTooltipProps {
  lang: Language;
  hovered: HoveredEntity | null;
}

export const HoverTooltip: React.FC<HoverTooltipProps> = ({ lang, hovered }) => {
  if (!hovered) return null;

  const t = UI_TEXT[lang];
  const left = Math.min(hovered.screenX + 16, window.innerWidth - 285);
  const top = Math.min(hovered.screenY + 16, window.innerHeight - 135);

  if (hovered.kind === 'character') {
    const c = getCharacterById(hovered.id);
    if (!c) return null;
    const fac = FACTION_META[c.faction];
    return (
      <div
        className="hover-tooltip vice-glass"
        style={{ left, top, borderLeftColor: fac.color }}
      >
        <div
          className="font-mono"
          style={{ fontSize: 9.5, color: fac.color, textTransform: 'uppercase' }}
        >
          {t.tooltipStarPrefix} · {loc(fac.label, lang)}
        </div>
        <div style={{ fontWeight: 700, fontSize: 13.5, marginTop: 2 }}>
          {loc(c.name, lang)}
        </div>
        <div style={{ fontSize: 11, color: '#a699c4', marginTop: 2 }}>
          {loc(c.role, lang)}
        </div>
      </div>
    );
  }

  if (hovered.kind === 'relationship') {
    const rel = getRelationshipById(hovered.id);
    if (!rel) return null;
    const from = getCharacterById(rel.fromId);
    const to = getCharacterById(rel.toId);
    const meta = RELATION_META[rel.type];
    return (
      <div
        className="hover-tooltip vice-glass"
        style={{ left, top, borderLeftColor: meta.color }}
      >
        <div
          className="font-mono"
          style={{ fontSize: 9.5, color: meta.color, textTransform: 'uppercase' }}
        >
          {t.tooltipCubePrefix} · {loc(meta.label, lang)}
        </div>
        <div style={{ fontWeight: 700, fontSize: 13, marginTop: 2 }}>
          {from ? loc(from.name, lang) : ''} ↔ {to ? loc(to.name, lang) : ''}
        </div>
        <div style={{ fontSize: 11.5, color: '#ffd3ea', marginTop: 2 }}>
          {loc(rel.title, lang)}
        </div>
        <div style={{ fontSize: 10.5, color: '#a699c4', marginTop: 4 }}>
          {t.tooltipCubeHint}
        </div>
      </div>
    );
  }

  if (hovered.kind === 'sideMission') {
    const sm = getSideMissionById(hovered.id);
    if (!sm) return null;
    const meta = SIDE_MISSION_CATEGORY_META[sm.category];
    return (
      <div
        className="hover-tooltip vice-glass"
        style={{ left, top, borderLeftColor: meta.color }}
      >
        <div
          className="font-mono"
          style={{ fontSize: 9.5, color: meta.color, textTransform: 'uppercase' }}
        >
          {t.tooltipSidePrefix} · {loc(sm.chapter, lang)}
        </div>
        <div style={{ fontWeight: 700, fontSize: 13, marginTop: 2 }}>
          {loc(sm.title, lang)}
        </div>
        <div
          style={{
            fontSize: 10.5,
            color: sm.missable ? '#ffb347' : '#a699c4',
            marginTop: 3,
          }}
        >
          {sm.missable ? t.tooltipSideMissable : ''}
          {t.tooltipSideHint}
        </div>
      </div>
    );
  }

  const node = getStoryNodeById(hovered.id);
  if (!node) return null;
  return (
    <div
      className="hover-tooltip vice-glass"
      style={{ left, top, borderLeftColor: node.color }}
    >
      <div
        className="font-mono"
        style={{ fontSize: 9.5, color: node.color, textTransform: 'uppercase' }}
      >
        {loc(node.chapter, lang)} · {t.tooltipStorySuffix}
      </div>
      <div style={{ fontWeight: 700, fontSize: 13, marginTop: 2 }}>
        {loc(node.title, lang)}
      </div>
      <div style={{ fontSize: 10.5, color: '#a699c4', marginTop: 3 }}>
        {t.tooltipStoryHint}
      </div>
    </div>
  );
};
